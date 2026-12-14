/* ICOR Interface: The plugin: IcorInterfacePlugin, and the update guard's list of breaking changes.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { Plugin, setIcon, setTooltip, Notice, TFolder, Platform, Menu, FileView } from './obsidian.js';
import { SWITCHES, LEGACY_KEYS, PALETTE, SAGE } from './switches.js';
import { buildStageMap, stageLook, lookWords, FOLDER_LOOK_TITLE } from './stages.js';
import {
  DEFAULT_SETTINGS, FROM_OBJECTS, PROPERTY_PLACES, LOOK_CLASSES, HIDE_SYSTEM_CLASS, PROPS_BOTTOM_CLASS,
  PROPS_FOLD_CLASS, OUTLINE_DEPTH_PREFIX
} from './defaults.js';
import {
  EXPLORER_BUTTONS_CLASS, REVEAL_COMMAND, EXPLORER_ROW, REVEAL_ICON, REVEAL_LABEL, COLLAPSE_ICON, EXPAND_ICON,
  COLLAPSE_LABEL, EXPAND_LABEL
} from './explorer.js';
import {
  RIBBON_HOME_PLUGIN, FOCUS_TODAY_COMMAND, START_HERE, OLD_DEFAULT_PINS, RIBBON_COMMANDS, CORE_PLUGINS, RIBBON_TONES,
  pluginOfKey, migratePins, samePins, pinsAlike, sameMap, resolvePins, ribbonPlan, obsidianIconsPlan, homeLabel
} from './ribbon.js';
import {
  STATUS_COLLAPSED_CLASS, STATUS_HOVER_CLASS, STATUS_ITEM_CLASS, STATUS_FAB_CLASS, STATUS_ZONE_CLASS, STATUS_FAB_ICON,
  STATUS_ITEM_ICON, STATUS_FAB_LABEL, STATUS_ITEM_LABEL
} from './status-bar.js';
import {
  ICOR_MARKERS, INKLINE_THEME, STYLE_SETTINGS_ID, MANAGED, KIND, STAGE_ATTR, PROPS, BRANCH, BRANCH_PROPS, branchOf,
  iconUrl
} from './theme-bridge.js';
import { keepTabInView } from './active-tab.js';
import { VIEW_HTML, HTML_EXTENSIONS, HTML_COPY, fileUrlOf, electronShell, htmlViewClass } from './web-pages.js';
import {
  NAV_DENSE_CLASS, QUICK_BAR_CLASS, MENU_KEYS_CLASS, NAV_HEAD_CLASS, drawMyIcorMark, GROUP_GAP_ATTR, STAGE_HEAD_ATTR,
  STAGE_TRAIL_ATTR, QUICK_HEADS, groupGaps, indentStale, folderWord, groupHeads, recentLeads, menuKeyFor
} from './inklinerl.js';
import { isFolder } from './folders.js';
import { FolderLookModal } from './folder-look.js';
import { startGuide } from './workflow.js';
import { IcorInterfaceSettingTab } from './settings.js';

/** Breaking changes, oldest first (ICOR kit 1.12.0, the update guard): each says what changes in plain words, names the
 *  files its migration touches (only those are backed up) and migrates only after the person's Continue. Empty: no
 *  release has broken anything yet. */
const BREAKING_CHANGES = [];

class IcorInterfacePlugin extends Plugin {
  async onload() {
    // 1.13.0: the update guard (ICOR kit 1.12.0), first: a breaking update tells what changes, backs up and waits for
    // an OK before it touches a note. While this.guard.waiting, keep the old behaviour.
    this.guard = IcorKit.updateGuard(this, { changes: BREAKING_CHANGES, views: [VIEW_HTML] });
    await this.guard.check();
    const saved = await this.loadData();
    this.settings = Object.assign({}, DEFAULT_SETTINGS, this.migrate(saved || {}));
    this.settings.folders = Array.isArray(this.settings.folders) ? this.settings.folders : [];
    /* The pins as keys (1.5.0): a title pinned before is read once into its key, "AI chat" into ICOR Agents'. */
    this.settings.ribbonPinned = migratePins(this.settings.ribbonPinned);
    if (!this.settings.ribbonPinIcons || typeof this.settings.ribbonPinIcons !== 'object' || Array.isArray(this.settings.ribbonPinIcons)) this.settings.ribbonPinIcons = {};
    for (const k of ['ribbonHiddenByIcor', 'ribbonObsidianSeen']) this.settings[k] = Array.isArray(this.settings[k]) ? this.settings[k].slice() : [];
    if (this.settings.ribbonObsidianIcons !== 'hide') this.settings.ribbonObsidianIcons = 'more';
    if (saved && Array.isArray(saved.ribbonPinned) && !samePins(saved.ribbonPinned, this.settings.ribbonPinned)) await this.saveData(this.settings);
    if (saved === null || saved === undefined) this.applyFirstRunDefaults();
    /* A ribbon an earlier first run hid (when the launchers sat in the file tree) comes back once: the launchers live
       there now. Whatever the member sets after that stays. */
    else if (!saved.ribbonBack) {
      this.settings.showRibbon = true;
      this.settings.ribbonBack = true;
      await this.saveData(this.settings);
    }
    if (!saved || FROM_OBJECTS.some((k) => !(k in saved))) await this.importFromObjects(saved || {});
    this.rememberNativeProperties(saved);
    if (this.nativeProperties() === 'hidden' && this.settings.properties !== 'sidebar') this.settings.properties = 'sidebar';
    /* The stage map, once; again only when the schema changes (the kit reads
       it again the moment its file changes, for as long as this plugin is on). */
    this.kit = IcorKit.kitFor(this.app, this);
    await this.loadStages();
    this.stopSchema = this.kit.onChange((schema) => { this.setStages(schema); this.applyFolders(); });

    this.addSettingTab(new IcorInterfaceSettingTab(this.app, this));

    /* 1.8.0: the App navigation (ICOR-67) and the chapter rail on notes (ICOR-65). */
    this.startAppNav(saved);
    this.startChapters();
    /* 1.12.0: Write, a note in full screen with nothing but the text */
    this.startWrite();
    /* 2.1.0: formatting marks stay hidden in Live Preview, even under the cursor */
    this.startMarks();

    /* Web pages in a tab (1.6.0), while the setting is on. */
    this.registerHtmlView();
    startGuide(this);

    /* Only offered while the status bar is collapsible: a hotkey that does
       nothing is worse than a command that is not there. */
    this.addCommand({
      id: 'toggle-status-bar',
      name: 'Toggle status bar',
      checkCallback: (checking) => {
        if (!this.statusBarFeatureActive()) return false;
        if (!checking) this.toggleStatusBar();
        return true;
      },
    });

    /* Same shape as the status-bar command and for the same reason: with the
       core File explorer turned off there is no leaf to flip, so the command
       withdraws rather than offering a hotkey that does nothing. */
    this.addCommand({
      id: 'toggle-auto-reveal',
      name: 'Toggle auto-reveal current file in the file explorer',
      checkCallback: (checking) => {
        if (this.autoRevealState() === null) return false;
        if (!checking) this.toggleAutoReveal();
        return true;
      },
    });

    /* The file explorer's two buttons, in the ribbon. The ribbon item keeps the name it was added with (that is what
       the Ribbon menu lists); only its icon and tooltip follow the tree, the way the host's own button does. */
    this.collapseRibbonEl = this.addRibbonIcon(COLLAPSE_ICON, COLLAPSE_LABEL, () => { void this.toggleCollapseAll({ fromRibbon: true }); });
    this.addRibbonIcon(REVEAL_ICON, REVEAL_LABEL, () => this.revealActiveFile());
    /* The ribbon in sections, once every plugin has added its icons, and again whenever one is added or removed. */
    if (this.app.workspace && typeof this.app.workspace.onLayoutReady === 'function') this.app.workspace.onLayoutReady(() => this.startRibbonSections());
    /* Reveal has its command already: Obsidian's own, "Reveal current file in navigation". Collapse has none in the
       host, so it gets one here; it withdraws when there is no tree to fold. */
    this.addCommand({
      id: 'collapse-all-folders',
      name: 'Collapse or expand all folders in the file tree',
      checkCallback: (checking) => {
        if (!this.fileExplorerLeaf()) return false;
        if (!checking) void this.toggleCollapseAll();
        return true;
      },
    });

    this.addCommand({
      id: 'toggle-look', name: 'Switch the look between flat and gradient',
      callback: async () => { this.settings.look = this.settings.look === 'flat' ? 'gradient' : 'flat'; await this.saveSettings(); },
    });
    this.addCommand({
      id: 'show-file-properties', name: "Show the note's properties in the right sidebar",
      callback: () => { void this.showPropertiesPanel(true); },
    });
    this.addCommand({
      id: 'toggle-system', name: 'Show or hide _System in the file tree',
      callback: async () => { this.settings.showSystem = !this.settings.showSystem; await this.saveSettings(); },
    });

    /* A folder's colour, icon and label without a trip to the settings: the
       file tree's right-click menu, and a command for the folder of the open note. */
    this.registerEvent(this.app.workspace.on('file-menu', (menu, file) => this.addFolderMenuItem(menu, file)));
    /* 1.7.0: the keys on that menu, and Obsidian's palette and switcher grouped (see INKLINERL, above the class). */
    this.registerEvent(this.app.workspace.on('file-menu', () => this.addMenuKeys()));
    this.registerEvent(this.app.workspace.on('files-menu', () => this.addMenuKeys()));
    this.app.workspace.onLayoutReady(() => this.startQuickBar());
    // 1.8.1: the App navigation's tab asleep after a reload or an update says its name, not "icor-app-nav"
    this.app.workspace.onLayoutReady(() => IcorKit.nameSleepingTabs(this.app, { [IcorKit.NAV_VIEW_TYPE]: { title: 'App navigation', icon: 'compass' } }));
    this.addCommand({
      id: 'folder-look',
      name: 'Colour, icon and label of this folder',
      checkCallback: (checking) => {
        const folder = this.activeFolder();
        if (!folder) return false;
        if (!checking) this.openFolderLook(folder.path);
        return true;
      },
    });

    /* Properties folded on top: each note opens with them folded, once (unfolding it stays unfolded while it is
       open), and the whole bar folds and unfolds, not only its little arrow. */
    this.registerEvent(this.app.workspace.on('file-open', () => window.setTimeout(() => this.foldProperties(), 0)));
    this.registerEvent(this.app.workspace.on('layout-change', () => this.foldProperties()));
    this.registerEvent(this.app.metadataCache.on('changed', () => this.countProperties()));
    /* A mouse click on the properties bar leaves Obsidian's toggle holding the focus, and the theme draws the focus
       ring for it as if the keyboard had moved there: let go of it after a click (a key press keeps its ring). */
    this.registerDomEvent(document, 'click', (e) => {
      const t = e.target;
      if (!t || typeof t.closest !== 'function' || !e.detail || !t.closest('.metadata-container')) return;
      window.setTimeout(() => {
        const a = document.activeElement;
        if (a && typeof a.closest === 'function' && a.closest('.metadata-properties-heading') && typeof a.blur === 'function') a.blur();
      }, 0);
    });
    this.registerDomEvent(document, 'click', (e) => {
      const t = e.target;
      if (!t || typeof t.closest !== 'function' || !document.body.classList.contains(PROPS_FOLD_CLASS)) return;
      const box = t.closest('.metadata-container');
      if (!box || !box.classList.contains('is-collapsed') || t.closest('.metadata-properties-heading')) return;
      const head = box.querySelector('.metadata-properties-heading');
      if (head) head.click();
    });

    this.app.workspace.onLayoutReady(() => {
      this.applyChrome();
      this.syncCollapseRibbon();
      this.foldProperties();
      this.applyFolders();
      this.observeExplorer();
    });
    this.registerEvent(this.app.workspace.on('layout-change', () => {
      this.applyChrome();
      this.syncCollapseRibbon();
      this.applyFolders();
      this.observeExplorer();
    }));
    /* 1.7.1 (ICOR-62): this plugin's stylesheet, a theme or a snippet arrives after the tree was measured: measure the
       rows again if their indent is not the one the stylesheet gives now. */
    this.registerEvent(this.app.workspace.on('css-change', () => { this.navIndentKey = ''; this.checkNavIndent(this.explorerEl()); }));

    /* The active tab in view (1.5.1): when a leaf becomes active, when the layout changes, and once on load. */
    this.registerEvent(this.app.workspace.on('active-leaf-change', (leaf) => this.activeTabInView(leaf)));
    this.registerEvent(this.app.workspace.on('layout-change', () => this.activeTabInView()));
    this.app.workspace.onLayoutReady(() => this.activeTabInView());
    /* 1.10.0 (flow qualification X2): a narrow window folds the sidebars so the note keeps its room */
    this.app.workspace.onLayoutReady(() => this.startNarrowFit());

    /* Diagrams. Registered once; the switch is checked at wire time, because
       a post processor cannot be unregistered. Reading view: Obsidian's own
       processor swaps the code block for <div class="mermaid"><svg> after a
       promise, so the section is polled briefly for the svg. Live preview:
       the cm-embed-block widget renders mermaid through its own path and
       never runs plugin post processors, so a pointerover delegation catches
       those blocks on first hover. */
    this.registerMarkdownPostProcessor((el) => {
      if (!this.settings.diagramsEnabled) return;
      if (!el.querySelector('code.language-mermaid, .mermaid')) return;
      this.waitAndWireDiagram(el, 0);
    });
    this.registerDomEvent(document, 'pointerover', (e) => {
      if (!this.settings.diagramsEnabled) return;
      const t = e.target && typeof e.target.closest === 'function' ? e.target.closest('.mermaid') : null;
      if (t) this.wireDiagram(t);
    });
  }

