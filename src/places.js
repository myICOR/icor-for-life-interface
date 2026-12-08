/* ICOR Interface: The places: which view each place opens, a type's place, a path's place, and the folder place view (1.10.0), and
   the plugin's methods that open a place (PLACE_METHODS).
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { setIcon } from './obsidian.js';
import { navDayMeta, navToday } from './app-nav.js';
import { navWorkFolders } from './workbench.js';

/* The view a place opens, for the places whose plugin shows a tab without making it the active one (Journal 1.8.1
   reveals its tab and leaves the focus where the click was): the navigation makes that tab active. Journal is one view,
   made once: an open Journal tab is made active at once, without asking the plugin. */
const NAV_PLACE_VIEWS = {
  /* 1.10.0: an open Focus tab on Today is Home: made active at once, without asking Focus to open again (F05-Home) */
  home: { type: 'icor-focus-view', reuse: (leaf) => !!(leaf && leaf.view && leaf.view.tab === 'today') },
  journal: { type: 'icor-for-life-journal', reuse: true },
  planner: { type: /^icor-for-life-planner-(board|week|projects)$/ },
  projects: { type: 'icor-for-life-planner-projects' },
  myicor: { type: 'myicor-dashboard' },
  /* 1.11.0 (the quick look, 6 Dec, point 4): every place a view shows, so a click shows it in the main area even when
     a tab of the same view sits in a sidebar; `state` is what the main-area tab is made with when only a sidebar has one */
  inbox: { type: 'icor-focus-inbox' },
  map: { type: 'icor-focus-view', state: { tab: 'map' } },
};
/* 1.11.0: home's main-area tab opens on Today */
NAV_PLACE_VIEWS.home.state = { tab: 'today' };
const navTypeIs = (want, type) => (want instanceof RegExp ? want.test(String(type || '')) : want === type);

/* 1.8.3 (ICOR-67): the row of the place in front follows the view, for every place.
   The nav contract's `viewType` (kit nav contract, read here defensively; the kit's navItemOk passes unknown fields
   through): a plugin's navItem(place) MAY say which view type(s) mean "this place is in front", a string or an array of
   strings. Anything else is ignored, and the fallbacks below (NAV_TYPE_PLACES) answer for plugins that send none. Pure. */
function navViewTypes(ni) {
  const v = ni && typeof ni === 'object' ? ni.viewType : null;
  if (typeof v === 'string') return v ? [v] : [];
  if (Array.isArray(v)) return v.filter((x) => typeof x === 'string' && !!x);
  return [];
}
/* The view types a place is known by when its plugin sends no viewType: Focus's Home view and its Inbox view (Focus
   2.8.0), the Planner's Projects view (the My Life "Projects" row) before its other views, the Journal, ICOR Agents'
   chat views, the myICOR dashboard. */
const NAV_TYPE_PLACES = [
  ['icor-focus-inbox', 'inbox'],
  ['icor-focus-view', 'home'],
  ['icor-for-life-planner-projects', 'projects'],
  [/^icor-for-life-planner/, 'planner'],
  [/^icor-for-life-journal/, 'journal'],
  [/^icor-chat/, 'holista'],
  ['myicor-dashboard', 'myicor'],
];
/* The place a view type is: what a plugin said (`viewTypes`, { place: [types] }, in the order given) first, then the
   fallbacks. Pure. */
function navPlaceOfType(type, viewTypes) {
  if (!type) return null;
  for (const [place, types] of Object.entries(viewTypes || {})) if (Array.isArray(types) && types.includes(type)) return place;
  for (const [want, place] of NAV_TYPE_PLACES) if (navTypeIs(want, type)) return place;
  return null;
}
/* A chat view in front: the row of its bot (`bot` in the view's state is the bot's name, the same as its row's id), the
   lead bot's row when the view names none and ICOR Agents marks one `lead: true`, else the ICOR Agents row. Pure. */
function navBotKey(bot, bots, lead) {
  const ids = Array.isArray(bots) ? bots : [];
  if (typeof bot === 'string' && bot) return ids.includes(bot) ? `bot:${bot}` : 'holista';
  return lead && ids.includes(lead) ? `bot:${lead}` : 'holista';
}
/* A file's place by its folder: the most specific folder wins (a note in 04 Notes/Handwriting is Handwriting, not
   Notes). `places`: [[key, folder]]. Pure. */
