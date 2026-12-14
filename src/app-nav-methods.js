/* ICOR Interface: The App navigation's methods on the plugin (1.8.0), mixed into IcorInterfacePlugin.prototype by main.js.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { Platform, ItemView } from './obsidian.js';
import { FOCUS_TODAY_COMMAND, FOCUS_MAP_COMMAND, RIBBON_COMMANDS, pluginOfKey, resolvePins } from './ribbon.js';
import { hotkeyCaps } from './inklinerl.js';
import {
  APP_NAV_VIEW, NAV_EVENT, APP_NAV_RIBBON_CLASS, navTools, navHidesRibbon, appNavFirstRun, navDayMeta,
  navMarkers, navFrames, navItemKeeper, navToday
} from './app-nav.js';
import { navCount, navApplyCounts, navFilesIn, navFocusCount, NAV_RECONCILE_MINUTES } from './counts.js';
import {
  NAV_PLACE_VIEWS, navTypeIs, navViewTypes, navPlaceOfType, navPlaceOfPath, FOLDER_PLACE_VIEW, folderPlaceViewClass
} from './places.js';
import { appNavViewClass } from './app-nav-view.js';

/* The plugin's side of the App navigation, kept apart from the class above it so it reads (and merges) as one piece. */
const APP_NAV_METHODS = {
  navRegister(fn) {
    if (typeof this.register === 'function') this.register(fn);
  },

  /* An event of the host's, when the host has it (the tests' stand-in does not have every one). */
  navOn(src, name, fn) {
    if (src && typeof src.on === 'function') this.registerEvent(src.on(name, fn));
  },

  /* onload: the view, the commands, the events; the first run once the layout is there. */
  startAppNav(saved) {
    this.navViews = new Set();
    this.navFolds = Object.assign({ mylife: false, notes: false, holista: false, tools: false, toolsMore: false, myicor: false }, this.settings.appNavFolds || {});
    const first = appNavFirstRun(saved, this.isIcorVault());
    if (Object.keys(first.patch).length) { Object.assign(this.settings, first.patch); this.navFirstOpen = first.open; void this.saveData(this.settings); }
    if (ItemView) {
      const View = appNavViewClass(ItemView);
      this.registerView(APP_NAV_VIEW, (leaf) => new View(leaf, this));
      /* 1.10.0: a folder as a place (Workbench) */
      const Place = folderPlaceViewClass(ItemView);
      this.registerView(FOLDER_PLACE_VIEW, (leaf) => new Place(leaf, this));
    }
    this.addCommand({ id: 'open-app-navigation', name: 'App navigation: open', callback: () => { void this.revealNav(true); } });
    this.addCommand({ id: 'go-to-app-navigation', name: 'App navigation: go to', callback: () => { void this.revealNav(true, true); } });
    /* 1.8.2: every redraw through one gate, held while a pointer is down in the navigation.
       1.14.0 (ICOR-83): the gate is the animation frame (navFrames): however many events ask, one draw per frame */
    const throttle = this.navThrottle = navFrames({
      run: () => this.refreshNav(),
      frame: (f) => (typeof window.requestAnimationFrame === 'function' ? window.requestAnimationFrame(f) : null),
      cancelFrame: (id) => { if (typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(id); },
      setTimeout: (f, ms) => window.setTimeout(f, ms), clearTimeout: (t) => window.clearTimeout(t), late: 250,
    });
    const soon = (ms) => throttle.request(ms);
    this.navSoon = soon;
    /* a view shown: the next frame, and a second look a moment later (a view that sets its file after it is shown, a
       Base). Neither draws anything unless what the navigation shows changed (the view's render) */
    const look = () => { soon(); soon(120); };
    this.navRegister(() => { throttle.cancel(); window.clearTimeout(this.navPressTimer); window.clearTimeout(this.navPendingTimer); this.navPendingTimer = null; this.navPending = null; this.navReadAll = false; this.navIndexJob = null; });
    const ws = this.app.workspace;
    /* 1.14.0 (ICOR-83): a plugin's nav item is asked once and kept until the plugin says it changed (navItemKeeper) */
    this.navItems = this.navItemKeeperNew();
    this.navOn(ws, NAV_EVENT, (id) => { this.navItems.stale(id); soon(); });
    /* 1.8.3: the row of the place in front moves at once (navFollow), and again on the next frame (a view that sets its
       file a moment after it is shown, a Base); the draw after it draws only what else changed */
    /* 1.10.0: a view that switches its own page without telling the workspace (Focus's Today ⇄ Map) says so on its
       content's data-tab; watched per view, with no dependency on the plugin, so the Home or Map row follows */
    const watched = new WeakSet();
    const observers = [];
    const watchTabs = () => {
      if (typeof MutationObserver !== 'function' || typeof ws.getLeavesOfType !== 'function') return;
      for (const l of ws.getLeavesOfType('icor-focus-view')) {
        const el = l.view && l.view.contentEl;
        if (!el || watched.has(el)) continue;
        watched.add(el);
        const mo = new MutationObserver(() => { this.navFollow(); soon(); });
        mo.observe(el, { attributes: true, attributeFilter: ['data-tab'] });
        observers.push(mo);
      }
    };
    this.navRegister(() => { for (const mo of observers) mo.disconnect(); observers.length = 0; });
    this.navOn(ws, 'active-leaf-change', () => { watchTabs(); this.navFollow(); look(); });
    this.navOn(ws, 'file-open', () => { this.navFollow(); look(); });
    this.navOn(ws, 'layout-change', () => { watchTabs(); this.applyRibbonRule(); this.navFollow(); look(); });
    /* 1.11.0 (the quick look, 6 Dec, point 5): the counts come from one index of every note's type (navTypes), kept up
       to date one file at a time by these events, never by reading the vault again.
       1.14.0 (ICOR-83): each event also says which kept part of the counts it touched (a folder's files, Handwriting's
       list), so only that part is counted again; the work per event is a few string compares, whatever the vault's
       size (Obsidian sends one `create` per file while it loads a vault: 20,000 of them cost about a millisecond) */
    const isFolder = (f) => !!(f && Array.isArray(f.children));
    const isInk = (p) => /\.svg$/i.test(String(p || ''));
    this.navHwStamp = 0;
    this.navOn(this.app.vault, 'create', (file) => {
      const p = file && file.path;
      if (!p) return;
      this.navPathMoved(p);
      if (isFolder(file) || isInk(p)) this.navHwStamp += 1;
      /* its properties come with the metadata cache's `changed`; should that never come (the cache knew this very
         text already), the note is read once the cache is done. Not while the vault loads: the index reads every note */
      if (this.navTypes && this.navLive()) this.navReadLater(p);
      soon();
    });
    this.navOn(this.app.vault, 'delete', (file) => {
      const p = file && file.path;
      if (!p) return;
      const folder = isFolder(file);
      this.navBoth((t) => t.drop(p, folder));
      this.navPathMoved(p);
      if (folder || isInk(p)) this.navHwStamp += 1;
      soon();
    });
    this.navOn(this.app.vault, 'rename', (file, old) => {
      const to = file && file.path;
      if (!to) return;
      const folder = isFolder(file);
      /* into or out of the templates folder: the note (or every note in the folder) counted again from its own properties */
      const templates = this.navIsTemplate(`${old}${folder ? '/x.md' : ''}`) !== this.navIsTemplate(`${to}${folder ? '/x.md' : ''}`);
      this.navPendingMoved(old, to, folder);
      /* a folder's files may still say their old paths (Obsidian moves the folder first, then each file with its own
         event): where each one is going is worked out from the folder's two paths */
      const going = (path) => (folder && String(path).startsWith(`${old}/`) ? `${to}${String(path).slice(String(old).length)}` : path);
      this.navBoth((t) => {
        const moved = t.move(old, to, folder);
        if (!templates) return moved;
        for (const f of folder ? navFilesIn(file) : [file]) {
          const at = going(f.path);
          if (!/\.md$/i.test(at)) continue;
          if (this.navIsTemplate(at)) { t.set(at, '', false); continue; }
          const c = this.app.metadataCache.getFileCache(f);
          /* moved before the metadata cache followed: nothing to read at the new path yet; read when it has */
          if (!c) { this.navReadLater(at); continue; }
          const fm = c.frontmatter || {};
          t.set(at, fm.type, fm.processed);
        }
        return moved;
      });
      /* a file that became a note by its new name (a .txt renamed .md): read once the cache has it */
      if (!folder && /\.md$/i.test(to) && !/\.md$/i.test(String(old || ''))) this.navReadLater(to);
      this.navPathMoved(old);
      this.navPathMoved(to);
      /* a handwritten note at a new path: Handwriting's list is made again, whichever event told the index first */
      if (folder || isInk(old) || isInk(to) || (this.navTypes && this.navTypes.typeOf(to) === 'handwriting')) this.navHwStamp += 1;
      soon();
    });
    this.navOn(this.app.metadataCache, 'changed', (file, data, cache) => {
      const p = file && file.path ? String(file.path) : '';
      /* a note that is gone by the time the cache speaks of it (a `changed` after its delete) is no note to count */
      if (!p || (typeof this.app.vault.getAbstractFileByPath === 'function' && !this.app.vault.getAbstractFileByPath(p))) return;
      let draw = false;
      if (this.navTypes) {
        const fm = (cache && cache.frontmatter) || {};
        const type = this.navIsTemplate(p) ? '' : fm.type;
        if (this.navBoth((t) => t.set(p, type, fm.processed))) draw = true;
        /* a handwritten note's ink_file changing moves which ink files have no note yet */
        if (typeof fm.type === 'string' && fm.type.trim().toLowerCase() === 'handwriting') { this.navHwStamp += 1; draw = true; }
      }
      /* a property the Inbox count reads (processed) */
      if (this.navInboxChanged(p)) draw = true;
      if (draw) soon();
    });
    /* once the metadata cache has read the whole vault, every note is read once more, idle (a note the cache had not
       read when the index passed it had no type then); the counts stay on the rows meanwhile */
    this.navOn(this.app.metadataCache, 'resolved', () => {
      this.navReadPending();
      this.navReadAllNow();
      /* a first pass still under way starts over (it may have passed notes the cache had not read) */
      if (!this.navTypesResolved) { this.navTypesResolved = true; if (this.navTypes && !this.navTypesReady) this.navIndexBuild(); else this.navReconcile(); }
    });
    /* the schema changed (a type that extends another, where a type lives): every count again */
    if (this.kit && typeof this.kit.onChange === 'function') {
      try { const off = this.kit.onChange(() => { this.navCountsReset(); soon(); }); if (typeof off === 'function') this.navRegister(off); } catch (e) { /* an older kit */ }
    }
    /* "Synced 2 min ago", Today's day and an older Planner's tasks for today stay true while the window stays open */
    /* and every few minutes the safety net: the index and every kept count checked against the vault, idle (navReconcile) */
    this.navMinutes = 0;
    if (typeof this.registerInterval === 'function') this.registerInterval(window.setInterval(() => {
      this.navPlannerToday = null;
      this.navItems.minute();
      this.navMinutes += 1;
      /* the Templates folder is another one (a setting, no event), or was for a while: what is a template changed, so
         the index is read again now (a pass under way read some notes by the other folder: it starts over) */
      const templates = !!this.navTypes && this.navTemplateWas !== undefined && (this.navTemplateFolder() !== this.navTemplateWas || this.navTemplateMoved === true);
      if (templates && this.navIndexJob) { if (this.navIndexJob.again) this.navIndexJob = null; else this.navIndexBuild(); }
      if (templates || this.navMinutes % NAV_RECONCILE_MINUTES === 0) this.navReconcile();
      this.navReadAllNow(true);
      if ((this.navViews || new Set()).size) soon();
    }, 60000));
    if (ws && typeof ws.onLayoutReady === 'function') ws.onLayoutReady(() => { void this.layoutReadyNav(); });
  },

  async layoutReadyNav() {
    if (this.settings.appNav && this.navFirstOpen) {
      this.navFirstOpen = false;
      /* a tab the saved layout gives back (a moment later) is the one to show: never a second one */
      await new Promise((r) => window.setTimeout(r, 600));
      if (!this.navUnloading) await this.revealNav(true);
    }
    /* Interface was off or reloaded (Obsidian takes a plugin's tabs with it): the tab comes back, unless the person closed it */
    else if (this.settings.appNav && !this.settings.appNavClosed && !this.navLeaves().length) {
      /* after a reload Obsidian gives the tab back a moment later: wait for it before making one */
      await new Promise((r) => window.setTimeout(r, 600));
      if (!this.navUnloading && !this.navLeaves().length) await this.revealNav(true);
    }
    else if (this.settings.appNav && this.settings.appNavOnStart === 'nav') await this.revealNav(false);
    else if (this.settings.appNav && this.settings.appNavOnStart === 'files') this.revealFiles();
    /* The sidebar folding or showing another tab changes no workspace event of its own in every build: watch its class. */
    const ls = this.app.workspace.leftSplit;
    const box = ls && ls.containerEl;
    if (box && typeof MutationObserver === 'function') {
      let t = 0;
      const mo = new MutationObserver(() => { window.clearTimeout(t); t = window.setTimeout(() => this.applyRibbonRule(), 30); });
      mo.observe(box, { attributes: true, attributeFilter: ['class', 'style'], subtree: true });
      this.navRegister(() => { mo.disconnect(); window.clearTimeout(t); });
    }
    this.watchPlanner();
    this.applyRibbonRule();
  },

  /* The Planner says when its tasks change (api.onChange): today's count follows. */
  watchPlanner() {
    const api = this.pluginApi('icor-for-life-planner');
    if (!api || typeof api.onChange !== 'function' || this.plannerWatched) return;
    try {
      /* 1.14.0: the Planner's tasks changed: its nav item is asked again at the next draw (as when it says navChanged) */
      const off = api.onChange(() => { this.navPlannerToday = null; if (this.navItems) this.navItems.stale('icor-for-life-planner'); this.navSoon(); });
      this.plannerWatched = true;
      if (typeof off === 'function') this.navRegister(off);
    } catch (e) { /* an older Planner: the count is read when the navigation draws */ }
  },

  navLeaves() {
    const ws = this.app.workspace;
    return ws && typeof ws.getLeavesOfType === 'function' ? ws.getLeavesOfType(APP_NAV_VIEW) : [];
  },

  /* The tab: made in the left sidebar when it is missing, shown, and (keys) the focus on the active place. */
  async revealNav(make, focus) {
    const ws = this.app.workspace;
    let leaf = this.navLeaves()[0];
    if (!leaf && make) {
      /* the first tab of the left sidebar, before Files: the tab row narrows when the ribbon goes (the window buttons
         take its room on macOS), and a tab at the end would be the one cut off */
      const ls = ws.leftSplit;
      const tabs = ls && Array.isArray(ls.children) ? ls.children.find((c) => c && Array.isArray(c.children)) : null;
      leaf = tabs && typeof ws.createLeafInParent === 'function' ? ws.createLeafInParent(tabs, 0) : null;
      if (!leaf) leaf = typeof ws.getLeftLeaf === 'function' ? ws.getLeftLeaf(false) : null;
      if (!leaf) return null;
      await leaf.setViewState({ type: APP_NAV_VIEW, active: true });
    }
    if (!leaf) return null;
    if (this.settings.appNavClosed) { this.settings.appNavClosed = false; void this.saveData(this.settings); }
    if (typeof ws.revealLeaf === 'function') await ws.revealLeaf(leaf);
    if (focus && leaf.view && typeof leaf.view.focusRow === 'function') {
      this.navReturn = ws.getMostRecentLeaf ? ws.getMostRecentLeaf() : null;
      leaf.view.focusRow(leaf.view.focusKey);
    }
    this.applyRibbonRule();
    return leaf;
  },

  revealFiles() {
    const leaf = this.fileExplorerLeaf && this.fileExplorerLeaf();
    if (leaf && typeof this.app.workspace.revealLeaf === 'function') void this.app.workspace.revealLeaf(leaf);
  },

  navOpened(view) {
    this.navViews.add(view);
    /* one App navigation per window: a second one (a restored layout and a first run meeting) goes */
    const leaves = this.navLeaves();
    if (leaves.length > 1) for (const l of leaves) if (l !== view.leaf) l.detach();
    this.applyRibbonRule();
  },
  navClosed(view) { this.navViews.delete(view); window.setTimeout(() => this.applyRibbonRule(), 0); },

  /* Closed by the person (not by Interface going off or reloading, when Obsidian takes a plugin's tabs with it): this
     instance saw a tab and now sees none, while it is loaded. Remembered, so the tab is not put back (decision A4). */
  noteNavClosed() {
    const n = this.navLeaves().length;
    if (this.navHad && n === 0 && !this.navUnloading && this._loaded !== false && this.settings.appNav && !this.settings.appNavClosed) {
      this.settings.appNavClosed = true;
      void this.saveData(this.settings);
    }
    this.navHad = n > 0;
  },

  /* 1.8.3: the place in front, from what the last model knew (its folders, the bots, the plugins' view types), without
     building the model again; each navigation moves its soft fill to that row at once. Again on the next frame. */
  navActiveKey() {
    const c = this.navCtx;
    if (!c) return undefined;
    try { return this.activePlace(c.folders, c); } catch (e) { return undefined; }
  },
  navFollow() {
    if (!this.navViews || !this.navViews.size) return;
    const run = () => {
      const key = this.navActiveKey();
      if (key === undefined) return;
      for (const v of this.navViews) if (typeof v.followActive === 'function') v.followActive(key);
    };
    run();
    const frame = typeof window.requestAnimationFrame === 'function' ? (f) => window.requestAnimationFrame(f) : (f) => window.setTimeout(f, 16);
    frame(() => { if (!this.navUnloading) run(); });
  },

  /* The vault is loaded (Obsidian sends one `create` per file before that). */
  navLive() {
    const ws = this.app.workspace;
    return !ws || ws.layoutReady !== false;
  },

  /* One pass over the open navigations: each builds the model and draws only what changed (the view's render). */
  refreshNav() {
    this.navRuns = (this.navRuns || 0) + 1;
    for (const v of this.navViews || []) v.render();
    this.applyRibbonRule();
  },

  /* The plugins' nav items, kept (navItemKeeper): asked through the ICOR kit's nav contract, which checks the answer. */
  navItemKeeperNew() {
    return navItemKeeper({
      ask: (id, place) => (IcorKit.navItemOf ? IcorKit.navItemOf(this.app, id, place) : null),
      api: (id) => this.pluginApi(id),
      day: () => navToday(),
      now: () => (typeof performance !== 'undefined' && performance && typeof performance.now === 'function' ? performance.now() : Date.now()),
      cheap: 4,
    });
  },
  navItem(id, place) {
    if (!this.navItems) this.navItems = this.navItemKeeperNew();
    return this.navItems.get(id, place);
  },

  /* A pointer down in the navigation (true) or up again (false): redraws wait in between, a second at most. */
  navPress(on) {
    window.clearTimeout(this.navPressTimer);
    this.navPressing = !!on;
    const t = this.navThrottle;
    if (on) {
      if (t) t.hold();
      this.navPressTimer = window.setTimeout(() => this.navPress(false), 1000);
    } else if (t) t.release();
  },

  /* A row's place, opened (1.8.2): the row's own open, then, for a place whose plugin shows its tab without making it
     active, that tab made the active one. An open Journal is made active at once (it is one view, made once). */
  navGo(r, e, row, newTab, mainTried) {
    if (!r || typeof r.go !== 'function') return;
    const want = this.navPlaceView(r.key);
    if (want && want.reuse && !newTab) {
      const leaf = this.placeLeaf(want.type);
      if (leaf && (typeof want.reuse !== 'function' || want.reuse(leaf))) { this.activateLeaf(leaf); return; }
    }
    /* 1.11.0 (the quick look, 6 Dec, point 4: "clicking home doesn't change anything on the main content, only changes
       the focus on the sidebar"): a place whose view has a tab only in a sidebar (Focus moved to the right sidebar) gets
       one in the main area first, so the plugin's own open (which takes the first tab of its type, the main area's
       first) shows it there; the sidebar's tab stays as it is */
    if (want && !newTab && !mainTried) {
      const made = this.navMainLeaf(want);
      if (made) {
        /* once per click: the second round never makes another tab, whatever the first one became */
        void made.then((leaf) => { if (leaf && !this.navUnloading) this.navGo(r, e, row, false, true); });
        return;
      }
    }
    /* the main-area tab of a place with its own page (Home on Today, Map on the Map) shows that page even if the
       plugin's own open went to another tab of its type */
    const mainLeaf = want && want.state && !newTab ? this.placeLeaf(want.type) : null;
    /* 1.8.3: a place that is a folder with no Base (Workbench, an empty Handwriting) shows in Files and leaves the main
       area as it was: its row is the place you are in until the main area shows something else */
    this.navRevealed = r.reveal ? { key: r.key, front: this.navFrontSig() } : null;
    let ran = null;
    try { ran = r.go(e, row, !!newTab); } catch (x) { console.error('ICOR Interface: the App navigation could not open', r.key, x); }
    if (r.reveal) this.navFollow();
    if (want) this.navSettle(want.type);
    if (mainLeaf) void Promise.resolve(ran).then(() => new Promise((res) => window.setTimeout(res, 300))).then(() => {
      if (this.navUnloading || !mainLeaf.view) return;
      const wantTab = want.state.tab;
      if (wantTab && mainLeaf.view.tab !== wantTab && typeof mainLeaf.setViewState === 'function') {
        const vs = mainLeaf.getViewState();
        void mainLeaf.setViewState({ type: vs.type, active: true, state: Object.assign({}, vs.state || {}, want.state) });
      }
      const ws = this.app.workspace;
      const a = ws && ws.activeLeaf;
      if (a && a !== mainLeaf && typeof a.getRoot === 'function' && a.getRoot() !== ws.rootSplit && navTypeIs(want.type, a.view && a.view.getViewType && a.view.getViewType())) this.activateLeaf(mainLeaf);
    }).catch(() => {});
  },
  /* The view a row's place is shown in: NAV_PLACE_VIEWS, else the view type the place's plugin said (nav contract
     `viewType`, kept in navCtx), else none. */
  navPlaceView(key) {
    if (NAV_PLACE_VIEWS[key]) return NAV_PLACE_VIEWS[key];
    const vt = this.navCtx && this.navCtx.viewTypes && this.navCtx.viewTypes[key];
    return Array.isArray(vt) && vt.length ? { type: vt[0] } : null;
  },
  /* 1.11.0: when the view of a place has a tab in a sidebar and none in the main area, a new main-area tab of it, made
     with the sidebar tab's state (and the place's own, Home on Today, Map on the Map). A promise of the tab, or null when
     nothing was needed (a main-area tab is there, or no tab anywhere: the plugin opens its own in the main area). */
  navMainLeaf(want) {
    const ws = this.app.workspace;
    if (!ws || typeof ws.getLeaf !== 'function' || typeof ws.iterateAllLeaves !== 'function') return null;
    if (this.placeLeaf(want.type)) return null;
    let side = null;
    ws.iterateAllLeaves((l) => {
      if (side || (typeof l.getRoot === 'function' && l.getRoot() === ws.rootSplit)) return;
      const v = l.view;
      const t = v && typeof v.getViewType === 'function' ? v.getViewType() : '';
      if (navTypeIs(want.type, t)) side = l;
    });
    if (!side) return null;
    /* a second click while the first tab is being made waits for that one (no second tab) */
    const key = String(want.type);
    this.navMaking = this.navMaking || new Map();
    if (this.navMaking.has(key)) return this.navMaking.get(key).then(() => null);
    const vs = typeof side.getViewState === 'function' ? side.getViewState() : { type: side.view.getViewType() };
    const leaf = ws.getLeaf('tab');
    const job = Promise.resolve(leaf.setViewState({ type: vs.type, active: true, state: Object.assign({}, vs.state || {}, want.state || {}) }))
      .then(() => { if (typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(leaf, { focus: true }); return leaf; })
      .catch((x) => { console.error('ICOR Interface: the App navigation could not open a main-area tab', want.type, x); if (typeof leaf.detach === 'function') leaf.detach(); return null; })
      .finally(() => { this.navMaking.delete(key); });
    this.navMaking.set(key, job);
    return job;
  },
  /* The tab of a view type in the main area, the one used last. */
  placeLeaf(type) {
    const ws = this.app.workspace;
    if (!ws || typeof ws.getLeavesOfType !== 'function') return null;
    const all = [];
    if (typeof ws.iterateRootLeaves === 'function') ws.iterateRootLeaves((l) => { const v = l.view; const t = v && typeof v.getViewType === 'function' ? v.getViewType() : (l.getViewState ? l.getViewState().type : ''); if (navTypeIs(type, t)) all.push(l); });
    all.sort((a, b) => (b.activeTime || 0) - (a.activeTime || 0));
    return all[0] || null;
  },
  activateLeaf(leaf) {
    const ws = this.app.workspace;
    if (leaf.isDeferred && typeof leaf.loadIfDeferred === 'function') void leaf.loadIfDeferred();
    if (typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(leaf, { focus: true });
    if (typeof ws.revealLeaf === 'function') void ws.revealLeaf(leaf);
  },
  /* For a second and a half after a place was asked for: once its tab shows in the main area while the focus is still
     where the click left it (the navigation, or the tab that was active), that tab becomes the active one. It stops when
     another tab is made active, so it never takes the focus from where the person went. */
  navSettle(type) {
    const ws = this.app.workspace;
    if (!ws) return;
    const until = Date.now() + 1500;
    const from = ws.activeLeaf;
    const frame = typeof window.requestAnimationFrame === 'function' ? (f) => window.requestAnimationFrame(f) : (f) => window.setTimeout(f, 16);
    const tick = () => {
      if (this.navUnloading || Date.now() > until) return;
      const a = ws.activeLeaf;
      const inMain = a && typeof a.getRoot === 'function' && a.getRoot() === ws.rootSplit;
      if (inMain && a !== from) return;
      const leaf = this.placeLeaf(type);
      if (leaf && leaf === a) return;
      const shown = leaf && leaf.view && leaf.view.containerEl && leaf.view.containerEl.isConnected && leaf.view.containerEl.offsetParent !== null;
      if (shown) { ws.setActiveLeaf(leaf, { focus: true }); return; }
      frame(tick);
    };
    frame(tick);
  },

  /* esc in the navigation: back to the note the focus came from. */
  navBack() {
    const ws = this.app.workspace;
    const leaf = (this.navReturn && this.navReturn.view) ? this.navReturn : (ws.getMostRecentLeaf ? ws.getMostRecentLeaf() : null);
    if (leaf && typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(leaf, { focus: true });
    const v = leaf && leaf.view;
    if (v && v.editor && typeof v.editor.focus === 'function' && (typeof v.getMode !== 'function' || v.getMode() === 'source')) v.editor.focus();
    /* a view that takes no focus of its own (a Base, the Planner): the keys leave the navigation all the same */
    const a = document.activeElement;
    if (a && typeof a.closest === 'function' && a.closest('.icor-an') && typeof a.blur === 'function') a.blur();
  },

  /* Whether the App navigation is the tab the left sidebar shows now. */
  navShown(leaf) {
    if (!leaf) return false;
    const p = leaf.parent;
    if (p && Array.isArray(p.children) && typeof p.currentTab === 'number') return p.children[p.currentTab] === leaf;
    const c = leaf.view && leaf.view.containerEl;
    return !!(c && (typeof c.isShown === 'function' ? c.isShown() : c.offsetParent !== null));
  },

  /* The ribbon rule (decision A2, safety A4), as one body class. */
  applyRibbonRule() {
    const body = document.body;
    if (!body) return;
    this.noteNavClosed();
    const leaf = this.navLeaves()[0];
    const ws = this.app.workspace;
    const ls = ws && ws.leftSplit;
    const rib = ws && ws.leftRibbon;
    const inLeft = !!(leaf && ls && typeof leaf.getRoot === 'function' ? leaf.getRoot() === ls : !!leaf);
    const hide = navHidesRibbon({
      enabled: !!this.settings.appNav,
      ribbonInNav: !!this.settings.ribbonInNav,
      readable: !!(rib && Array.isArray(rib.items) && rib.items.length && rib.items.some((i) => i && typeof i.callback === 'function')),
      open: inLeft,
      shown: this.navShown(leaf),
      collapsed: !ls || !!ls.collapsed,
      mobile: !!(Platform && Platform.isMobile),
    });
    if (body.classList.contains(APP_NAV_RIBBON_CLASS) !== hide) body.classList.toggle(APP_NAV_RIBBON_CLASS, hide);
    /* no navigation open: it spends no marker, so the work view keeps its own */
    if (!leaf && body.classList.contains('icor-an-has-marker')) body.classList.remove('icor-an-has-marker');
  },

  async answerNavOffer(hide) {
    this.settings.appNavOffer = 'done';
    this.settings.ribbonInNav = !!hide;
    await this.saveData(this.settings);
    this.refreshNav();
  },

  async navToggle(key, to) {
    /* 1.8.4: from what the row shows (a bot in front shows open with no fold of its own), so its caret always acts */
    let now = !!this.navFolds[key];
    for (const v of this.navViews || []) { const r = v.byKey && v.byKey.get(key); if (r && typeof r.open === 'boolean') { now = r.open; break; } }
    const next = typeof to === 'boolean' ? to : !now;
    if (next === now) return;
    this.navFolds[key] = next;
    this.settings.appNavFolds = Object.assign({}, this.navFolds);
    void this.saveData(this.settings);
    for (const v of this.navViews || []) { v.focusKey = v.focusKey || key; v.render(true); }
  },

  pluginOn(id) {
    const p = this.app.plugins;
    return !!(p && p.enabledPlugins && p.enabledPlugins.has(id) && p.plugins && p.plugins[id]);
  },
  pluginApi(id) {
    const p = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins[id];
    return p && p.api && typeof p.api === 'object' ? p.api : null;
  },
  coreOn(id) {
    const ip = this.app.internalPlugins;
    if (!ip) return false;
    const p = typeof ip.getPluginById === 'function' ? ip.getPluginById(id) : (ip.plugins && ip.plugins[id]);
    return !!(p && p.enabled);
  },

  /* The ribbon's live items by key (the callback with them). */
  ribbonItem(key) {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return null;
    return rib.items.find((i) => i && (i.id === key)) || null;
  },
  ribbonItemOfPlugin(pluginId) {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return null;
    return rib.items.find((i) => i && i.buttonEl && pluginOfKey(i.id) === pluginId) || null;
  },
  /* A ribbon item's click, as if on the row: plugins that open a menu where the click was open it beside the row. */
  runRibbon(item, ev, row) {
    if (!item) return false;
    /* 1.12.2 (validation week 2, m1): an icon that is one of Obsidian's commands runs that command, as the palette
       does, so both make the same thing in the same place ("Create new canvas": ICOR Canvases takes the command over).
       A ⌘-click keeps the icon's own callback, which ICOR Canvases also takes over, to open it in a new tab. */
    const cmd = RIBBON_COMMANDS[item.id];
    const toTab = !!(ev && (ev.metaKey || ev.ctrlKey || ev.button === 1));
    if (cmd && !toTab && this.runCommand(cmd)) return true;
    let e = ev;
    if (!e || typeof e.clientX !== 'number' || !e.clientX) {
      const b = row && row.getBoundingClientRect ? row.getBoundingClientRect() : { right: 0, top: 0, height: 0 };
      try { e = new MouseEvent('click', { clientX: b.right, clientY: b.top + b.height / 2, bubbles: true }); } catch (x) { e = null; }
    }
    if (typeof item.callback === 'function') { item.callback(e); return true; }
    if (item.buttonEl) { item.buttonEl.click(); return true; }
    return false;
  },
  runCommand(id) {
    const c = this.app.commands;
    if (!c || typeof c.executeCommandById !== 'function') return false;
    if (typeof c.findCommand === 'function' && !c.findCommand(id)) return false;
    return c.executeCommandById(id) !== false;
  },

  navSearch() {
    if (!this.runCommand('switcher:open')) this.runRibbon(this.ribbonItem('switcher:Open quick switcher'), null, null);
  },
  navNew(e, el) {
    const it = this.ribbonItem('icor-for-life-objects:New object');
    if (it) this.runRibbon(it, e, el);
    else this.runCommand('file-explorer:new-file');
  },

  /* A file in the main area, in this tab or a new one. */
  openPath(path, newTab) {
    const f = path && this.app.vault.getAbstractFileByPath(path);
    if (!f) return false;
    if (f.children) return this.revealInFiles(path);
    /* 1.8.2: a new tab is the active tab (⌘-click, ⌘↵), as a link opened in a new tab is */
    void this.app.workspace.getLeaf(newTab ? 'tab' : false).openFile(f, { active: true });
    return true;
  },

  /* The vault's places as folders: from the schema (through the kit) where a type lives, else the ICOR names. */
  navFolders() {
    const kit = this.kit;
    const has = (p) => !!(p && this.app.vault.getAbstractFileByPath(p));
    const typeFolder = (t, fallback) => {
      let f = null;
      try { f = kit ? kit.folderOf(t) : null; } catch (e) { f = null; }
      return has(f) ? f : (has(fallback) ? fallback : null);
    };
    const tops = (this.app.vault.getRoot().children || []).filter((c) => c.children).map((c) => c.name);
    const top = (re) => tops.find((n) => re.test(n)) || null;
    const parent = (p) => (p && p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : null);
    const person = typeFolder('person', '05 Contacts/People');
    return {
      people: person,
      inbox: top(/(^|\s)Inbox$/),
      goals: typeFolder('goal', '03 My Life/Goals'),
      projects: typeFolder('project', '03 My Life/Projects'),
      topics: typeFolder('topic', '03 My Life/Topics'),
      habits: typeFolder('habit', '03 My Life/Habits'),
      keyElements: typeFolder('key-element', '03 My Life/Key Elements'),
      notes: typeFolder('note', '04 Notes'),
      contacts: parent(person) || top(/Contacts$/),
      sources: typeFolder('source', '06 Sources'),
      workbench: top(/Workbench$/),
      /* 1.10.0: the kept files of documents (PDFs, office files) and the scans waiting in the Inbox, when they exist */
      docFiles: (() => { const f = top(/(^|\s)Files$/); return f && this.app.vault.getAbstractFileByPath(`${f}/Documents`) ? `${f}/Documents` : null; })(),
      scans: (() => { const i = top(/(^|\s)Inbox$/); return i && this.app.vault.getAbstractFileByPath(`${i}/Scanner Inbox`) ? `${i}/Scanner Inbox` : null; })(),
      daily: typeof this.kit?.dailyFolder === 'function' ? this.kit.dailyFolder() : null,
    };
  },

  /* A folder's Base: <folder>/<name>.base, else one directly in it, else one a level down (Contacts: People.base). */
  baseOf(folder, prefer) {
    const first = prefer ? this.baseOf(prefer) : null;
    if (first && folder && first.startsWith(`${folder}/`)) { const own = this.app.vault.getAbstractFileByPath(`${folder}/${folder.split('/').pop()}.base`); if (!own) return first; }
    const f = folder && this.app.vault.getAbstractFileByPath(folder);
    if (!f || !f.children) return null;
    const name = folder.split('/').pop();
    const direct = f.children.filter((c) => c.extension === 'base');
    /* 1.8.3: "04 Notes" has Notes.base: the folder's name without its ICOR number is its own name too */
    const bare = name.replace(/^\d+[\s._-]+/, '');
    const own = direct.find((c) => c.basename === name) || direct.find((c) => c.basename === bare);
    if (own) return own.path;
    if (direct.length) return direct[0].path;
    for (const c of f.children) if (c.children) { const b = c.children.find((x) => x.extension === 'base'); if (b) return b.path; }
    return null;
  },

  /* Today's daily note's path, as Obsidian's Daily notes plugin names it. */
  todayPath() {
    const ip = this.app.internalPlugins;
    const dn = ip && typeof ip.getPluginById === 'function' ? ip.getPluginById('daily-notes') : null;
    const o = (dn && dn.instance && dn.instance.options) || {};
    const m = window.moment;
    if (typeof m !== 'function') return null;
    const folder = String(o.folder || '').replace(/^\/+|\/+$/g, '');
    const name = m().format(o.format || 'YYYY-MM-DD');
    return `${folder ? `${folder}/` : ''}${name}.md`;
  },

  /* Which place the main area shows now (decision A13), as the key of its row. 1.8.3: for every place. `ctx` (what the
     model knows): viewTypes ({ place: [types] }, from the plugins' nav items), bots (the ICOR Agents rows' ids) and lead,
     targets ({ path: key }, a row whose file is in front: Documents.base is Documents, not Notes) and places ([[key,
     folder]], the most specific folder wins). */
  /* The tab in front: the main area's last used tab. (1.8.3 to 1.8.5 also took a bot's chat in the right sidebar used
     after it; 1.8.6 draws no bots, so the main area's place stays lit.) */
  navFrontLeaf() {
    const ws = this.app.workspace;
    return ws && typeof ws.getMostRecentLeaf === 'function' ? ws.getMostRecentLeaf(ws.rootSplit) : null;
  },
  /* What the main area shows, as one string (the tab and its file), to tell when it changed. */
  navFrontSig() {
    const l = this.navFrontLeaf();
    const v = l && l.view;
    return l ? [l.id || '', v && typeof v.getViewType === 'function' ? v.getViewType() : '', v && v.file ? v.file.path : ''].join('\u0001') : '';
  },
  activePlace(folders, ctx) {
    const c = ctx || {};
    if (this.navRevealed) {
      if (this.navRevealed.front === this.navFrontSig()) return this.navRevealed.key;
      this.navRevealed = null;
    }
    const leaf = this.navFrontLeaf();
    const view = leaf && leaf.view;
    const type = view && typeof view.getViewType === 'function' ? view.getViewType() : '';
    const place = navPlaceOfType(type, c.viewTypes);
    /* 1.8.6: a bot's chat has no row here (its Bots tab is its place) */
    if (place === 'holista' || /^icor-chat/.test(type)) return null;
    /* 1.10.0: Focus on its Map tab is the Map row, on any other tab Home */
    if (place === 'home' && view && view.tab === 'map') return 'map';
    if (place) return place;
    const file = view && view.file;
    /* 1.11.0: the Handwriting place, and a handwritten note in front wherever it sits (the Inbox too), is Handwriting */
    if (type === FOLDER_PLACE_VIEW && view && view.mode === 'handwriting') return 'handwriting';
    if (file && c.handwriting && this.navTypeOf(file.path) === 'handwriting') return 'handwriting';
    /* 1.10.0: a folder shown as a place is its row, by the folder (the most specific wins) */
    const p = type === FOLDER_PLACE_VIEW ? (view && view.path) : (file && file.path);
    if (!p) return null;
    if (c.targets && Object.prototype.hasOwnProperty.call(c.targets, p)) return c.targets[p];
    if (p === this.todayPath()) return 'today';
    const places = Array.isArray(c.places) ? c.places
      : ['goals', 'projects', 'topics', 'habits', 'keyElements', 'inbox', 'notes', 'contacts', 'sources', 'workbench'].map((k) => [k, folders && folders[k]]);
    const k = navPlaceOfPath(p, places);
    if (k) return k;
    if (/^icor-for-life-planner/.test(String(file.parent && file.parent.path))) return 'planner';
    return null;
  },

  /* 1.8.3: the places Notes unfolds into, from the vault's schema (never a fixed path): Documents (by type when documents
     share the notes' folder: its Base, else ICOR Objects' table of the type, else the folder), Handwriting, Meetings,
     Highlights (PDF highlights: the type's folder, else a Highlights folder in the notes' folder) and Videos. Only the
     places whose folder or type exists. Each: { key, label, icon (the type's), type, folder, base, byType }. */
  navNotesPlaces(folders, schema) {
    const notes = folders && folders.notes;
    if (!notes) return [];
    const kit = this.kit;
    const vault = this.app.vault;
    const has = (p) => !!(p && vault.getAbstractFileByPath(p));
    const types = (schema && schema.types) || {};
    const folderOfType = (t) => {
      if (!types[t]) return null;
      let f = null;
      try { f = kit && typeof kit.folderOf === 'function' ? kit.folderOf(t) : (types[t].folder || null); } catch (e) { f = null; }
      return has(f) ? f : null;
    };
    const icon = (t, fb) => { try { return (schema && IcorKit.iconIn(schema, t)) || fb; } catch (e) { return fb; } };
    const out = [];
    if (types.document) {
      const f = folderOfType('document');
      if (f && f !== notes) out.push({ key: 'documents', label: 'Documents', icon: icon('document', 'file-badge'), type: 'document', folder: f, base: this.baseOf(f) });
      else {
        const label = String(types.document.label || 'Document');
        const plural = /s$/i.test(label) ? label : `${label}s`;
        const base = [`${notes}/${plural}.base`].find(has) || null;
        out.push({ key: 'documents', label: 'Documents', icon: icon('document', 'file-badge'), type: 'document', folder: notes, base, byType: true });
      }
    }
    const own = (key, label, t, fb, folder) => {
      const f = folder !== undefined ? folder : folderOfType(t);
      if (f && f !== notes) out.push({ key, label, icon: icon(t, fb), type: t, folder: f, base: this.baseOf(f) });
    };
    own('handwriting', 'Handwriting', 'handwriting', 'pen-line');
    /* 1.10.0 (flow qualification F05-01): handwritten notes wait in the Inbox until they are archived, so a vault with no
       archive folder yet still has a Handwriting place: every note of the type, wherever it is (ICOR Objects' table) */
    if (types.handwriting && !out.some((x) => x.key === 'handwriting')) out.push({ key: 'handwriting', label: 'Handwriting', icon: icon('handwriting', 'pen-line'), type: 'handwriting', folder: folderOfType('handwriting') || folders.inbox || notes, base: null, byType: true });
    own('meetings', 'Meetings', 'meeting', 'calendar-clock');
    own('highlights', 'Highlights', 'pdf-highlight', 'highlighter', folderOfType('pdf-highlight') || folderOfType('highlight') || (has(`${notes}/Highlights`) ? `${notes}/Highlights` : null));
    own('videos', 'Videos', 'video', 'film');
    return out;
  },

  /* What the view draws: the groups of rows, the foot, the card, the search key. */
  navModel() {
    const s = this.settings;
    const folders = this.navFolders();
    const counts = this.navCounts(folders);
    const hidden = Array.isArray(s.appNavHidden) ? s.appNavHidden : [];
    const show = (key) => !hidden.includes(key);
    const folds = this.navFolds;
    /* 1.14.0 (ICOR-83): each plugin's nav item once, shared by every row that reads it, kept until the plugin says
       it changed (navItem) */
    const nav = (id, place) => this.navItem(id, place);
    const schema = this.kit && typeof this.kit.schema === 'function' ? this.kit.schema() : null;
    const typeIcon = (t, fb) => { try { return (schema && IcorKit.iconIn(schema, t)) || fb; } catch (e) { return fb; } };
    /* 1.8.3: what tells which place is in front, read once per model and kept (navCtx) so the soft fill can follow a new
       tab at once without building the model again: the plugins' view types, the bots, the files and folders of rows */
    const niFocusHome = this.pluginOn('icor-for-life-focus') ? nav('icor-for-life-focus', 'home') : null;
    const niFocusInbox = this.pluginOn('icor-for-life-focus') ? nav('icor-for-life-focus', 'inbox') : null;
    const niJournal = this.pluginOn('icor-for-life-journal') ? nav('icor-for-life-journal', 'journal') : null;
    const niPlanner = this.pluginOn('icor-for-life-planner') ? nav('icor-for-life-planner', 'planner') : null;
    const niChat = this.pluginOn('icor-for-life-chat') ? nav('icor-for-life-chat') : null;
    const connect = this.pluginOn('icor-for-life-connect') ? nav('icor-for-life-connect') : null;
    const plannerProjects = !!(this.pluginOn('icor-for-life-planner') && this.app.viewRegistry && this.app.viewRegistry.viewByType && this.app.viewRegistry.viewByType['icor-for-life-planner-projects']);
    const bots = niChat && Array.isArray(niChat.children) ? niChat.children : [];
    const notesPlaces = this.navNotesPlaces(folders, schema).filter((x) => show(x.key));
    /* 1.8.3: the file each row opens is that row's place in front, whatever folder it sits in (Documents.base in 04 Notes
       is Documents); a base a more specific row opens is never also a sibling's (Notes then shows its folder) */
    const targets = {};
    for (const x of notesPlaces) if (x.base) targets[x.base] = x.key;
    const bases = {};
    for (const k of ['goals', 'projects', 'topics', 'habits', 'keyElements', 'notes', 'contacts', 'sources']) {
      const b = folders[k] ? this.baseOf(folders[k], k === 'contacts' ? folders.people : null) : null;
      bases[k] = b && targets[b] && targets[b] !== k ? null : b;
      if (bases[k]) targets[bases[k]] = k;
    }
    const places = ['goals', 'projects', 'topics', 'habits', 'keyElements', 'inbox', 'notes', 'contacts', 'sources', 'workbench', 'docFiles', 'scans'].map((k) => [k, folders[k]]);
    for (const x of notesPlaces) if (!x.byType) places.push([x.key, x.folder]);
    const ctx = this.navCtx = {
      folders, targets, places,
      handwriting: notesPlaces.some((x) => x.key === 'handwriting'),
      viewTypes: {
        inbox: navViewTypes(niFocusInbox),
        home: navViewTypes(niFocusHome),
        projects: plannerProjects ? ['icor-for-life-planner-projects'] : [],
        planner: navViewTypes(niPlanner),
        journal: navViewTypes(niJournal),
        myicor: navViewTypes(connect),
        holista: navViewTypes(niChat),
      },
      bots: bots.map((b) => b.id),
      lead: (bots.find((b) => b && b.lead === true) || {}).id || null,
      /* 1.8.4: the bots' sessions and the rooms, to tell which session is in front */
      chat: niChat ? { children: bots, rooms: Array.isArray(niChat.rooms) ? niChat.rooms : [] } : null,
    };
    const active = this.activePlace(folders, ctx);
    const fileRow = (key, label, icon, path, extra) => (path ? Object.assign({
      key, label, icon, active: active === key, newTab: true,
      go: (e, row, newTab) => { if (!this.openPath(path, newTab)) this.revealInFiles(path); },
    }, extra || {}) : null);
    const folderRow = (key, label, icon, folder, extra) => {
      if (!folder) return null;
      /* Contacts: People.base before Companies.base, when the folder has none of its own */
      const base = Object.prototype.hasOwnProperty.call(bases, key) ? bases[key] : this.baseOf(folder, key === 'contacts' ? folders.people : null);
      return base ? fileRow(key, label, icon, base, extra) : this.folderPlaceRow(key, label, icon, folder, active, extra);
    };
    const ribbonRow = (key, label, icon, pluginId, extra) => {
      const it = this.ribbonItemOfPlugin(pluginId);
      const ni = nav(pluginId, key);
      if (!it && !ni) return null;
      return Object.assign({
        key, label, icon, active: active === key, newTab: !!ni,
        meta: ni && ni.meta ? ni.meta : '', metaLabel: ni && ni.metaLabel,
        go: (e, row, newTab) => { if (ni) ni.open(!!newTab); else this.runRibbon(it, e, row); },
      }, extra || {});
    };
    const g1 = [], g2 = [], g3 = [];
    /* Home is Focus (decision A7: no Focus row of its own) */
    if (this.pluginOn('icor-for-life-focus') && show('home')) {
      const ni = niFocusHome;
      g1.push({ key: 'home', label: 'Home', icon: 'home', active: active === 'home', newTab: false, title: 'Home · Focus on Today',
        go: (e, row) => { if (ni) ni.open(false); else if (!this.runCommand(FOCUS_TODAY_COMMAND)) this.runRibbon(this.ribbonItemOfPlugin('icor-for-life-focus'), e, row); } });
    }
    if (this.coreOn('daily-notes') && show('today')) {
      g1.push({ key: 'today', label: 'Today', icon: 'sun', active: active === 'today', meta: navDayMeta(new Date()), newTab: true,
        go: (e, row, newTab) => {
          if (newTab) { const l = this.app.workspace.getLeaf('tab'); this.app.workspace.setActiveLeaf(l, { focus: true }); }
          if (!this.runCommand('daily-notes')) this.runRibbon(this.ribbonItem("daily-notes:Open today's daily note"), e, row);
        } });
    }
    /* Clicking the sidebar changes the active leaf before go(). Use the visible main pane. */
    const writingLeaf = () => {
      const leaf = this.navFrontLeaf?.() || this.writeLeafInFront?.();
      return leaf?.view?.getViewType?.() === 'markdown' && leaf.view.file ? leaf : null;
    };
    if (show('write')) g1.push({ key: 'write', label: 'Write', icon: 'pen-line', active: false, newTab: false, title: 'Write in full screen', go: () => {
      const leaf = writingLeaf();
      if (this.writeSession) void this.writeLeave();
      else if (leaf) { this.activateLeaf(leaf); void this.writeEnter(leaf, { existed: true }); }
      else void this.writeNew();
    } });
    if (folders.inbox && show('inbox')) {
      const ni = niFocusInbox;
      /* 1.8.3: Focus's own Inbox count when it sends one (it counts set-aside items its own way: the row equals its view) */
      const fc = s.appNavCounts === false ? null : navFocusCount(ni);
      const n = fc !== null ? fc : counts.inbox;
      const label = fc !== null && n && typeof ni.metaLabel === 'string' && ni.metaLabel ? ni.metaLabel : (n ? `${n} in the inbox` : '');
      g1.push({ key: 'inbox', label: 'Inbox', icon: 'inbox', active: active === 'inbox', meta: navCount(n), metaLabel: label,
        reveal: ni ? undefined : folders.inbox, go: () => { if (ni) ni.open(false); else this.revealInFiles(folders.inbox); } });
    }
    if (this.pluginOn('icor-for-life-journal') && show('journal')) { const r = ribbonRow('journal', 'Journal', 'book-heart', 'icor-for-life-journal'); if (r) g1.push(r); }
    if (this.pluginOn('icor-for-life-planner') && show('planner')) {
      const r = ribbonRow('planner', 'Planner', 'calendar-days', 'icor-for-life-planner');
      if (r) {
        /* 1.14.0 (ICOR-83): a Planner with a nav item says its own number (none: nothing planned today); only an older
           Planner without one is asked for today's tasks */
        if (!niPlanner && !r.meta && s.appNavCounts !== false) { const n = this.plannerTodayCount(); r.meta = navCount(n); r.metaLabel = n ? `${n} tasks today` : ''; }
        g1.push(r);
      }
    }
    /* My Life folds open; it unfolds by itself when one of its places is open */
    const lifeKids = [
      folderRow('goals', 'Goals', typeIcon('goal', 'target'), folders.goals),
      plannerProjects
        ? { key: 'projects', label: 'Projects', icon: typeIcon('project', 'folder-kanban'), active: active === 'projects',
          go: (e, row) => { const api = this.pluginApi('icor-for-life-planner'); if (api && typeof api.open === 'function') void api.open('projects'); else this.openPath(this.baseOf(folders.projects)); } }
        : folderRow('projects', 'Projects', typeIcon('project', 'folder-kanban'), folders.projects),
      folderRow('topics', 'Topics', typeIcon('topic', 'hash'), folders.topics),
      folderRow('habits', 'Habits', typeIcon('habit', 'repeat'), folders.habits),
      folderRow('keyElements', 'Key Elements', typeIcon('key-element', 'gem'), folders.keyElements),
    ].filter((r) => r && show(r.key));
    if (lifeKids.length && show('mylife')) {
      const inside = lifeKids.some((r) => r.active);
      g2.push({ key: 'mylife', label: 'My Life', icon: 'heart', toggle: true, open: !!folds.mylife || inside, children: lifeKids.map((r) => Object.assign({ parent: 'mylife' }, r)) });
    }
    /* 1.10.0 (flow qualification F05-01, 5 Dec): the Map, Focus's circular map of your life, beside My Life */
    if (this.pluginOn('icor-for-life-focus') && show('map') && this.app.commands && this.app.commands.commands && this.app.commands.commands[FOCUS_MAP_COMMAND]) {
      g2.push({ key: 'map', label: 'Map', icon: 'orbit', active: active === 'map', newTab: false, title: 'Map · where your attention goes',
        go: () => { this.runCommand(FOCUS_MAP_COMMAND); } });
    }
    /* 1.8.3: Notes unfolds like My Life into its places (navNotesPlaces); the Notes row still opens what it opened, its
       caret folds; a place of it in front unfolds it */
    const notesRow = folderRow('notes', 'Notes', typeIcon('note', 'file-text'), folders.notes);
    const objects = this.pluginApi('icor-for-life-objects');
    const ink = this.pluginOn('icor-for-life-ink');
    const placeRow = (x) => {
      /* 1.11.0 (the quick look, 6 Dec, point 8): Handwriting is every handwritten note by its type, wherever it is */
      if (x.key === 'handwriting') {
        const h = { key: x.key, label: x.label, icon: x.icon, active: active === x.key, newTab: true, go: (e, row, newTab) => { void this.openHandwritingPlace(newTab); } };
        if (ink) h.action = { icon: 'plus', label: 'New handwritten note', run: () => { this.runCommand('icor-for-life-ink:new-note'); } };
        return h;
      }
      const r = x.base ? fileRow(x.key, x.label, x.icon, x.base)
        : x.byType && objects && typeof objects.openTable === 'function'
          ? { key: x.key, label: x.label, icon: x.icon, active: active === x.key, newTab: false, go: () => { void objects.openTable(x.type); } }
          : this.folderPlaceRow(x.key, x.label, x.icon, x.folder, active);
      return r;
    };
    /* 1.10.0 (flow qualification F05-01, 5 Dec): Documents and Handwriting are places of their own at the top of the
       navigation, under Notes, no longer folded inside it; Documents unfolds into the kept files (10 Files/Documents)
       and the scans waiting in the Inbox. Notes keeps Meetings, Highlights and Videos. */
    const topKeys = ['documents', 'handwriting'];
    const kids = notesPlaces.filter((x) => !topKeys.includes(x.key)).map((x) => Object.assign(placeRow(x), { parent: 'notes' }));
    if (notesRow && kids.length) {
      notesRow.open = !!folds.notes || kids.some((r) => r.active);
      notesRow.children = kids;
    }
    const tops = {};
    for (const x of notesPlaces) if (topKeys.includes(x.key)) tops[x.key] = placeRow(x);
    if (tops.documents) {
      const dk = [
        folders.docFiles && show('docFiles') ? this.folderPlaceRow('docFiles', 'Files', 'paperclip', folders.docFiles, active) : null,
        folders.scans && show('scans') ? this.folderPlaceRow('scans', 'Scans', 'scan-line', folders.scans, active) : null,
      ].filter(Boolean).map((r) => Object.assign(r, { parent: 'documents' }));
      if (dk.length) { tops.documents.children = dk; tops.documents.open = !!folds.documents || dk.some((r) => r.active); }
    }
    for (const r of [
      notesRow,
      tops.documents || null,
      tops.handwriting || null,
      folderRow('contacts', 'Contacts', typeIcon('person', 'users'), folders.contacts),
      folderRow('sources', 'Sources', typeIcon('source', 'library'), folders.sources),
    ]) if (r && show(r.key)) g2.push(r);
    /* 1.10.0 (flow qualification F05, 5 Dec): Workbench opens as a place in the main area (its work folders, newest
       first); the navigation stays (up to 1.9.1 it revealed the folder in Files, which swapped the navigation away) */
    if (folders.workbench && show('workbench')) g3.push(this.folderPlaceRow('workbench', 'Workbench', 'hammer', folders.workbench, active));
    /* 1.8.6: no ICOR Agents group (ICOR-73): bots and sessions live only in ICOR Agents' own Bots tab */
    /* 1.11.0 (the quick look, 6 Dec, point 5): a count on every object row, each saying what it counts on hover */
    navApplyCounts([g1, g2, g3], counts, s.appNavCounts !== false);
    /* Tools: every other ribbon icon, read live */
    const groups = [{ rows: g1 }, { rows: g2 }, { rows: g3 }];
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (rib && Array.isArray(rib.items)) {
      const items = this.ribbonView();
      const res = resolvePins(items, s.ribbonPinned || [], s.ribbonPinIcons || {});
      const t = navTools(items, s.ribbonPinned || [], { match: res.match, core: this.corePlugins(), hidden });
      const toolRow = (x) => ({
        key: `tool:${x.id}`, toolId: x.id, label: x.title, icon: x.icon, pinned: false,
        go: (e, row) => this.runRibbon(this.ribbonItem(x.id), e, row),
      });
      const rows = t.pins.map((x) => Object.assign(toolRow(x), { pinned: true }));
      const total = t.pins.length + t.more.length;
      if (folds.toolsMore) {
        for (const x of t.more) rows.push(toolRow(x));
        if (t.more.length) rows.push({ key: 'tools:fewer', kind: 'more', label: 'Fewer', go: () => this.navToggle('toolsMore', false) });
      }
      else if (t.more.length) rows.push({ key: 'tools:more', kind: 'more', label: `${t.more.length} more`, go: () => this.navToggle('toolsMore', true) });
      if (total) {
        const label = { key: 'tools', kind: 'label', label: 'Tools', meta: folds.tools || s.appNavCounts === false ? '' : String(total), open: !!folds.tools, children: [] };
        groups.push({ label, rows: folds.tools ? rows.map((r) => Object.assign({ parent: 'tools' }, r)) : [] });
      }
    }
    /* the foot: myICOR (Connect's row), its pages above it when open */
    let foot = null;
    if (this.pluginOn('icor-for-life-connect') && show('myicor')) {
      const it = this.ribbonItemOfPlugin('icor-for-life-connect');
      const mk = navMarkers(connect && connect.dot, []);
      if (connect) {
        const pages = Array.isArray(connect.children) ? connect.children : [];
        foot = {
          key: 'myicor', label: 'myICOR', mark: true, meta: connect.meta || '', metaLabel: connect.metaLabel,
          dot: connect.dot ? (connect.dot === 'marker' && !mk.myicor ? 'filled' : connect.dot) : null,
          active: active === 'myicor', newTab: pages.length === 0,
          toggle: pages.length > 0, open: pages.length ? !!folds.myicor : undefined,
          children: pages.length ? pages.map((p) => ({ key: `page:${p.id}`, parent: 'myicor', label: p.label, icon: p.icon || null, face: p.icon ? null : p.face, newTab: true, go: (e, row, newTab) => p.open(!!newTab) })) : undefined,
          go: pages.length ? null : (e, row, newTab) => connect.open(!!newTab),
        };
      } else if (it) {
        foot = { key: 'myicor', label: 'myICOR', mark: true, go: (e, row) => this.runRibbon(it, e, row) };
      }
    }
    const keys = Platform && Platform.isMobile ? null : hotkeyCaps(this.hotkeyOf('switcher:open'), this.isMac());
    /* the navigation spends the window's marker: the work view's own marker button yields (it reads this class) */
    /* 1.8.6: only myICOR's refused sign-in now; a session that needs you is marked by ICOR Agents' own tab */
    const spent = !!(connect && connect.dot === 'marker');
    if (document.body && document.body.classList) document.body.classList.toggle('icor-an-has-marker', spent);
    return {
      groups, foot,
      offer: s.appNavOffer === 'pending',
      searchKeys: keys,
      canNew: !!this.ribbonItem('icor-for-life-objects:New object') || this.coreOn('file-explorer'),
    };
  },

  /* A row's menu (decision A9): pin or unpin a tool, open a place in a new tab, hide a row from the navigation. */
  navMenuItems(r) {
    const out = [];
    if (!r || r.kind === 'label' || r.kind === 'more') return out;
    if (r.toolId) {
      const at = (this.settings.ribbonPinned || []).indexOf(r.toolId);
      if (at < 0) out.push({ title: 'Pin to the top', icon: 'pin', run: () => { void this.pinIcon(r.toolId).then(() => this.refreshNav()); } });
      else out.push({ title: 'Unpin', icon: 'pin-off', run: () => { void this.unpinIcon(at).then(() => this.refreshNav()); } });
    }
    if (r.newTab && r.go) out.push({ title: 'Open in a new tab', icon: 'file-plus', run: (e, row) => this.navGo(r, null, row, true) });
    if (r.action) out.push({ title: r.action.label, icon: r.action.icon || 'plus', run: () => r.action.run() });
    if (!/^(bot|page|ses|more):/.test(String(r.key))) {
      out.push({ title: 'Hide from the navigation', icon: 'eye-off', run: () => { void this.hideNavRow(r.toolId || r.key); } });
    }
    return out;
  },
  async hideNavRow(key) {
    const list = Array.isArray(this.settings.appNavHidden) ? this.settings.appNavHidden.slice() : [];
    if (!list.includes(key)) list.push(key);
    this.settings.appNavHidden = list;
    await this.saveData(this.settings);
    this.refreshNav();
  },

  /* Settings: App navigation on or off (off closes the tab and the ribbon is back). */
  async setAppNav(on) {
    this.settings.appNav = !!on;
    await this.saveData(this.settings);
    if (on) await this.revealNav(true);
    else for (const leaf of this.navLeaves()) leaf.detach();
    this.applyRibbonRule();
  },

  stopAppNav() {
    this.navUnloading = true;
    if (document.body) document.body.classList.remove(APP_NAV_RIBBON_CLASS, 'icor-an-has-marker');
  },
};

export { APP_NAV_METHODS };