  /* --------------------------------------------------------------- INKLINERL (1.7.0) -- */

  /* The vault's own hotkey for a command, read only (Obsidian lists hotkeys nowhere in its API): the member's own when
     they set one (an empty list: they took it away), else Obsidian's default. Null when there is none, or no way to ask. */
  hotkeyOf(id) {
    const hm = this.app.hotkeyManager;
    if (!hm || !id) return null;
    try {
      const own = typeof hm.getHotkeys === 'function' ? hm.getHotkeys(id) : undefined;
      const list = Array.isArray(own) ? own : (typeof hm.getDefaultHotkeys === 'function' ? hm.getDefaultHotkeys(id) : null);
      return Array.isArray(list) && list.length ? list[0] : null;
    } catch (e) { return null; }
  }

  isMac() {
    return !!(Platform && (Platform.isMacOS || Platform.isIosApp));
  }

  /* Keys quietly on Obsidian's file menu, once it is drawn (the event comes before the menu shows): each item that has
     a key in this vault gets it, right-aligned and bare. Nothing is added, moved or taken away. */
  addMenuKeys() {
    if (!this.settings.menuKeys) return;
    const docs = new Set([document]);
    if (typeof activeDocument !== 'undefined' && activeDocument) docs.add(activeDocument);
    window.setTimeout(() => {
      for (const doc of docs) {
        const menus = doc.querySelectorAll('.menu:not([data-icor-keys])');
        const menu = menus[menus.length - 1];
        if (menu) this.keyMenu(menu);
      }
    }, 0);
  }

  keyMenu(menu) {
    menu.setAttribute('data-icor-keys', '');
    const mac = this.isMac();
    for (const item of menu.querySelectorAll('.menu-item')) {
      const title = item.querySelector('.menu-item-title');
      if (!title || item.querySelector('.icor-menu-key')) continue;
      const caps = menuKeyFor(title.textContent, (id) => this.hotkeyOf(id), mac);
      if (!caps) continue;
      const end = item.ownerDocument.createElement('div');
      end.className = 'icor-menu-key';
      end.setAttribute('aria-hidden', 'true');
      for (const c of caps) {
        const k = item.ownerDocument.createElement('kbd');
        k.className = 'ik-key ik-key--bare';
        k.textContent = c;
        end.appendChild(k);
      }
      title.after(end);
      item.setAttribute('aria-keyshortcuts', caps.join('+'));
    }
  }

  /* -- the command palette and the quick switcher, Obsidian's own, grouped --
     A modal that opens is looked at once: Obsidian's command palette or quick switcher gets a class, and its list is
     dressed each time Obsidian draws it (every key typed). The rows stay Obsidian's, in Obsidian's order, so ↑ ↓, ↵,
     ⌘↵ and the mouse do exactly what they did. */
  startQuickBar() {
    if (this.quickObserver || typeof MutationObserver === 'undefined' || !document.body) return;
    const watch = (doc) => {
      const mo = new MutationObserver((records) => {
        if (!this.settings.quickBar) return;
        for (const r of records) for (const n of r.addedNodes) {
          if (n && n.nodeType === 1 && n.classList && n.classList.contains('modal-container')) this.dressPrompt(n);
        }
      });
      mo.observe(doc.body, { childList: true });
      return mo;
    };
    try { this.quickObserver = watch(document); } catch (e) { this.quickObserver = null; return; }
    const stop = () => { if (this.quickObserver) this.quickObserver.disconnect(); this.quickObserver = null; };
    if (typeof this.register === 'function') this.register(stop);
    else this.stopQuickBar = stop;
  }

  /* Which of Obsidian's prompts this is: 'palette', 'switcher' or null. By the core plugin's own modal when it says
     (read only), else by the rows Obsidian draws. */
  promptKind(prompt) {
    const ip = this.app.internalPlugins;
    const inst = (id) => { const p = ip && ip.plugins && ip.plugins[id]; return p && p.enabled !== false ? p.instance : null; };
    const cp = inst('command-palette');
    if (cp && cp.modal && cp.modal.modalEl === prompt) return 'palette';
    const sw = inst('switcher');
    if (sw && sw.activeModal && sw.activeModal.modalEl === prompt) return 'switcher';
    const input = prompt.querySelector('.prompt-input');
    const ph = input ? String(input.getAttribute('placeholder') || '') : '';
    if (/command/i.test(ph)) return 'palette';
    if (/note/i.test(ph) && /find|create/i.test(ph)) return 'switcher';
    return null;
  }

  dressPrompt(container) {
    const prompt = container.querySelector('.prompt');
    const results = prompt && prompt.querySelector('.prompt-results');
    if (!results) return;
    const kind = this.promptKind(prompt);
    if (!kind) return;
    prompt.classList.add('icor-k', `icor-k--${kind}`);
    /* The palette has no foot of its own: the keys it already answers to, in the switcher's quiet style. */
    if (kind === 'palette' && !prompt.querySelector('.prompt-instructions')) {
      const doc = prompt.ownerDocument;
      const foot = doc.createElement('div');
      foot.className = 'prompt-instructions icor-k-foot';
      const mac = this.isMac();
      for (const [keys, label] of [['↑ ↓', 'to choose'], ['↵', 'to run'], [mac ? 'esc' : 'Esc', 'to close']]) {
        const ins = doc.createElement('div');
        ins.className = 'prompt-instruction';
        const k = doc.createElement('span');
        k.className = 'prompt-instruction-command';
        k.textContent = keys;
        const t = doc.createElement('span');
        t.textContent = label;
        ins.append(k, t);
        foot.appendChild(ins);
      }
      results.after(foot);
    }
    const ctx = kind === 'palette' ? this.paletteContext() : null;
    const dress = () => {
      mo.disconnect();
      try {
        if (kind === 'palette') this.dressPalette(results, ctx);
        else this.dressSwitcher(results);
      } catch (e) { console.warn('ICOR Interface: could not dress the list', e); }
      mo.observe(results, { childList: true });
    };
    const mo = new MutationObserver(() => { if (this.settings.quickBar) dress(); });
    dress();
    /* Gone with the modal: the container leaves the page. */
    const gone = new MutationObserver(() => { if (!container.isConnected) { mo.disconnect(); gone.disconnect(); } });
    gone.observe(container.ownerDocument.body, { childList: true });
  }

  /* The commands by the name the palette shows ("ICOR Ink: New handwritten note"), with their icon, and the ones used
     last (the palette's own list, read only). */
  paletteContext() {
    const byName = new Map();
    const cmds = this.app.commands;
    const list = cmds && typeof cmds.listCommands === 'function' ? cmds.listCommands() : [];
    for (const c of list) if (c && c.name) byName.set(c.name, c);
    const ip = this.app.internalPlugins;
    const cp = ip && ip.plugins && ip.plugins['command-palette'];
    const recent = cp && cp.instance && Array.isArray(cp.instance.recentCommands) ? cp.instance.recentCommands.slice() : [];
    return { byName, recent: new Set(recent) };
  }

  clearHeads(results) {
    for (const h of results.querySelectorAll(':scope > .icor-k-head')) h.remove();
  }

  addHeads(results, rows, groups) {
    this.clearHeads(results);
    for (const { at, key } of groupHeads(groups)) {
      const h = results.ownerDocument.createElement('div');
      h.className = 'icor-k-head';
      h.setAttribute('role', 'presentation');
      h.textContent = QUICK_HEADS[key] || key;
      rows[at].before(h);
    }
  }