function navPlaceOfPath(path, places) {
  const p = String(path || '');
  if (!p) return null;
  let best = null, len = -1;
  for (const [key, folder] of Array.isArray(places) ? places : []) {
    if (!folder) continue;
    if ((p === folder || p.startsWith(`${folder}/`)) && folder.length > len) { best = key; len = folder.length; }
  }
  return best;
}

/* The view itself, made with the host's ItemView (a class factory, so the tests load main.js without it). */
/* 1.10.0 (flow qualification F05, 5 Dec): a folder with no Base of its own (Workbench, Documents' files, the Scanner
   Inbox) opens as a place in the main area: its folders and files in one list, the navigation left where it is. Up to
   1.9.1 such a row revealed the folder in Files, and the file tree took the navigation's place. */
const FOLDER_PLACE_VIEW = 'icor-folder-place';
const DATED_NAME = /^(\d{4}-\d{2}-\d{2})\b/;
/* A folder's name as a place says it: "08 Workbench" is Workbench; a dated name ("2026-12-04 A study") keeps its date. Pure. */
function placeName(name) {
  const n = String(name || '');
  return DATED_NAME.test(n) ? n : n.replace(/^\d{1,3}[\s._-]+(?=\D)/, '');
}
/* A folder's entries for the place: folders first, dated ones newest first (a Workbench folder is "YYYY-MM-DD name"),
   the rest by name, Done last; nothing whose name starts with a dot. `children`: [{ name, path, children?, extension?,
   stat? }]. Pure. */
function folderPlaceItems(children) {
  const list = (Array.isArray(children) ? children : []).filter((c) => c && c.name && !c.name.startsWith('.'));
  const cmp = (a, b) => {
    const da = DATED_NAME.exec(a.name), db = DATED_NAME.exec(b.name);
    if (da && db) return da[1] === db[1] ? a.name.localeCompare(b.name) : (da[1] < db[1] ? 1 : -1);
    if (da) return -1;
    if (db) return 1;
    return a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' });
  };
  const folders = list.filter((c) => Array.isArray(c.children)).sort((a, b) => ((a.name === 'Done') - (b.name === 'Done')) || cmp(a, b));
  const files = list.filter((c) => !Array.isArray(c.children)).sort(cmp);
  return folders.map((c) => {
    const kids = c.children.filter((k) => k && k.name && !k.name.startsWith('.'));
    const brief = kids.find((k) => !Array.isArray(k.children) && /^brief\b/i.test(k.name));
    const n = kids.length;
    return { kind: 'folder', name: c.name, path: c.path, sub: `${n === 1 ? '1 item' : `${n} items`}${brief ? ' · brief' : ''}`, brief: brief ? brief.path : null };
  }).concat(files.map((c) => ({ kind: 'file', name: c.extension === 'md' ? c.name.replace(/\.md$/, '') : c.name, path: c.path, ext: c.extension || '', sub: folderPlaceFileSub(c) })));
}
function folderPlaceFileSub(f) {
  const ext = String(f.extension || '');
  const kind = ext === 'md' ? 'Note' : ext === 'base' ? 'Base' : ext === 'canvas' ? 'Canvas' : ext.toUpperCase();
  const t = f.stat && f.stat.mtime ? new Date(f.stat.mtime) : null;
  return t && !isNaN(t) ? `${kind} · ${navDayMeta(t)}` : kind;
}
const FOLDER_PLACE_ICONS = { md: 'file-text', pdf: 'file-badge', base: 'table', canvas: 'layout-dashboard', png: 'image', jpg: 'image', jpeg: 'image', svg: 'image', webp: 'image', mp4: 'film', mov: 'film', m4a: 'audio-lines', mp3: 'audio-lines', html: 'app-window' };
function folderPlaceViewClass(ItemViewBase) {
  return class IcorFolderPlaceView extends ItemViewBase {
    constructor(leaf, plugin) {
      super(leaf);
      this.plugin = plugin;
      this.path = '';
      this.root = '';
      this.focusPath = null;
      this.navigation = true;
    }
    getViewType() { return FOLDER_PLACE_VIEW; }
    getDisplayText() { return this.mode === 'handwriting' ? 'Handwriting' : (this.path ? placeName(this.path.split('/').pop()) : 'Folder'); }
    getIcon() { return this.mode === 'handwriting' ? 'pen-line' : this.plugin.folderPlaceIcon(this.root || this.path); }
    getState() { return Object.assign({}, super.getState ? super.getState() : {}, { path: this.path, root: this.root }, this.mode ? { mode: this.mode } : {}); }
    async setState(state, result) {
      /* 1.11.0: Handwriting is a place of its own (every handwritten note by its type, wherever it is), not a folder */
      this.mode = state && state.mode === 'handwriting' ? 'handwriting' : '';
      if (this.mode) { this.path = ''; this.root = ''; }
      else if (state && typeof state.path === 'string') {
        this.path = state.path;
        this.root = typeof state.root === 'string' && state.root && (state.path === state.root || state.path.startsWith(`${state.root}/`)) ? state.root : state.path;
      }
      if (super.setState) await super.setState(state, result);
      this.render();
      /* the header and the tab say the folder's name, not "Folder" (the header's title was set once, at open) */
      if (this.titleEl && typeof this.titleEl.setText === 'function') this.titleEl.setText(this.getDisplayText());
      if (this.leaf && typeof this.leaf.updateHeader === 'function') this.leaf.updateHeader();
      /* 1.11.0: the same tab going from one place to another (Handwriting to Workbench) fires no workspace event: the
         navigation's lit row follows from here */
      if (typeof this.plugin.navFollow === 'function') this.plugin.navFollow();
      /* opened from the navigation or a folder row: the focus goes into the list, on its first row */
      if (this.app && this.app.workspace && this.app.workspace.activeLeaf === this.leaf && this.rows && this.rows.length) this.mark(0, true);
    }
    async onOpen() {
      const el = this.contentEl;
      el.addClass('icor-fp');
      el.setAttribute('data-ink-plugin', 'icor-for-life-interface');
      this.registerDomEvent(el, 'keydown', (e) => this.onKey(e));
      const again = (f) => { const p = f && f.path; if (this.mode === 'handwriting' ? /\.(md|svg)$/i.test(String(p || '')) : (p && this.path && (p.startsWith(`${this.path}/`) || p === this.path))) this.soon(); };
      /* 1.11.0: a note that becomes (or stops being) a handwritten note, or is processed, shows at once */
      this.registerEvent(this.app.metadataCache.on('changed', (f, d, cache) => {
        if (this.mode !== 'handwriting' || !f || f.extension !== 'md') return;
        const t = cache && cache.frontmatter ? String(cache.frontmatter.type || '').toLowerCase() : '';
        if (t === 'handwriting' || (this.rows || []).some((r) => r.it.path === f.path)) this.soon();
      }));
      this.registerEvent(this.app.vault.on('create', again));
      this.registerEvent(this.app.vault.on('delete', again));
      this.registerEvent(this.app.vault.on('rename', (f, old) => { if (old === this.path) { this.path = f.path; if (this.root === old) this.root = f.path; } again(f); if (old && this.path && old.startsWith(`${this.path}/`)) this.soon(); }));
      this.render();
    }
    async onClose() { window.clearTimeout(this.timer); this.contentEl.empty(); }
    /* 1.14.0 (ICOR-83): Handwriting hears of every note and ink file that comes or goes anywhere; it draws again only
       when its list is another one (navHandwriting gives the same list back until a handwritten note or ink file moved) */
    soon() {
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        if (this.mode === 'handwriting' && this.hwDrawn && this.plugin.navHandwriting() === this.hwDrawn) return;
        this.render();
      }, 120);
    }
    go(path) {
      this.asking = false; this.askValue = '';
      void this.leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path, root: this.root } });
    }
    render() {
      const el = this.contentEl;
      if (!el) return;
      const had = el.contains(document.activeElement);
      el.empty();
      this.hwDrawn = null;
      if (this.mode === 'handwriting') { this.renderHandwriting(el, had); return; }
      const folder = this.path ? this.app.vault.getAbstractFileByPath(this.path) : null;
      const page = el.createDiv({ cls: 'icor-fp__page' });
      const head = page.createDiv({ cls: 'icor-fp__head' });
      /* the way back up to the place's own folder, when you went into one of its folders */
      if (this.root && this.path !== this.root && this.path.startsWith(`${this.root}/`)) {
        const crumbs = head.createDiv({ cls: 'icor-fp__crumbs', attr: { role: 'navigation', 'aria-label': 'Folders above' } });
        const parts = this.path.slice(this.root.length + 1).split('/');
        const steps = [this.root].concat(parts.slice(0, -1).map((_, i) => `${this.root}/${parts.slice(0, i + 1).join('/')}`));
        for (const at of steps) {
          const b = crumbs.createEl('button', { cls: 'icor-fp__crumb', text: placeName(at.split('/').pop()), attr: { type: 'button' } });
          b.addEventListener('click', () => this.go(at));
          crumbs.createSpan({ cls: 'icor-fp__sep', text: '/', attr: { 'aria-hidden': 'true' } });
        }
      }
      const line = head.createDiv({ cls: 'icor-fp__line' });
      const title = line.createDiv({ cls: 'icor-fp__title', text: this.getDisplayText(), attr: { role: 'heading', 'aria-level': '1' } });
      void title;
      const acts = line.createDiv({ cls: 'icor-fp__acts' });
      if (folder && this.plugin.canRevealInFiles()) {
        const b = acts.createEl('button', { cls: 'ik-btn ik-btn--sm ik-btn--ghost', text: 'Show in Files', attr: { type: 'button' } });
        b.addEventListener('click', () => this.plugin.revealInFiles(this.path));
      }
      if (!folder || !Array.isArray(folder.children)) {
        IcorKit.empty(page, { title: 'This folder is not here any more', text: 'It was moved or deleted. Pick a place in the navigation.' });
        return;
      }
      const items = folderPlaceItems(folder.children);
      /* 1.11.0 (the quick look, 6 Dec, point 7: "couldn't review Workbench as it was empty"): the Workbench's own top
         says what it is and makes a work folder (its name asked for in place, no dialog); with no work folder yet that
         is the page's invitation, above what else is there (Done, the README) */
      const bench = this.plugin.navFolders().workbench;
      const isBench = !!bench && this.path === bench;
      const work = isBench ? navWorkFolders(folder.children).length : 0;
      head.createDiv({ cls: 'icor-fp__meta', text: isBench ? (work === 1 ? '1 work folder' : `${work} work folders`) : (items.length === 1 ? '1 item' : `${items.length} items`) });
      if (isBench && work) {
        const b = acts.createEl('button', { cls: 'ik-btn ik-btn--sm', text: 'New work folder', attr: { type: 'button' } });
        b.addEventListener('click', () => this.askWorkName(page, listAnchor));
      }
      const listAnchor = page.createDiv({ cls: 'icor-fp__ask-slot' });
      if (isBench && !work) {
        const inv = IcorKit.empty(page, { title: 'No work in progress', text: 'One dated folder per piece of work, its brief first: drafts, research and files your AI makes live here until they are done.', action: { label: 'New work folder', run: () => this.askWorkName(page, listAnchor) } });
        inv.addClass('icor-fp__invite');
        page.insertBefore(inv, listAnchor);
      }
      if (this.asking && isBench) this.askWorkName(page, listAnchor, true);
      if (!items.length) {
        if (!isBench) IcorKit.empty(page, { title: 'Nothing here yet', text: 'Files you put in this folder show here.' });
        return;
      }
      const listEl = page.createDiv({ cls: 'icor-fp__list', attr: { role: 'listbox', 'aria-label': this.getDisplayText() } });
      this.rows = [];
      for (const it of items) {
        const row = listEl.createDiv({ cls: `icor-fp__row is-${it.kind}`, attr: { role: 'option', tabindex: '-1', 'aria-selected': 'false', 'data-path': it.path } });
        setIcon(row.createSpan({ cls: 'icor-fp__icon', attr: { 'aria-hidden': 'true' } }), it.kind === 'folder' ? 'folder' : (FOLDER_PLACE_ICONS[String(it.ext).toLowerCase()] || 'file'));
        const main = row.createSpan({ cls: 'icor-fp__main' });
        main.createSpan({ cls: 'icor-fp__name', text: it.name });
        row.createSpan({ cls: 'icor-fp__sub', text: it.sub });
        /* no aria-label: Obsidian would show it as a tooltip repeating the row; the row's own words are read */
        if (it.kind === 'folder') main.createSpan({ cls: 'sr-only icor-fp__sr', text: ', folder' });
        row.addEventListener('click', (e) => { this.focusPath = it.path; this.openItem(it, !!(e.metaKey || e.ctrlKey)); });
        row.addEventListener('auxclick', (e) => { if (e.button === 1) { e.preventDefault(); this.openItem(it, true); } });
        this.rows.push({ it, el: row });
      }
      const keys = page.createDiv({ cls: 'icor-fp__keys', attr: { 'aria-hidden': 'true' } });
      const up = this.path !== this.root;
      for (const [caps, word] of [[['↑', '↓'], 'move'], [['↵'], 'open'], [[this.plugin.isMac() ? '⌘↵' : 'Ctrl ↵'], 'new tab']].concat(up ? [[['⌫'], 'up']] : [])) {
        const sp = keys.createSpan();
        for (const c of caps) sp.createSpan({ cls: 'ik-key', text: c });
        sp.appendText(word);
      }
      const at = this.rows.findIndex((r) => r.it.path === this.focusPath);
      this.mark(at < 0 ? 0 : at, had);
    }
    /* 1.11.0: the name of a new work folder, asked for in place: ↵ makes "<Workbench>/<YYYY-MM-DD> <name>/" with
       "brief - <name>.md" and opens the brief; esc or an empty name leaves it. */
    askWorkName(page, slot, again) {
      const old = page.querySelector('.icor-fp__ask');
      if (old && !again) { const i = old.querySelector('input'); if (i) i.focus(); return; }
      if (old) old.remove();
      this.asking = true;
      const form = slot.createDiv({ cls: 'icor-fp__ask', attr: { role: 'group', 'aria-label': 'New work folder' } });
      const date = navToday();
      form.createSpan({ cls: 'icor-fp__ask-date', text: date });
      const input = form.createEl('input', { cls: 'icor-fp__ask-input', attr: { type: 'text', placeholder: 'What are you working on?', 'aria-label': 'Name of the work folder', spellcheck: 'false' } });
      if (this.askValue) input.value = this.askValue;
      IcorKit.keyHints(form, { hints: [['↵', 'create'], ['esc', 'cancel']], cls: 'icor-fp__ask-keys' }).setAttribute('aria-hidden', 'true');
      const err = form.createDiv({ cls: 'icor-fp__ask-error', attr: { role: 'alert' } });
      const close = () => { this.asking = false; this.askValue = ''; form.remove(); };
      input.addEventListener('input', () => { this.askValue = input.value; err.setText(''); });
      input.addEventListener('keydown', (e) => {
        e.stopPropagation();
        if (e.key === 'Escape') { e.preventDefault(); close(); const r = this.rows && this.rows[0]; if (r) r.el.focus(); }
        else if (e.key === 'Enter' && !e.isComposing) {
          e.preventDefault();
          void this.plugin.makeWorkFolder(input.value, navToday()).then((res) => {
            if (res && res.error) { err.setText(res.error); return; }
            if (res) close();
          });
        }
      });
      input.focus();
    }
    /* 1.11.0 (the quick look, 6 Dec, point 8): every handwritten note by its type, wherever it waits (the Inbox too),
       newest first, the ones still to process saying so; then the ink files with no note yet. Live: a new one shows
       without a reload. */
    renderHandwriting(el, had) {
      const page = el.createDiv({ cls: 'icor-fp__page' });
      const head = page.createDiv({ cls: 'icor-fp__head' });
      const line = head.createDiv({ cls: 'icor-fp__line' });
      line.createDiv({ cls: 'icor-fp__title', text: 'Handwriting', attr: { role: 'heading', 'aria-level': '1' } });
      const acts = line.createDiv({ cls: 'icor-fp__acts' });
      const canNew = this.plugin.canNewHandwriting();
      const hw = this.hwDrawn = this.plugin.navHandwriting();
      const items = hw.items;
      const todo = items.filter((x) => x.toProcess).length;
      if (canNew && items.length) {
        const b = acts.createEl('button', { cls: 'ik-btn ik-btn--sm', text: 'New handwritten note', attr: { type: 'button' } });
        b.addEventListener('click', () => this.plugin.newHandwriting());
      }
      const n = items.length;
      head.createDiv({ cls: 'icor-fp__meta', text: `${n === 1 ? '1 handwritten note' : `${n} handwritten notes`}${todo ? ` · ${todo} to process` : ''}` });
      this.rows = [];
      if (!n) {
        IcorKit.empty(page, { title: 'No handwritten notes yet', text: 'Write by hand with ICOR Handwriting. Every handwritten note shows here, wherever it waits, the Inbox too.', action: canNew ? { label: 'New handwritten note', run: () => this.plugin.newHandwriting() } : undefined });
        return;
      }
      const listEl = page.createDiv({ cls: 'icor-fp__list', attr: { role: 'listbox', 'aria-label': 'Handwriting' } });
      for (const it of items) {
        const row = listEl.createDiv({ cls: `icor-fp__row is-file${it.toProcess ? ' is-to-process' : ''}`, attr: { role: 'option', tabindex: '-1', 'aria-selected': 'false', 'data-path': it.path } });
        setIcon(row.createSpan({ cls: 'icor-fp__icon', attr: { 'aria-hidden': 'true' } }), it.kind === 'ink' ? 'image' : 'pen-line');
        const main = row.createSpan({ cls: 'icor-fp__main' });
        main.createSpan({ cls: 'icor-fp__name', text: it.name });
        if (it.toProcess) main.createSpan({ cls: 'icor-fp__tag', text: it.kind === 'ink' ? 'No note yet' : 'To process' });
        const where = placeName(String(it.folder || '').split('/')[0] || '');
        const day = it.time ? navDayMeta(new Date(it.time)) : '';
        row.createSpan({ cls: 'icor-fp__sub', text: [it.kind === 'ink' ? 'Ink file' : where, day].filter(Boolean).join(' · ') });
        row.addEventListener('click', (e) => { this.focusPath = it.path; this.openItem({ kind: 'file', path: it.path }, !!(e.metaKey || e.ctrlKey)); });
        row.addEventListener('auxclick', (e) => { if (e.button === 1) { e.preventDefault(); this.openItem({ kind: 'file', path: it.path }, true); } });
        this.rows.push({ it, el: row });
      }
      const keys = page.createDiv({ cls: 'icor-fp__keys', attr: { 'aria-hidden': 'true' } });
      for (const [caps, word] of [[['↑', '↓'], 'move'], [['↵'], 'open'], [[this.plugin.isMac() ? '⌘↵' : 'Ctrl ↵'], 'new tab']]) {
        const sp = keys.createSpan();
        for (const c of caps) sp.createSpan({ cls: 'ik-key', text: c });
        sp.appendText(word);
      }
      const at = this.rows.findIndex((r) => r.it.path === this.focusPath);
      this.mark(at < 0 ? 0 : at, had);
    }
    mark(i, focus) {
      if (!this.rows || !this.rows.length) return;
      const k = Math.max(0, Math.min(this.rows.length - 1, i));
      this.rows.forEach((r, j) => { r.el.tabIndex = j === k ? 0 : -1; r.el.setAttribute('aria-selected', String(j === k)); });
      this.focusPath = this.rows[k].it.path;
      if (focus) this.rows[k].el.focus();
    }
    /* (not `open`: that is Obsidian's own View.open, which puts the view in its tab) */
    openItem(it, newTab) {
      if (it.kind === 'folder') { if (newTab) void this.app.workspace.getLeaf('tab').setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path: it.path, root: this.root } }); else this.go(it.path); return; }
      const f = this.app.vault.getAbstractFileByPath(it.path);
      if (f) void this.app.workspace.getLeaf(newTab ? 'tab' : false).openFile(f, { active: true });
    }
    onKey(e) {
      if (!this.rows || !this.rows.length) return;
      const cur = this.rows.findIndex((r) => r.el === document.activeElement || r.el === e.target);
      const i = cur < 0 ? 0 : cur;
      if (e.key === 'ArrowDown') { e.preventDefault(); this.mark(i + 1, true); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); this.mark(i - 1, true); }
      else if (e.key === 'Home') { e.preventDefault(); this.mark(0, true); }
      else if (e.key === 'End') { e.preventDefault(); this.mark(this.rows.length - 1, true); }
      else if (e.key === 'Enter' && cur >= 0) { e.preventDefault(); this.openItem(this.rows[cur].it, !!(e.metaKey || e.ctrlKey)); }
      else if ((e.key === 'Backspace' || (e.key === 'ArrowUp' && e.altKey)) && this.path !== this.root && this.path.includes('/')) { e.preventDefault(); this.go(this.path.slice(0, this.path.lastIndexOf('/'))); }
    }
  };
}