  dressPalette(results, ctx) {
    const rows = Array.from(results.querySelectorAll(':scope > .suggestion-item'));
    const groups = rows.map((row) => {
      const title = row.querySelector('.suggestion-title');
      if (!title) return 'commands';
      const prefixEl = title.querySelector('.suggestion-prefix');
      const prefix = prefixEl ? prefixEl.textContent.trim() : '';
      const full = title.textContent.trim();
      const name = prefix && full.startsWith(prefix) ? full.slice(prefix.length).trim() : full;
      const known = row.getAttribute('data-icor-cmd');
      const cmd = known ? { id: known, icon: null } : ctx.byName.get(prefix ? `${prefix}: ${name}` : name);
      if (cmd && !known) row.setAttribute('data-icor-cmd', cmd.id);
      /* The suite's plugins by their own word ("Objects", not "ICOR Objects"); a prefix the query lit stays whole. */
      if (prefixEl && /^ICOR\s+\S/.test(prefix) && prefixEl.childElementCount === 0) prefixEl.textContent = prefix.replace(/^ICOR\s+/, '');
      if (!row.querySelector(':scope > .icor-k-ico')) {
        const ico = row.ownerDocument.createElement('span');
        ico.className = 'icor-k-ico';
        ico.setAttribute('aria-hidden', 'true');
        setIcon(ico, (cmd && cmd.icon) || 'command');
        if (!ico.firstChild) setIcon(ico, 'command');
        row.prepend(ico);
      }
      return cmd && ctx.recent.has(cmd.id) ? 'recent' : 'commands';
    });
    this.addHeads(results, rows, recentLeads(groups, 'commands'));
  }

  dressSwitcher(results) {
    const rows = Array.from(results.querySelectorAll(':scope > .suggestion-item'));
    const ws = this.app.workspace;
    const recent = new Set(ws && typeof ws.getLastOpenFiles === 'function' ? ws.getLastOpenFiles() : []);
    const active = ws && typeof ws.getActiveFile === 'function' ? ws.getActiveFile() : null;
    if (active) recent.add(active.path);
    const groups = rows.map((row) => {
      const title = row.querySelector('.suggestion-title');
      if (!title) return 'notes';
      if (row.querySelector('.suggestion-action')) {
        if (!row.querySelector(':scope > .icor-k-ico')) {
          const ico = row.ownerDocument.createElement('span');
          ico.className = 'icor-k-ico';
          ico.setAttribute('aria-hidden', 'true');
          setIcon(ico, 'plus');
          row.prepend(ico);
        }
        return 'create';
      }
      const note = row.querySelector('.suggestion-note');
      let path;
      if (row.getAttribute('data-icor-path')) path = row.getAttribute('data-icor-path');
      else if (note) path = note.textContent.trim();
      else path = title.textContent.trim();
      const file = this.fileOfSwitcherPath(path);
      if (file) row.setAttribute('data-icor-path', file.path);
      /* The folder leaves the title for a quiet word after it ("Projects"). */
      if (!row.querySelector('.icor-k-meta')) {
        let folder = '';
        if (note) { folder = file && file.parent ? file.parent.path : path.split('/').slice(0, -1).join('/'); }
        else folder = this.splitTitle(title);
        const word = folderWord(folder);
        if (note) note.classList.add('icor-k-note');
        if (word) {
          const meta = row.ownerDocument.createElement('span');
          meta.className = 'icor-k-meta';
          meta.textContent = word;
          title.after(meta);
        }
      }
      if (!row.querySelector(':scope > .ik-badge')) this.switcherBadge(row, file, path);
      return file && recent.has(file.path) ? 'recent' : 'notes';
    });
    this.addHeads(results, rows, recentLeads(groups, 'notes'));
  }

  /* Takes the folder part off the title (up to its last "/"), highlights and all, and returns it as text. */
  splitTitle(title) {
    const text = title.textContent;
    const cut = text.lastIndexOf('/');
    if (cut < 0) return '';
    const doc = title.ownerDocument;
    const walker = doc.createTreeWalker(title, 4 /* NodeFilter.SHOW_TEXT */);
    let seen = 0, node;
    while ((node = walker.nextNode())) {
      const len = node.nodeValue.length;
      if (seen + len > cut) {
        const range = doc.createRange();
        range.setStart(title, 0);
        range.setEnd(node, cut - seen + 1);
        const frag = range.extractContents();
        return frag.textContent.replace(/\/$/, '');
      }
      seen += len;
    }
    return '';
  }