/* The plugin's side of the places (1.10.0, 1.11.0): a folder with no Base as a place in the main area, Handwriting as a
   place, a folder's icon, revealing a file in the tree. Mixed into IcorInterfacePlugin.prototype by main.js. */
const PLACE_METHODS = {
  /* 1.10.0: a navigation row for a folder with no Base: the folder as a place in the main area (FOLDER_PLACE_VIEW). An
     open tab of the same folder is used again; ⌘-click opens a new tab. */
  folderPlaceRow(key, label, icon, folder, active, extra) {
    return Object.assign({ key, label, icon, active: active === key, newTab: true, go: (e, row, newTab) => { void this.openFolderPlace(folder, newTab); } }, extra || {});
  },
  async openFolderPlace(folder, newTab) {
    const ws = this.app.workspace;
    if (!folder || !this.app.vault.getAbstractFileByPath(folder)) return false;
    let leaf = null;
    if (!newTab && typeof ws.iterateRootLeaves === 'function') ws.iterateRootLeaves((l) => { const v = l.view; if (!leaf && v && typeof v.getViewType === 'function' && v.getViewType() === FOLDER_PLACE_VIEW && v.root === folder) leaf = l; });
    if (leaf) { this.activateLeaf(leaf); if (leaf.view.path !== folder) await leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path: folder, root: folder } }); return true; }
    leaf = ws.getLeaf(newTab ? 'tab' : false);
    await leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path: folder, root: folder } });
    if (typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(leaf, { focus: true });
    return true;
  },
  /* 1.11.0: Handwriting as a place: the tab that shows it already, else one in the main area. */
  async openHandwritingPlace(newTab) {
    const ws = this.app.workspace;
    let leaf = null;
    if (!newTab && typeof ws.iterateRootLeaves === 'function') ws.iterateRootLeaves((l) => { const v = l.view; if (!leaf && v && typeof v.getViewType === 'function' && v.getViewType() === FOLDER_PLACE_VIEW && v.mode === 'handwriting') leaf = l; });
    if (leaf) { this.activateLeaf(leaf); return true; }
    leaf = ws.getLeaf(newTab ? 'tab' : false);
    await leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { mode: 'handwriting', path: '', root: '' } });
    if (typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(leaf, { focus: true });
    return true;
  },
  canNewHandwriting() {
    return this.pluginOn('icor-for-life-ink') && !!(this.app.commands && typeof this.app.commands.findCommand === 'function' && this.app.commands.findCommand('icor-for-life-ink:new-note'));
  },
  newHandwriting() { this.runCommand('icor-for-life-ink:new-note'); },
  folderPlaceIcon(folder) {
    const f = this.navFolders();
    if (folder && folder === f.workbench) return 'hammer';
    if (folder && folder === f.scans) return 'scan-line';
    if (folder && folder === f.docFiles) return 'paperclip';
    return 'folder-open';
  },
  canRevealInFiles() {
    const ip = this.app.internalPlugins;
    const fe = ip && typeof ip.getPluginById === 'function' ? ip.getPluginById('file-explorer') : null;
    return !!(fe && fe.enabled);
  },
  revealInFiles(path) {
    const f = path && this.app.vault.getAbstractFileByPath(path);
    const ip = this.app.internalPlugins;
    const fe = ip && typeof ip.getPluginById === 'function' ? ip.getPluginById('file-explorer') : null;
    if (!f || !fe || !fe.enabled || !fe.instance || typeof fe.instance.revealInFolder !== 'function') return false;
    fe.instance.revealInFolder(f);
    return true;
  },
};

export {
  NAV_PLACE_VIEWS, navTypeIs, navViewTypes, navPlaceOfType, navBotKey, navPlaceOfPath, FOLDER_PLACE_VIEW, placeName,
  folderPlaceItems, folderPlaceViewClass,
  PLACE_METHODS
};