  fileOfSwitcherPath(path) {
    const v = this.app.vault;
    if (!v || !path) return null;
    const clean = path.replace(/\s+\([^)]*\)$/, '');
    for (const p of [path + '.md', path, clean + '.md', clean]) {
      const f = v.getAbstractFileByPath(p);
      if (f && !Array.isArray(f.children)) return f;
    }
    return null;
  }

  /* The note's type glyph, in its type's colour (the kit's badge); a file with no type keeps a quiet glyph of its kind. */
  switcherBadge(row, file, path) {
    const cache = file && this.app.metadataCache ? this.app.metadataCache.getFileCache(file) : null;
    const fm = cache && cache.frontmatter;
    const type = fm && typeof fm.type === 'string' ? fm.type.trim() : '';
    const ext = file ? String(file.extension || '').toLowerCase() : (/\.([a-z0-9]+)$/i.exec(path || '') || [])[1] || 'md';
    const kindIcon = { canvas: 'layout-dashboard', pdf: 'file', html: 'globe', htm: 'globe', base: 'database', png: 'image', jpg: 'image', jpeg: 'image', gif: 'image', webp: 'image', svg: 'image', mp4: 'film', mov: 'film', mp3: 'music', m4a: 'music' }[ext];
    const schema = this.schema || IcorKit.defaultSchema();
    const known = type && schema.types && schema.types[type];
    const badge = IcorKit.typeBadge(row, { schema, type: known ? type : undefined, size: 24, label: false, icon: known ? undefined : (kindIcon || 'file-text'), cls: 'icor-k-badge' });
    row.prepend(badge);
  }

  /* The small header over the left navigation (in place of the banner): the myICOR mark and the vault's name, in the
     text colour (the mark spends no marker), on the rows' own grid: the mark in the icon column, the name in the label
     column, as tall as the note's header beside it (styles.css). Only in the dense navigation, while the banner switch
     is on. 1.7.2: the generic lucide infinity in a tile gave way to the myICOR mark, bare. */
  syncNavHead() {
    const explorer = this.explorerEl();
    const want = this.settings.navStyle !== 'rooms' && !!this.settings.showBanner && !this.styleSettingsActive() && this.isIcorVault();
    let had = explorer && typeof explorer.querySelector === 'function' ? explorer.querySelector(`:scope > .${NAV_HEAD_CLASS}`) : null;
    /* A head an earlier version built (the lucide infinity) is built again, with the mark. */
    if (had && typeof had.querySelector === 'function' && !had.querySelector('.icor-myicor-mark')) { had.remove(); had = null; }
    if (typeof document.querySelectorAll === 'function') for (const el of document.querySelectorAll(`.${NAV_HEAD_CLASS}`)) if (el !== had || !want) el.remove();
    if (!explorer || !want) return;
    const vault = typeof this.app.vault.getName === 'function' ? this.app.vault.getName() : 'ICOR for Life';
    if (had && had.isConnected) {
      const name = had.querySelector('.icor-nav-head__name');
      if (name && name.textContent !== vault) name.textContent = vault;
      return;
    }
    const doc = explorer.ownerDocument || document;
    if (!doc || typeof doc.createElement !== 'function' || typeof explorer.prepend !== 'function') return;
    const head = doc.createElement('div');
    head.className = NAV_HEAD_CLASS;
    const mark = doc.createElement('span');
    mark.className = 'icor-nav-head__mark';
    mark.setAttribute('aria-hidden', 'true');
    head.appendChild(mark);
    drawMyIcorMark(mark);
    const name = doc.createElement('span');
    name.className = 'icor-nav-head__name';
    name.textContent = vault;
    head.appendChild(name);
    head.setAttribute('aria-label', `${vault} · ICOR for Life`);
    explorer.prepend(head);
  }

  /* The gaps between the groups of top-level rows, and the folders that sit in the group above (see groupGaps). */
  applyStageHeads(explorer) {
    if (!explorer || typeof explorer.querySelectorAll !== 'function') return;
    const dense = this.settings.navStyle !== 'rooms' && !!this.settings.roomIcons;
    const tops = Array.from(explorer.querySelectorAll('.nav-files-container :is(.nav-folder-title, .nav-file-title)[data-path]'))
      .filter((r) => !String(r.getAttribute('data-path')).includes('/'));
    const plan = dense ? groupGaps(tops.map((r) => ({
      path: r.getAttribute('data-path'), stage: r.getAttribute(STAGE_ATTR), file: r.classList ? r.classList.contains('nav-file-title') : false,
    }))) : new Map();
    for (const r of tops) {
      const item = r.parentElement;
      const p = plan.get(r.getAttribute('data-path'));
      if (item) {
        item.removeAttribute(STAGE_HEAD_ATTR);
        if (p && p.gap) item.setAttribute(GROUP_GAP_ATTR, p.gap);
        else item.removeAttribute(GROUP_GAP_ATTR);
      }
      if (p && p.trail) r.setAttribute(STAGE_TRAIL_ATTR, '');
      else r.removeAttribute(STAGE_TRAIL_ATTR);
    }
  }

  /* More as a menu (1.7.0): ICOR's other tools, a rule, Obsidian's own, and "Show all in the ribbon" to unfold them in
     place as before. A click on an entry is the icon's own click. */
  openMoreMenu(ev) {
    const rib = this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return;
    const items = rib.items.filter((i) => i.buttonEl && i.buttonEl.getAttribute('data-icor-ribbon') === 'more')
      .sort((a, b) => Number(a.buttonEl.style.order || 0) - Number(b.buttonEl.style.order || 0));
    const menu = new Menu();
    let added = 0;
    for (const it of items) {
      if (added && it.buttonEl.classList.contains('icor-ribbon-obsidian-first')) menu.addSeparator();
      added++;
      menu.addItem((m) => m.setTitle(it.title).setIcon(it.icon).onClick((e) => {
        const toTab = !!(e && (e.metaKey || e.ctrlKey));
        if (RIBBON_COMMANDS[it.id] && !toTab && this.runCommand(RIBBON_COMMANDS[it.id])) return;
        if (typeof it.callback === 'function') it.callback(e || ev);
        else it.buttonEl.click();
      }));
    }
    menu.addSeparator();
    menu.addItem((m) => m.setTitle('Show all in the ribbon').setIcon('chevrons-down').onClick(async () => {
      this.settings.ribbonMoreOpen = true;
      await this.saveData(this.settings);
      this.arrangeRibbon();
    }));
    const r = this.ribbonMoreEl.getBoundingClientRect();
    menu.showAtPosition({ x: r.right + 4, y: r.top });
  }

  /* ---------------------------------------------------------- web pages --
     Registers the view and the two extensions once, while "Open HTML files in Obsidian" is on. Another plugin that
     opens .html already keeps them: two owners of one extension is an error in Obsidian, and theirs was first. */
  registerHtmlView() {
    if (!this.settings.openHtml || this.htmlRegistered) return false;
    if (typeof FileView !== 'function' || typeof this.registerView !== 'function' || typeof this.registerExtensions !== 'function') return false;
    const reg = this.app.viewRegistry;
    const owner = reg && typeof reg.getTypeByExtension === 'function' ? HTML_EXTENSIONS.map((e) => reg.getTypeByExtension(e)).find((t) => t && t !== VIEW_HTML) : null;
    if (owner) {
      console.info(`ICOR Interface: ${HTML_COPY.taken(owner)}`);
      return false;
    }
    const View = htmlViewClass(FileView);
    try {
      this.registerView(VIEW_HTML, (leaf) => new View(leaf, this));
      this.registerExtensions(HTML_EXTENSIONS, VIEW_HTML);
    } catch (e) {
      console.warn('ICOR Interface: could not register .html files', e);
      return false;
    }
    this.htmlRegistered = true;
    return true;
  }

  /* The absolute path of a vault file on the desktop, or null (a phone, or a vault not on a disk). */
  htmlFullPath(file) {
    const a = this.app.vault && this.app.vault.adapter;
    return file && a && typeof a.getFullPath === 'function' ? a.getFullPath(file.path) : null;
  }

  canOpenHtmlInBrowser() {
    return !!electronShell() || typeof this.app.openWithDefaultApp === 'function';
  }

  /* The system's default browser: Electron's openExternal with the file's address (a file:// link goes to the
     default browser, unlike window.open, which Obsidian may send to its own Web viewer); Obsidian's own "open in the
     default app" as the fallback. */
  async openHtmlInBrowser(file) {
    if (!file) return;
    const shell = electronShell();
    const full = this.htmlFullPath(file);
    try {
      if (shell && typeof shell.openExternal === 'function' && full) { await shell.openExternal(fileUrlOf(full)); return; }
      if (shell && typeof shell.openPath === 'function' && full) {
        const problem = await shell.openPath(full);
        if (!problem) return;
      }
      if (typeof this.app.openWithDefaultApp === 'function') { await this.app.openWithDefaultApp(file.path); return; }
    } catch (e) {
      console.warn('ICOR Interface: open in browser', e);
    }
    new Notice(HTML_COPY.openFailed);
  }

  canRevealHtml() {
    return !!(Platform && Platform.isDesktopApp) && typeof this.app.showInFolder === 'function';
  }

  revealHtml(file) {
    if (file && this.canRevealHtml()) this.app.showInFolder(file.path);
  }

  onunload() {
    this.cancelTabInView();
    if (this.stopQuickBar) { this.stopQuickBar(); this.stopQuickBar = null; }
    if (this.stopSchema) { this.stopSchema(); this.stopSchema = null; }
    if (this.observer) this.observer.disconnect();
    this.observer = null;
    window.clearTimeout(this.navIndentTimer);
    /* Everything this plugin wrote comes off on the way out: the body
       classes, and every row it claimed. Left behind, the theme would keep
       rendering a configuration nobody can edit any more. */
    for (const s of SWITCHES) document.body.classList.remove(s.cls);
    document.body.classList.remove(...Object.values(LOOK_CLASSES), HIDE_SYSTEM_CLASS, PROPS_BOTTOM_CLASS, PROPS_FOLD_CLASS, EXPLORER_BUTTONS_CLASS,
      NAV_DENSE_CLASS, QUICK_BAR_CLASS, MENU_KEYS_CLASS);
    for (const el of document.querySelectorAll(`.${NAV_HEAD_CLASS}, .icor-k-head, .icor-menu-key`)) el.remove();
    for (const el of document.querySelectorAll(`[${STAGE_HEAD_ATTR}]`)) el.removeAttribute(STAGE_HEAD_ATTR);
    for (const el of document.querySelectorAll(`[${GROUP_GAP_ATTR}]`)) el.removeAttribute(GROUP_GAP_ATTR);
    for (const el of document.querySelectorAll(`[${STAGE_TRAIL_ATTR}]`)) el.removeAttribute(STAGE_TRAIL_ATTR);
    /* Obsidian's own indent back on every row (1.7.1). */
    this.remeasureExplorer();
    this.applyOutline(0);
    this.teardownStatusBar();
    for (const row of document.querySelectorAll(`[${MANAGED}]`)) this.releaseRow(row);
    this.removeDiagramButtons();
    this.restoreNativeProperties();
    this.stopAppNav();
    this.stopChapters();
  }

  /* The active leaf's tab header scrolled into its row, a frame later (once Obsidian has drawn the switch), in the
     header's own window. One pending frame at a time; the latest leaf wins. Off, nothing is read or scrolled. */
  activeTabInView(leaf) {
    if (!this.settings.keepActiveTabInView) return;
    const ws = this.app.workspace;
    const target = leaf || (ws && ws.activeLeaf) || null;
    const header = target && target.tabHeaderEl;
    if (!header) return;
    this.tabInViewHeader = header;
    if (this.tabInViewFrame) return;
    const win = (header.ownerDocument && header.ownerDocument.defaultView) || null;
    if (!win) return;
    const run = () => {
      this.tabInViewFrame = null;
      const h = this.tabInViewHeader;
      this.tabInViewHeader = null;
      if (this.settings.keepActiveTabInView && h && h.isConnected !== false) keepTabInView(h);
    };
    this.tabInViewFrame = typeof win.requestAnimationFrame === 'function'
      ? { win, id: win.requestAnimationFrame(run), raf: true }
      : { win, id: win.setTimeout(run, 0), raf: false };
  }

  cancelTabInView() {
    const f = this.tabInViewFrame;
    this.tabInViewFrame = null;
    this.tabInViewHeader = null;
    if (!f) return;
    if (f.raf && typeof f.win.cancelAnimationFrame === 'function') f.win.cancelAnimationFrame(f.id);
    else if (!f.raf && typeof f.win.clearTimeout === 'function') f.win.clearTimeout(f.id);
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this.applyChrome();
    this.applyFolders();
    if (!this.settings.diagramsEnabled) this.removeDiagramButtons();
  }

  /* Old negative keys become their positive successors by inversion. The
     old key is dropped so the file never carries both answers. */
  migrate(saved) {
    const out = Object.assign({}, saved);
    for (const [oldKey, newKey] of Object.entries(LEGACY_KEYS)) {
      if (oldKey in out) {
        if (!(newKey in out)) out[newKey] = !out[oldKey];
        delete out[oldKey];
      }
    }
    for (const k of ['tocEnabled', 'tocSticky', 'tocDepth']) delete out[k];
    return out;
  }

  /* ---------------------------------------------------------- first run -- */

  isIcorVault() {
    const root = this.app.vault.getRoot && this.app.vault.getRoot();
    if (!root || !root.children) return false;
    const names = root.children.filter((c) => c instanceof TFolder || c.children).map((c) => c.name);
    return ICOR_MARKERS.every((re) => names.some((n) => re.test(n)));
  }

  /* The three settings Objects held before 0.9.0, taken once from its saved settings; what this plugin already has
     wins. Objects stops writing them, so the two can never disagree after this. */
  async importFromObjects(saved) {
    const adapter = this.app.vault.adapter;
    if (!adapter || typeof adapter.exists !== 'function') return;
    try {
      const path = `${this.app.vault.configDir}/plugins/icor-for-life-objects/data.json`;
      if (!(await this.app.vault.adapter.exists(path))) return;
      const o = JSON.parse(await this.app.vault.adapter.read(path)) || {};
      let changed = false;
      for (const k of FROM_OBJECTS) if (!(k in saved) && k in o) { this.settings[k] = o[k]; changed = true; }
      if (!PROPERTY_PLACES.includes(this.settings.properties)) this.settings.properties = 'top';
      if (changed) await this.saveData(this.settings);
    } catch (e) { console.warn('ICOR Interface: the settings from Objects could not be read', e); }
  }


  /* ------------------------------------------------------ the ribbon in sections --
     2026-11-29: "a dedicated ICOR for Life section with a More that unfolds any other items; pin icons to always
     show". 1.5.0 (2026-12-03): Home first (ICOR Focus's own button, its tooltip "Home · Focus", a click opens Focus on
     Today in the Focus tab already open), then Start here (pinned by key), then More, folded; inside More ICOR's tools
     come first, a hairline, then Obsidian's own. Nothing is removed or re-added: each of Obsidian's ribbon buttons gets
     a group and a CSS order (styles.css draws the rest), and the More button is the one element this adds. Obsidian's
     own hide-and-reorder (right-click the ribbon's empty space) still works; a right-click on an icon pins or unpins
     it. With Interface off, every button is as Obsidian made it. */
  startRibbonSections() {
    const rib = this.app.workspace.leftRibbon;
    const el = rib && rib.ribbonItemsEl;
    if (!el || !Array.isArray(rib.items)) return;
    this.offerStartHere();
    this.arrangeRibbon();
    let timer = 0;
    const again = () => { window.clearTimeout(timer); timer = window.setTimeout(() => this.arrangeRibbon(), 50); };
    /* A button added or removed, or More taken out (Obsidian redraws the bar after a drag or a hide): arrange again. */
    const mo = new MutationObserver((records) => {
      const moreGone = !!this.ribbonMoreEl && this.ribbonMoreEl.parentElement !== el;
      if (moreGone || records.some((r) => [...r.addedNodes, ...r.removedNodes].some((n) => n !== this.ribbonMoreEl))) again();
    });
    mo.observe(el, { childList: true });
    this.register(() => {
      mo.disconnect();
      window.clearTimeout(timer);
      this.clearRibbon(rib);
    });
    this.registerDomEvent(el, 'contextmenu', (ev) => {
      if (!this.settings.ribbonSections) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest('.side-dock-ribbon-action') : null;
      if (!btn || btn === this.ribbonMoreEl || btn.getAttribute('data-icor-ribbon') === 'home') return;
      const item = rib.items.find((i) => i.buttonEl === btn);
      if (!item) return;
      ev.preventDefault(); ev.stopPropagation();
      const key = item.id || item.title;
      const at = this.settings.ribbonPinned.indexOf(key);
      const menu = new Menu();
      if (at < 0) menu.addItem((m) => m.setTitle('Pin to the top').setIcon('pin').onClick(() => this.pinIcon(key)));
      else {
        menu.addItem((m) => m.setTitle('Unpin, into More').setIcon('pin-off').onClick(() => this.unpinIcon(at)));
        if (at > 0) menu.addItem((m) => m.setTitle('Move up').setIcon('arrow-up').onClick(() => this.movePin(at, -1)));
        if (at < this.settings.ribbonPinned.length - 1) menu.addItem((m) => m.setTitle('Move down').setIcon('arrow-down').onClick(() => this.movePin(at, 1)));
      }
      menu.showAtMouseEvent(ev);
    });
  }

  /* The ribbon's items as the pure functions read them. Obsidian keys each `<plugin id>:<title>`; `present` is false
     for an icon whose plugin is off (Obsidian keeps the item and drops its button). */
  ribbonView() {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return [];
    return rib.items.map((i) => ({ id: i.id || i.title, title: i.title, icon: i.icon, hidden: !!i.hidden, present: !!i.buttonEl }));
  }

  /* The host's core plugins, or the known list when it does not say (app.internalPlugins is not in obsidian.d.ts). */
  corePlugins() {
    const ip = this.app.internalPlugins;
    const ids = ip && ip.plugins && typeof ip.plugins === 'object' ? Object.keys(ip.plugins) : [];
    return ids.length ? ids : CORE_PLUGINS;
  }

  /* The stage colour an ICOR icon wears, from the vault's own palette. */
  ribbonTone(id) {
    const key = RIBBON_TONES[pluginOfKey(id) || ''];
    if (!key) return null;
    const map = this.stageMap || buildStageMap(null);
    const c = map.palette && map.palette.get(key);
    return c ? { key, ink: c.ink, paper: c.paper } : null;
  }

  arrangeRibbon() {
    const rib = this.app.workspace.leftRibbon;
    const el = rib && rib.ribbonItemsEl;
    if (!el || !Array.isArray(rib.items)) return;
    this.applyObsidianIcons();
    const on = !!this.settings.ribbonSections;
    el.toggleClass('icor-ribbon-sections', on);
    /* 1.7.0: the icons in the quiet text colour, the one you point at in the text colour (INKLINERL). */
    el.toggleClass('icor-ribbon-quiet', on);
    if (!on) { this.clearRibbon(rib); return; }
    const items = this.ribbonView();
    const res = resolvePins(items, this.settings.ribbonPinned, this.settings.ribbonPinIcons);
    if (res.changed || !sameMap(res.icons, this.settings.ribbonPinIcons)) {
      this.settings.ribbonPinned = res.pinned;
      this.settings.ribbonPinIcons = res.icons;
      void this.saveData(this.settings);
    }
    const plan = ribbonPlan(items, this.settings.ribbonPinned, { match: res.match, core: this.corePlugins() });
    rib.items.forEach((item, i) => { if (item.buttonEl) this.dressRibbonButton(item, plan[i]); });
    let more = this.ribbonMoreEl;
    if (!more) {
      more = this.ribbonMoreEl = el.createDiv({ cls: 'clickable-icon side-dock-ribbon-action icor-ribbon-more' });
      more.addEventListener('click', async (ev) => {
        /* Folded (the default), More is a menu; unfolded in place (a member's choice), a click folds it again. */
        if (!this.settings.ribbonMoreOpen) { this.openMoreMenu(ev); return; }
        this.settings.ribbonMoreOpen = false;
        await this.saveData(this.settings);
        this.arrangeRibbon();
      });
    } else if (more.parentElement !== el) el.appendChild(more);
    const open = !!this.settings.ribbonMoreOpen;
    const count = plan.filter((p) => p && p.group === 'more').length;
    more.style.setProperty('order', '100');
    more.classList.toggle('is-empty', count === 0);
    setIcon(more, open ? 'chevrons-up' : 'more-horizontal');
    more.setAttribute('aria-label', open ? 'Fewer icons' : `More icons (${count})`);
    more.setAttribute('data-tooltip-position', 'right');
    el.toggleClass('is-open', open);
    /* the App navigation's Tools follow the ribbon (1.8.0) */
    if (this.navSoon) this.navSoon(80);
  }

  /* One button, as the plan says: its group and order, the hairline above Obsidian's own, its stage colour, and for
     Home the "Home · " tooltip and the click that opens Focus on Today. */
  dressRibbonButton(item, p) {
    const b = item.buttonEl;
    if (!p) { this.undressRibbonButton(item); return; }
    b.setAttribute('data-icor-ribbon', p.group);
    b.style.setProperty('order', String(p.order));
    b.classList.toggle('icor-ribbon-obsidian-first', !!p.firstObsidian);
    const tone = this.ribbonTone(item.id || '');
    if (tone) {
      b.setAttribute('data-icor-tone', tone.key);
      b.style.setProperty('--icor-ribbon-ink', tone.ink);
      b.style.setProperty('--icor-ribbon-paper', tone.paper);
    } else this.untone(b);
    if (p.group === 'home') {
      b.setAttribute('data-icor-home', '');
      b.setAttribute('aria-label', homeLabel(item.title));
      this.hookHome(b);
    } else if (b.hasAttribute('data-icor-home')) {
      b.removeAttribute('data-icor-home');
      b.setAttribute('aria-label', item.title);
    }
  }

  untone(b) {
    b.removeAttribute('data-icor-tone');
    b.style.removeProperty('--icor-ribbon-ink');
    b.style.removeProperty('--icor-ribbon-paper');
  }

  undressRibbonButton(item) {
    const b = item.buttonEl;
    if (!b) return;
    b.removeAttribute('data-icor-ribbon');
    b.style.removeProperty('order');
    b.classList.remove('icor-ribbon-obsidian-first');
    this.untone(b);
    if (b.hasAttribute('data-icor-home')) { b.removeAttribute('data-icor-home'); b.setAttribute('aria-label', item.title); }
  }

  /* Every button back as Obsidian made it, and More gone. */
  clearRibbon(rib) {
    const el = rib && rib.ribbonItemsEl;
    if (el) { el.classList.remove('icor-ribbon-sections', 'icor-ribbon-quiet', 'is-open'); }
    if (this.ribbonMoreEl) { this.ribbonMoreEl.remove(); this.ribbonMoreEl = null; }
    for (const item of (rib && Array.isArray(rib.items) ? rib.items : [])) this.undressRibbonButton(item);
  }

  /* Home's click: Focus on Today, in the Focus tab already open (Focus's own command). Caught before Focus's own click,
     which opens the view Focus showed last; an older Focus without the command keeps its own click. */
  hookHome(b) {
    if (!this.homeHooked) this.homeHooked = new WeakSet();
    if (this.homeHooked.has(b)) return;
    this.homeHooked.add(b);
    const fn = (ev) => { this.homeClick(ev, b); };
    b.addEventListener('click', fn, true);
    this.register(() => { if (typeof b.removeEventListener === 'function') b.removeEventListener('click', fn, true); });
  }

  homeClick(ev, b) {
    if (!this.settings.ribbonSections || b.getAttribute('data-icor-ribbon') !== 'home') return false;
    const cmds = this.app.commands;
    if (!cmds || typeof cmds.executeCommandById !== 'function') return false;
    if (typeof cmds.findCommand === 'function' && !cmds.findCommand(FOCUS_TODAY_COMMAND)) return false;
    if (ev) {
      ev.preventDefault();
      if (typeof ev.stopImmediatePropagation === 'function') ev.stopImmediatePropagation();
      ev.stopPropagation();
    }
    cmds.executeCommandById(FOCUS_TODAY_COMMAND);
    return true;
  }

  /* Obsidian's own icons shown in More or hidden, through Obsidian's own hidden flag (see obsidianIconsPlan). */
  applyObsidianIcons() {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return false;
    const s = this.settings;
    const r = obsidianIconsPlan(this.ribbonView(), s.ribbonObsidianIcons, { hiddenByIcor: s.ribbonHiddenByIcor, seen: s.ribbonObsidianSeen }, this.corePlugins());
    if (r.hide.length || r.show.length) {
      for (const it of rib.items) {
        if (r.hide.includes(it.id)) it.hidden = true;
        if (r.show.includes(it.id)) it.hidden = false;
      }
      if (typeof rib.onChange === 'function') rib.onChange(true);
      else {
        for (const it of rib.items) if (it.buttonEl && typeof it.buttonEl.toggle === 'function') it.buttonEl.toggle(!it.hidden);
        if (typeof this.app.workspace.requestSaveLayout === 'function') this.app.workspace.requestSaveLayout();
      }
    }
    if (!samePins(r.hiddenByIcor, s.ribbonHiddenByIcor) || !samePins(r.seen, s.ribbonObsidianSeen)) {
      s.ribbonHiddenByIcor = r.hiddenByIcor;
      s.ribbonObsidianSeen = r.seen;
      void this.saveData(s);
    }
    return r.hide.length + r.show.length > 0;
  }

  async setObsidianIcons(mode) {
    this.settings.ribbonObsidianIcons = mode === 'hide' ? 'hide' : 'more';
    if (mode === 'hide') this.settings.ribbonObsidianSeen = [];
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }

  /* A member still on the pins from before 1.5.0 is offered Start here, once, in a notice they can act on. */
  offerStartHere() {
    const s = this.settings;
    if (s.ribbonStartHereOffered || !pinsAlike(s.ribbonPinned, OLD_DEFAULT_PINS)) return false;
    s.ribbonStartHereOffered = true;
    void this.saveData(s);
    const text = 'Your left ribbon has a new Start here set: Focus as Home, then the daily note, Quick capture, the journal, the Planner, ICOR Agents and New object.';
    let msg = text;
    if (typeof createFragment === 'function') {
      msg = createFragment((f) => {
        f.createDiv({ text });
        const row = f.createDiv({ cls: 'icor-ribbon-offer' });
        row.createEl('button', { text: 'Use Start here' }).addEventListener('click', () => { void this.useStartHere(); });
        row.createEl('button', { text: 'Keep mine' });
      });
    }
    new Notice(msg, 0);
    return true;
  }

  async useStartHere() {
    this.settings.ribbonPinned = START_HERE.slice();
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }

  async pinIcon(key) {
    const pinned = this.settings.ribbonPinned;
    if (!key || pinned.includes(key)) return;
    pinned.push(key);
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }

  async unpinIcon(at) {
    this.settings.ribbonPinned.splice(at, 1);
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }

  async movePin(at, by) {
    const pinned = this.settings.ribbonPinned;
    const to = at + by;
    if (at < 0 || at >= pinned.length || to < 0 || to >= pinned.length) return;
    const [k] = pinned.splice(at, 1);
    pinned.splice(to, 0, k);
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }

  /* Home's icon on the ribbon now (Focus on, its icon not hidden), or null. */
  homeItem() {
    return this.ribbonView().find((it) => it.present && !it.hidden && pluginOfKey(it.id) === RIBBON_HOME_PLUGIN) || null;
  }

  /* Every ICOR for Life plugin keeps its launcher in Obsidian's ribbon (2026-11-23), and nothing reroutes the
     file controls any more: a first run hides neither, in any vault. */
  applyFirstRunDefaults() {
    if (!this.isIcorVault()) return;
    this.firstRunApplied = true;
  }

  /* ------------------------------------------------------------- chrome -- */

  styleSettingsActive() {
    const plugins = this.app.plugins;
    return !!(plugins && plugins.enabledPlugins && plugins.enabledPlugins.has(STYLE_SETTINGS_ID));
  }

  /* The active theme's name, '' for Obsidian's default, null when this build
     does not say. Neither read is in obsidian.d.ts, so both are checked. */
  activeThemeName() {
    const { vault, customCss } = this.app;
    const config = vault && typeof vault.getConfig === 'function' ? vault.getConfig('cssTheme') : undefined;
    if (typeof config === 'string') return config;
    return customCss && typeof customCss.theme === 'string' ? customCss.theme : null;
  }

  /* Said in the switch's own description, never in a notice. Empty unless
     the ribbon is hidden and the theme is known not to be INKLINE. */
  ribbonThemeHint() {
    if (this.settings.showRibbon) return '';
    const theme = this.activeThemeName();
    if (theme === null || theme === INKLINE_THEME) return '';
    return 'INKLINE is not the active theme, so Interface hides the ribbon itself.';
  }

  /* Style Settings owns the same five classes when it is installed. Two
     things writing one class on their own schedules is a fight the user
     watches and cannot referee, so this plugin steps aside entirely and the
     settings tab says so. */
  applyChrome() {
    this.applyOutline(this.settings.outlineDepth);
    this.applyStatusBar();
    this.applyNotes();
    /* Not a theme class: this plugin's, whoever owns the five switches below. */
    document.body.toggleClass(EXPLORER_BUTTONS_CLASS, !this.settings.showExplorerButtons);
    /* 1.7.0: the dense navigation, the grouped palette and switcher, the keys on the file menu. */
    const dense = this.settings.navStyle !== 'rooms';
    const navBefore = this.navClassKey();
    document.body.toggleClass(NAV_DENSE_CLASS, dense);
    document.body.toggleClass(QUICK_BAR_CLASS, this.settings.quickBar !== false);
    document.body.toggleClass(MENU_KEYS_CLASS, this.settings.menuKeys !== false);
    this.syncNavHead();
    if (!this.styleSettingsActive()) {
      for (const s of SWITCHES) {
        /* 1.8.0: with the App navigation on, its own rule (navHidesRibbon) is the one that hides the ribbon */
        const on = s.key === 'showRibbon' && this.settings.appNav ? true : !!this.settings[s.key];
        document.body.classList.toggle(s.cls, s.on === 'present' ? on : !on);
      }
      /* Dense, in an ICOR vault: the small header stands in for the banner (a plain vault is left as it is). */
      if (dense && this.settings.showBanner && this.isIcorVault()) document.body.classList.add('icor-hide-banner');
    }
    /* The rows' indent follows the classes: Obsidian measures them again when the navigation changes (1.7.1). */
    if (this.navClassKey() !== navBefore) { this.navIndentKey = ''; this.remeasureExplorer(); }
  }

  navClassKey() {
    const b = document.body;
    return b ? `${b.classList.contains(NAV_DENSE_CLASS)}|${b.classList.contains('icor-rooms-off')}` : '';
  }

  /* The Look, _System and the properties: classes on <body>. The Look is the theme's (INKLINE reads the class; Style
     Settings can set it too, whichever ran last wins); _System and the properties work on any theme (styles.css). */
  applyNotes() {
    const b = document.body.classList;
    const look = this.settings.look === 'flat' ? 'flat' : 'gradient';
    for (const [k, cls] of Object.entries(LOOK_CLASSES)) b.toggle(cls, k === look);
    b.toggle(HIDE_SYSTEM_CLASS, !this.settings.showSystem);
    b.toggle(PROPS_BOTTOM_CLASS, this.settings.properties === 'bottom');
    b.toggle(PROPS_FOLD_CLASS, this.settings.properties === 'collapsed');
    this.syncNativeProperties();
    this.foldProperties();
  }

  /* "Hidden in notes" is Obsidian's own switch (Settings, Editor, Properties in document), so it is set there, not
     imitated: Hidden while this plugin says sidebar, back to Visible when it says anything else (only if Obsidian is
     on Hidden, so its Source mode is left alone). The note's properties then live in the File properties panel. */
  nativeProperties() {
    const v = this.app.vault.getConfig ? this.app.vault.getConfig('propertiesInDocument') : null;
    return typeof v === 'string' ? v : 'visible';
  }

  syncNativeProperties() {
    if (!this.app.vault.setConfig) return;
    const native = this.nativeProperties();
    if (this.settings.properties === 'sidebar') {
      if (native !== 'hidden') this.app.vault.setConfig('propertiesInDocument', 'hidden');
      this.app.workspace.onLayoutReady(() => { void this.showPropertiesPanel(false); });
    } else if (native === 'hidden') {
      this.app.vault.setConfig('propertiesInDocument', this.nativeBefore() === 'hidden' ? 'visible' : this.nativeBefore());
    }
  }

  /* What Obsidian's own Properties in document said before this plugin set it (1.5.3), kept in data.json so it is put
     back when the plugin is turned off: without Interface, a note shows its properties the way plain Obsidian would.
     Found Hidden while this plugin already said sidebar means an earlier Interface set it, so Obsidian's own was
     Visible; found Hidden otherwise is the member's own choice and stays. A record from a run whose unload never came
     (Obsidian quit) is kept. */
  rememberNativeProperties(saved) {
    const found = this.nativeProperties();
    const prior = saved && typeof saved.nativePropertiesBefore === 'string' ? saved.nativePropertiesBefore : null;
    const ours = !!saved && saved.properties === 'sidebar';
    let before = found;
    if (found === 'hidden' && ours) before = prior || 'visible';
    this.settings.nativePropertiesBefore = before;
    if (prior !== before) void this.saveData(this.settings);
  }

  nativeBefore() {
    const v = this.settings && this.settings.nativePropertiesBefore;
    return typeof v === 'string' ? v : 'visible';
  }

  /* On the way out: Obsidian's own switch back to what it was before this plugin, if this plugin changed it. */
  restoreNativeProperties() {
    if (!this.app.vault.setConfig || !this.settings || typeof this.settings.nativePropertiesBefore !== 'string') return;
    const before = this.settings.nativePropertiesBefore;
    if (this.nativeProperties() !== before) this.app.vault.setConfig('propertiesInDocument', before);
  }

  /* Obsidian's File properties panel (the open note's properties; "All properties" is the vault's list) in the right
     sidebar: made if it is not there, brought forward when asked. */
  async showPropertiesPanel(reveal) {
    const ws = this.app.workspace;
    let leaf = ws.getLeavesOfType('file-properties')[0];
    if (!leaf) {
      leaf = ws.getRightLeaf(false);
      if (!leaf) return;
      await leaf.setViewState({ type: 'file-properties', active: false });
      reveal = true;
    }
    if (reveal) await ws.revealLeaf(leaf);
  }

  /* Folds the properties of every open note once per note, through Obsidian's own toggle so it keeps its state, and
     hands the keyboard back to the note (the toggle takes focus, and the theme would draw a focus ring). */
  foldProperties() {
    if (this.settings.properties !== 'collapsed') return;
    if (!this.folded) this.folded = new WeakMap();
    this.app.workspace.iterateAllLeaves((leaf) => {
      const view = leaf.view;
      if (!view || !view.file || view.getViewType() !== 'markdown') return;
      const box = view.containerEl.querySelector('.metadata-container');
      if (!box || this.folded.get(box) === view.file.path) return;
      this.folded.set(box, view.file.path);
      if (!box.classList.contains('is-collapsed')) {
        const head = box.querySelector('.metadata-properties-heading');
        if (head) head.click();
        if (box.contains(document.activeElement) && view.editor) view.editor.focus();
      }
    });
    this.countProperties();
  }

  /* How many properties a folded bar holds, shown at its right end. */
  countProperties() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const view = leaf.view;
      if (!view || !view.file || view.getViewType() !== 'markdown') return;
      const head = view.containerEl.querySelector('.metadata-properties-heading');
      if (!head) return;
      const fm = (this.app.metadataCache.getFileCache(view.file) || {}).frontmatter || {};
      const n = Object.keys(fm).filter((k) => k !== 'position').length;
      head.setAttribute('data-icor-count', n ? String(n) : '');
    });
  }

  /* The core Outline has no API, but it is a tree of nested .tree-item
     elements, and a body class plus one CSS rule per depth is enough to stop
     it at a nesting level. 0 means every level. Only ever one depth class on
     body at a time. */
  applyOutline(depth) {
    const d = Math.max(0, Math.min(6, Number(depth) || 0));
    for (const cls of [...document.body.classList]) {
      if (cls.startsWith(OUTLINE_DEPTH_PREFIX)) document.body.classList.remove(cls);
    }
    if (d > 0) document.body.classList.add(OUTLINE_DEPTH_PREFIX + d);
  }

  /* --------------------------------------------------------- status bar --
     Obsidian docks the status bar at the bottom right of the MAIN window;
     pop-out windows have none, so there is nothing to fold there and the
     round button exists only in the main window. Mobile has no status bar
     either, and the feature stays out of the way there entirely. */

  statusBarFeatureActive() {
    return !!this.settings.statusBarCollapsible && !Platform.isMobile;
  }

  statusBarEl() {
    return document.querySelector('.status-bar');
  }

  /* Idempotent: called on layout-ready, on every layout change and after
     every save. Builds the two controls once, then only moves the class. */
  applyStatusBar() {
    const bar = this.statusBarEl();
    if (!this.statusBarFeatureActive() || !bar) { this.teardownStatusBar(); return; }

    if (!this.statusItem || !this.statusItem.parentElement) {
      const item = this.addStatusBarItem();
      item.addClass('mod-clickable');
      item.addClass(STATUS_ITEM_CLASS);
      item.setAttribute('role', 'button');
      item.setAttribute('tabindex', '0');
      item.setAttribute('aria-label', STATUS_ITEM_LABEL);
      item.setAttribute('data-tooltip-position', 'top');
      setIcon(item, STATUS_ITEM_ICON);
      item.addEventListener('click', () => this.toggleStatusBar());
      item.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        this.toggleStatusBar();
      });
      /* The left edge: everything else in the bar is appended after it. */
      bar.prepend(item);
      this.statusItem = item;
    }

    if (!this.statusFab || !this.statusFab.parentElement) {
      const zone = document.body.createDiv({ cls: STATUS_ZONE_CLASS });
      const fab = zone.createEl('button', {
        cls: STATUS_FAB_CLASS,
        attr: { 'aria-label': STATUS_FAB_LABEL, 'data-tooltip-position': 'top', type: 'button' },
      });
      setIcon(fab, STATUS_FAB_ICON);
      fab.addEventListener('click', () => this.toggleStatusBar());
      this.statusZone = zone;
      this.statusFab = fab;
    }

    document.body.classList.toggle(STATUS_COLLAPSED_CLASS, !!this.settings.statusBarCollapsed);
    document.body.classList.toggle(STATUS_HOVER_CLASS, !!this.settings.statusBarButtonOnHover);
  }

  /* Everything the feature put in place comes off: the classes, the item,
     the zone with its button. Obsidian's own bar is exactly as it was. */
  teardownStatusBar() {
    document.body.classList.remove(STATUS_COLLAPSED_CLASS);
    document.body.classList.remove(STATUS_HOVER_CLASS);
    if (this.statusItem) this.statusItem.remove();
    if (this.statusZone) this.statusZone.remove();
    this.statusItem = null;
    this.statusZone = null;
    this.statusFab = null;
  }

  async toggleStatusBar() {
    this.settings.statusBarCollapsed = !this.settings.statusBarCollapsed;
    await this.saveSettings();
    /* The control that was just used disappears; focus follows the fold so
       a keyboard user is never left on a hidden element. */
    const next = this.settings.statusBarCollapsed ? this.statusFab : this.statusItem;
    if (next && typeof next.focus === 'function') next.focus();
  }

  /* -------------------------------------------------------- auto-reveal --
   * "Auto-reveal current file" is Obsidian's own switch: with it on, opening
   * a note highlights it in the folder tree. The host offers exactly one way
   * to flip it - a button on the file-explorer toolbar - and registers no
   * command for it, so it cannot be bound to a hotkey and cannot be reached
   * from the command palette. Measured against the Obsidian 1.13.7 bundle on
   * 2026-09-17: eight `file-explorer:` command ids and not one touches
   * autoReveal. A suite that reduces that toolbar has to put the switch back
   * somewhere, and this plugin is where the host's own controls live.
   *
   * THE STATE IS NOT COPIED INTO data.json, and that is the design. It
   * belongs to Obsidian's workspace layout, which is where the host reads it
   * from on the next start; a second copy here would be a second writer on
   * one setting, the same fight `applyChrome` steps out of when Style
   * Settings is installed. So this reads and writes the live leaf and keeps
   * nothing.
   *
   * Through the public leaf API only: `getViewState()` to read, and
   * `setViewState()` with the SAME view type to write, which the host
   * forwards straight to the view's `setState` without rebuilding the view -
   * so the tree keeps its scroll position and its open folders. `active` is
   * deliberately absent from the object: it would pull focus into the
   * sidebar, and this command is meant to be usable from the note you are
   * writing. `requestSaveLayout` is the host's own call for "this is worth
   * persisting", and it is needed because a same-type setViewState does not
   * trigger a layout save on its own. */
  fileExplorerLeaf() {
    const ws = this.app.workspace;
    const leaves = ws && typeof ws.getLeavesOfType === 'function'
      ? ws.getLeavesOfType('file-explorer') : null;
    return (leaves && leaves.length) ? leaves[0] : null;
  }

  /* true, false, or null for "there is nothing to ask". The three answers are
     distinct on purpose: null is what makes the command withdraw instead of
     reporting a state it invented.

     THE KEY IS THE CAPABILITY PROBE, not a default. Auto-reveal arrived in
     Obsidian 1.8.3 (desktop, 2025-01-30) and this manifest floors at 1.5.0,
     because every API used here predates that and raising the floor would shut
     members out of the whole plugin for one toggle. On 1.5.0 to 1.8.2 the file
     explorer emits no `autoReveal` and ignores one on write, so reading an
     absent key as `false` would offer a switch that writes nowhere and a
     notice that says ON while nothing happened. From 1.8.3 the host always
     emits it as a boolean, so `typeof === 'boolean'` is an exact probe for
     "this Obsidian has the setting". (Flint, review of 0.7.0, 2026-09-17.) */
  autoRevealState() {
    const leaf = this.fileExplorerLeaf();
    if (!leaf || typeof leaf.getViewState !== 'function') return null;
    const view = leaf.getViewState();
    const state = (view && view.state) || {};
    return typeof state.autoReveal === 'boolean' ? state.autoReveal : null;
  }

  async setAutoReveal(on) {
    const leaf = this.fileExplorerLeaf();
    if (!leaf || typeof leaf.getViewState !== 'function') return null;
    const view = leaf.getViewState();
    await leaf.setViewState({
      type: view.type,
      state: Object.assign({}, view.state, { autoReveal: !!on }),
    });
    const ws = this.app.workspace;
    if (ws && typeof ws.requestSaveLayout === 'function') ws.requestSaveLayout();
    return !!on;
  }

  /* The notice names the state it landed in rather than the act, because
     "Toggled auto-reveal" leaves the user to guess which way it went. */
  async toggleAutoReveal() {
    const current = this.autoRevealState();
    if (current === null) return null;
    const next = await this.setAutoReveal(!current);
    if (next === null) return null;
    new Notice(`Auto-reveal current file is ${next ? 'ON' : 'OFF'}`);
    return next;
  }

  /* ------------------------------------------------ the explorer's buttons --
   * Collapse all is not in Obsidian's API and has no command, so the ribbon
   * icon presses the host's OWN button, as ICOR Connect's command does: one
   * implementation, the folds saved by the host, and the host's button (when
   * shown) flipping with it. The button is found by its glyph, which the host
   * swaps between `chevrons-down-up` (collapse) and `chevrons-up-down` (all
   * folded, so expand); a hidden button still takes a click. The row is only
   * read and clicked, never written: no class, attribute or child of it is
   * changed here. A sidebar tab Obsidian has not loaded since start
   * (`isDeferred`) is loaded first, through the public `loadIfDeferred`. */
  collapseButton() {
    const leaf = this.fileExplorerLeaf();
    const root = leaf && leaf.view && leaf.view.containerEl;
    const row = root && typeof root.querySelector === 'function' ? root.querySelector(EXPLORER_ROW) : null;
    if (!row) return null;
    for (const btn of row.querySelectorAll('.clickable-icon')) {
      if (btn.querySelector('.lucide-chevrons-down-up')) return { btn, folded: false };
      if (btn.querySelector('.lucide-chevrons-up-down')) return { btn, folded: true };
    }
    return null;
  }

  /* A press does what the icon said. Normally the host's button and the icon agree; but a tree Obsidian had not
     loaded yet could not tell the icon anything, so on the press that loads it, a tree already folded the way the icon
     offered is left as it is and only the icon catches up. */
  async toggleCollapseAll({ fromRibbon = false } = {}) {
    const leaf = this.fileExplorerLeaf();
    if (!leaf) { new Notice('The file tree is turned off: turn on the file explorer core plugin first.'); return null; }
    const wasDeferred = !!leaf.isDeferred;
    if (wasDeferred && typeof leaf.loadIfDeferred === 'function') await leaf.loadIfDeferred();
    const found = this.collapseButton();
    if (!found) {
      new Notice('This version of Obsidian has no collapse button in the file tree.');
      return null;
    }
    if (fromRibbon && wasDeferred && this.collapseRibbonEl) {
      const fold = this.collapseRibbonEl.getAttribute('aria-label') !== EXPAND_LABEL;
      if (found.folded === fold) { this.syncCollapseRibbon(); return found.folded; }
    }
    found.btn.click();
    this.syncCollapseRibbon();
    return !found.folded;
  }

  /* The ribbon icon says what a press will do, read off the host's button: all folded, it offers to expand. */
  syncCollapseRibbon() {
    const el = this.collapseRibbonEl;
    if (!el) return;
    const found = this.collapseButton();
    const folded = !!(found && found.folded);
    setIcon(el, folded ? EXPAND_ICON : COLLAPSE_ICON);
    const label = folded ? EXPAND_LABEL : COLLAPSE_LABEL;
    if (typeof setTooltip === 'function') setTooltip(el, label);
    else el.setAttribute('aria-label', label);
  }

  /* Obsidian's executeCommandById answers true whenever the command exists, even when its own check said no (1.15.1),
     so the two reasons it cannot run are asked first: no open note, or no File explorer to show it in. */
  revealActiveFile() {
    const ws = this.app.workspace;
    const file = ws && typeof ws.getActiveFile === 'function' ? ws.getActiveFile() : null;
    if (!file) { new Notice('Open a note first, then this shows it in the file tree.'); return false; }
    const cmds = this.app.commands;
    const known = cmds && typeof cmds.findCommand === 'function' ? !!cmds.findCommand(REVEAL_COMMAND) : true;
    if (!known || !cmds || typeof cmds.executeCommandById !== 'function' || !this.fileExplorerLeaf()) {
      new Notice('The file tree is turned off: turn on the file explorer core plugin first.');
      return false;
    }
    cmds.executeCommandById(REVEAL_COMMAND);
    return true;
  }

  /* ------------------------------------------------------------ folders -- */

  explorerEl() {
    return document.querySelector('.workspace-leaf-content[data-type="file-explorer"]');
  }

  observeExplorer() {
    const explorer = this.explorerEl();
    if (!explorer || this.observer) return;
    /* The explorer rebuilds rows on collapse, expand, rename and vault
       change. Debounced: reapplying is repair work nobody is watching. */
    this.observer = new MutationObserver(() => {
      window.clearTimeout(this.observerTimer);
      this.observerTimer = window.setTimeout(() => { this.applyFolders(); this.syncCollapseRibbon(); }, 150);
    });
    this.observer.observe(explorer, { childList: true, subtree: true });
  }

  folderConfig(path) {
    return this.settings.folders.find((f) => f.path === path) || null;
  }

  /* The vault's schema, through the kit, and the stage map from it. No
     schema, or one that is not one: the kit's own; one without `stages`: the
     kit's stages. */
  async loadStages() {
    if (!this.kit) this.kit = IcorKit.kitFor(this.app, null);
    return this.setStages(await this.kit.load());
  }

  /* The schema the kit has: the vault's, or its own when the vault has none
     (then the stages are the kit's, a 2.x vault keeps its folders' stages and
     no folder wears a type's colour, as before the kit). */
  setStages(schema) {
    this.stageMap = buildStageMap(this.kit && this.kit.source() === 'built in' ? null : schema);
    this.schema = schema && typeof schema === 'object' ? schema : null;
    this.iconCache = new Map();
    return this.stageMap;
  }

  stageLook(path) {
    if (!this.stageMap) this.stageMap = buildStageMap(null);
    return stageLook(this.stageMap, path);
  }

  /* The member's own settings for a folder win; otherwise its stage decides. */
  applyFolders() {
    const explorer = this.explorerEl();
    if (!explorer) return;
    for (const row of explorer.querySelectorAll('.nav-folder-title[data-path]')) {
      const path = row.getAttribute('data-path');
      const look = this.stageLook(path);
      const cfg = this.folderConfig(path);
      if (cfg && cfg.kind) this.claimRow(row, cfg, look && look.stage);
      else if (look) this.claimRow(row, look.defaults, look.stage);
      else if (row.hasAttribute(MANAGED)) this.releaseRow(row);
    }
    try {
      this.applyStageHeads(explorer);
      if (!explorer.querySelector(`:scope > .${NAV_HEAD_CLASS}`)) this.syncNavHead();
    } catch (e) { /* a host without :scope or prepend draws the tree as before */ }
    this.checkNavIndent(explorer);
  }

  /* 1.7.1 (ICOR-62): every top-level row at the one indent the stylesheet gives (--icor-nav-indent), clicked or not.
     Obsidian keeps the indent it measured on each row; a row measured before the dense rule applied is asked to
     measure again, once per stale state. */
  checkNavIndent(explorer) {
    if (!explorer || typeof explorer.querySelectorAll !== 'function' || typeof getComputedStyle !== 'function') return;
    const raw = getComputedStyle(document.body).getPropertyValue('--icor-nav-indent');
    const want = raw && raw.trim() ? parseFloat(raw) : null;
    /* Dense, but the stylesheet is not there yet (Obsidian adds a plugin's styles.css after onload): look again shortly,
       a few times at most. */
    window.clearTimeout(this.navIndentTimer);
    const b = document.body;
    if (want === null && b && b.classList.contains(NAV_DENSE_CLASS) && !b.classList.contains('icor-rooms-off')) {
      this.navIndentTries = (this.navIndentTries || 0) + 1;
      if (this.navIndentTries <= 20) this.navIndentTimer = window.setTimeout(() => this.checkNavIndent(this.explorerEl()), 150);
      return;
    }
    this.navIndentTries = 0;
    /* A row that is not shown (_System, hidden) is never measured, so its indent says nothing. */
    const rows = Array.from(explorer.querySelectorAll('.nav-files-container > div > .tree-item > .tree-item-self'))
      .filter((r) => r.offsetParent !== null);
    const key = indentStale(rows.map((r) => (r.style ? r.style.getPropertyValue('padding-inline-start') : '')), want);
    if (!key) { this.navIndentKey = ''; return; }
    if (key === this.navIndentKey) return;
    this.navIndentKey = key;
    this.remeasureExplorer();
  }

  /* Obsidian's own tree measures every row again and writes the indent the stylesheet gives now. Not public API: a
     build without it keeps its rows as they are. */
  remeasureExplorer() {
    try {
      const ws = this.app && this.app.workspace;
      const leaves = ws && typeof ws.getLeavesOfType === 'function' ? ws.getLeavesOfType('file-explorer') : [];
      for (const leaf of leaves) {
        const scroll = leaf && leaf.view && leaf.view.tree && leaf.view.tree.infinityScroll;
        if (scroll && typeof scroll.invalidateAll === 'function') scroll.invalidateAll();
      }
    } catch (e) { /* the tree as it is */ }
  }

  icon(id) {
    if (!id) return null;
    if (!this.iconCache) this.iconCache = new Map();
    if (!this.iconCache.has(id)) this.iconCache.set(id, iconUrl(id));
    return this.iconCache.get(id);
  }

  claimRow(row, cfg, stage) {
    row.setAttribute(MANAGED, '1');
    row.setAttribute(KIND, cfg.kind);
    if (stage) row.setAttribute(STAGE_ATTR, stage.key);
    else row.removeAttribute(STAGE_ATTR);
    const set = (prop, value) => {
      if (value) row.style.setProperty(prop, value);
      else row.style.removeProperty(prop);
    };
    if (cfg.kind === 'none') {
      for (const p of PROPS) row.style.removeProperty(p);
      this.releaseBranch(row);
      return;
    }
    set('--room-color', cfg.color);
    set('--room-color-paper', cfg.colorPaper);
    this.claimBranch(row, cfg);
    set('--room-icon', cfg.icon ? this.icon(cfg.icon) : null);
    set('--room-label', cfg.kind === 'room' ? JSON.stringify(cfg.label || this.defaultLabel(cfg.path)) : null);
  }

  releaseRow(row) {
    row.removeAttribute(MANAGED);
    row.removeAttribute(KIND);
    row.removeAttribute(STAGE_ATTR);
    for (const p of PROPS) row.style.removeProperty(p);
    this.releaseBranch(row);
  }

  claimBranch(row, cfg) {
    const el = branchOf(row);
    if (!el) return;
    if (!cfg.color) { this.releaseBranch(row); return; }
    el.setAttribute(BRANCH, '1');
    el.style.setProperty('--room-branch', cfg.color);
    if (cfg.colorPaper) el.style.setProperty('--room-branch-paper', cfg.colorPaper);
    else el.style.removeProperty('--room-branch-paper');
  }

  releaseBranch(row) {
    const el = branchOf(row);
    if (!el || !el.hasAttribute(BRANCH)) return;
    el.removeAttribute(BRANCH);
    for (const p of BRANCH_PROPS) el.style.removeProperty(p);
  }

  /* An edit to a stage folder becomes an override: the other folders keep
     their stage colour, and this row is now the member's. Starting from the
     stage's own values, so changing one thing changes one thing. */
  async overrideFolder(defaults, patch) {
    let cfg = this.settings.folders.find((f) => f.path === defaults.path);
    if (!cfg) {
      cfg = Object.assign({}, defaults);
      this.settings.folders.push(cfg);
    }
    Object.assign(cfg, patch);
    await this.saveSettings();
    return cfg;
  }

  async resetFolder(path) {
    const i = this.settings.folders.findIndex((f) => f.path === path);
    if (i >= 0) this.settings.folders.splice(i, 1);
    await this.saveSettings();
  }

  /* ---------------------------------------- one folder, from the file tree --
     1.1.0 (the 3.0 release qualification): a member who works with the mouse
     right-clicks a folder and picks "Colour, icon and label…"; a member who
     works with the keyboard runs the command on the folder of the open note.
     Both open FolderLookModal, which writes the same `folders` setting as the
     settings tab, through the same overrideFolder / resetFolder. */

  /* What a folder looks like now: the member's own settings, else its stage's,
     else nothing (Obsidian's own look). `start` is what a first change starts
     from, so picking a colour on a plain folder changes the colour only. */
  folderLook(path) {
    const look = this.stageLook(path);
    const own = this.folderConfig(path);
    const start = look ? look.defaults : { path, kind: 'family', color: SAGE.ink, colorPaper: SAGE.paper, icon: 'folder', label: '' };
    return { cfg: own || (look ? look.defaults : null), start, stage: look ? look.stage : null, type: look ? look.type : null, words: lookWords(look), changed: !!own };
  }

  /* One change from the dialog. A colour or an icon on a folder set to
     Obsidian's own look brings the look back; a label turns it into a block,
     the one look that shows a label. */
  async setFolderLook(path, patch) {
    const { cfg, start, changed } = this.folderLook(path);
    /* an emptied label on a folder nobody changed is no change */
    if (!changed && Object.values(patch).every((v) => v === '' || v === null || v === undefined)) return cfg;
    const next = Object.assign({}, patch);
    const kind = (cfg && cfg.kind) || start.kind;
    if (kind === 'none' && !('kind' in next) && (next.color || next.icon)) next.kind = start.kind === 'none' ? 'family' : start.kind;
    if (typeof next.label === 'string' && next.label.trim() && (next.kind || kind) !== 'room') next.kind = 'room';
    return this.overrideFolder(cfg ? Object.assign({}, cfg, { path }) : start, next);
  }

  /* The folder the command acts on: the one the open note is in. None for a
     note at the top of the vault, or with no note open. */
  activeFolder() {
    const file = this.app.workspace.getActiveFile && this.app.workspace.getActiveFile();
    const folder = file && file.parent;
    if (!folder || !folder.path || folder.path === '/' || (typeof folder.isRoot === 'function' && folder.isRoot())) return null;
    return folder;
  }

  openFolderLook(path) {
    const modal = new FolderLookModal(this.app, this, path);
    modal.open();
    return modal;
  }

  /* The file tree's right-click menu, on a folder (not the vault itself). */
  addFolderMenuItem(menu, file) {
    if (!file || !isFolder(file) || !file.path || file.path === '/' || (typeof file.isRoot === 'function' && file.isRoot())) return;
    menu.addItem((item) => {
      item.setTitle(FOLDER_LOOK_TITLE).setIcon('palette').onClick(() => this.openFolderLook(file.path));
      if (typeof item.setSection === 'function') item.setSection('action');
    });
  }

  /* The label a block shows when the user gave none: the folder's own name
     with a leading sort prefix ("00 ", "06 ") taken off, which is what the
     theme's defaults do for the stage folders. */
  palette() {
    const map = this.stageMap || buildStageMap(null);
    const stages = map.stages
      .map((st) => ({ key: `stage-${st.key}`, name: `${st.label} (ICOR stage)`, ink: st.color, paper: st.colorPaper }));
    const stageKeys = new Set(map.stages.map((st) => st.key));
    const own = [...(map.palette ? map.palette.values() : [])].filter((p) => !stageKeys.has(p.key));
    const seen = new Set(stages.concat(own).map((p) => p.ink));
    return stages.concat(own.map((p) => {
      const known = PALETTE.find((x) => x.ink === p.ink);
      return known ? Object.assign({}, known) : { key: `palette-${p.key}`, name: p.name, ink: p.ink, paper: p.paper };
    }), PALETTE.filter((p) => !seen.has(p.ink)));
  }

  defaultLabel(path) {
    const name = path.split('/').pop();
    return name.replace(/^\d{2}\s+/, '');
  }
}

export { IcorInterfacePlugin };
