/* ICOR Interface: Write (1.12.0): a note in full screen with nothing but its text. Its methods are mixed into the plugin by main.js.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { Platform, MarkdownView } from './obsidian.js';
import { INTERFACE_COPY } from './settings.js';

/* --------------------------------------------------------------- Write (1.12.0) --
 * 6 Dec 2026: "having a full screen focus mode like we have for the handwritten notes, for any note would be
 * great. so I'd expect to have a full screen with nothing but the cursor blinking to start a note that I can convert
 * to an object then." Named Write (Focus is ICOR Focus). The feel is ICOR Handwriting's focus: Obsidian's chrome
 * hidden around the page by one body class, the window full screen on the desktop.
 *
 *   Write: new note in full screen   an untyped note in the Inbox (ICOR Objects' "New note (choose its type later)"
 *                                    when Objects is on, else `00 Inbox/<YYYY-MM-DD HHmm> Note.md` with no
 *                                    properties), no dialog, the cursor in its body; pressed again it leaves
 *   Write: this note in full screen  the note in front, in and out (a toggle)
 *
 * The chrome is HIDDEN, never changed: the body class of the note's own window hides the ribbon, the sidebars, the tab
 * headers, the view header, the status bar, and everything in the note's column but its text (properties, the title,
 * Linked mentions, the type row). Nothing is collapsed, closed or detached, so leaving gives the layout back as it
 * was; the sidebars' fold state is still read on the way in and set back on the way out (only if something folded or
 * opened one meanwhile), and Fold sidebars when narrow waits while Write is on and until the window has settled.
 *
 * Full screen is the note's own window only (a pop-out stays a pop-out; the main window is never touched from one):
 * Electron's BrowserWindow for that window, found among this process's windows by its bounds; where that cannot be
 * told, the window's own Fullscreen API (what Handwriting uses). A window already full screen stays so on the way out.
 * On a phone only the chrome hides.
 *
 * Leaving (Esc with no menu, suggester or dialog open, or the command again): an empty note Write made goes to the
 * trash without a word; a note that was there before is never trashed. An untyped note with words and a temporary
 * name ("Untitled note", "2026-12-06 0930 Note") is named from its first line (Obsidian-safe, unique in the vault, in
 * the folder it is in), and shows as a normal note with ICOR Objects' "Type · Choose…" to make it an object. Every
 * keystroke saves as normal Obsidian editing; ` #` makes a line an object inside Write as anywhere. */
const WRITE_CLASS = 'icor-write';
const WRITE_LEAF_CLASS = 'is-icor-write';
const WRITE_MOBILE_CLASS = 'icor-write-mobile';
const WRITE_NEW = 'write-new';
const WRITE_THIS = 'write-this';
/* Objects 1.22.2 and newer: "New note (choose its type later)" has its own id; up to 1.22.1 it shared new-note with the
   per-type New note (type note), which won when it registered later */
const OBJECTS_NEW_NOTE = 'icor-for-life-objects:new-untyped-note';
const OBJECTS_NEW_NOTE_OLD = 'icor-for-life-objects:new-note';
const WRITE_HINT_AFTER = 2000;
const WRITE_TITLE_MAX = 60;
const WRITE_SETTLE = 1500;
const WRITE_FALLBACK = /^\d{4}-\d{2}-\d{2} \d{4} Note(?: \d+)?$/;
/* what an open Esc belongs to: a menu, a suggester (Obsidian's, CodeMirror's, Objects' # and @ menus), a dialog */
const WRITE_BUSY = '.document-search-container, .menu, .suggestion-container, .modal-container, .cm-tooltip-autocomplete, .iio-menu, .ik-picker, .ik-menu, .popover.hover-popover';

/* The note's text under its properties. */
function writeBody(text) {
  const s = String(text == null ? '' : text);
  const m = /^---\r?\n(?:[\s\S]*?\r?\n)?---[ \t]*(?:\r?\n|$)/.exec(s);
  return m ? s.slice(m[0].length) : s;
}

/* Empty: nothing but white space under the properties. */
function writeIsEmpty(text) {
  return !writeBody(text).trim();
}

/* The note's `type`, read from its own text (the metadata cache can be a moment behind a save): the value, or '' for
   none (no properties, no `type`, or `type:` empty, null or []). */
function writeTypeOf(text) {
  const s = String(text == null ? '' : text);
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(s);
  if (!m) return '';
  const lines = m[1].split(/\r?\n/);
  const i = lines.findIndex((l) => /^type[ \t]*:/.test(l));
  if (i < 0) return '';
  let v = lines[i].replace(/^type[ \t]*:/, '').trim().replace(/^["']|["']$/g, '').trim();
  if (v === '[]' || v === '~' || v === 'null') v = '';
  if (!v) { const item = /^[ \t]+-[ \t]*(.+)$/.exec(lines[i + 1] || ''); if (item) v = item[1].replace(/^["']|["']$/g, '').trim(); }
  return v;
}

/* A temporary name: ICOR Objects' and the kit's ("Untitled note", "Untitled note 2", "2026-12-06_untitled") or
   Write's own when Objects is off ("2026-12-06 0930 Note"). Only a temporary name is ever replaced. */
function writeIsTemporary(basename) {
  const b = String(basename || '');
  return WRITE_FALLBACK.test(b) || (typeof IcorKit.isTemporaryName === 'function' && IcorKit.isTemporaryName(b));
}

/* Write's own name for a note when ICOR Objects is off: `<YYYY-MM-DD HHmm> Note`. */
function writeFallbackName(d) {
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}${p(d.getMinutes())} Note`;
}

/* A name from the note's first line of words: its markdown taken off (a heading's #, a list's -, a quote's >, a
   task's box, links to their words, emphasis), Obsidian-safe (the kit's safeName), at most 60 letters cut on a word.
   A line with nothing nameable gives way to the next. '' when no line has words. */
function writeTitleOf(text, max = WRITE_TITLE_MAX) {
  const safe = typeof IcorKit.safeName === 'function' ? IcorKit.safeName : (t) => String(t).replace(/[[\]#^|\\/:*?"<>]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^[.\s]+|[.\s]+$/g, '');
  let fence = false, comment = false;
  for (const raw of writeBody(text).split(/\r?\n/)) {
    let s = raw.trim();
    /* code and comments are not words to name a note by; nor a line that only embeds something */
    if (/^(```|~~~)/.test(s)) { fence = !fence; continue; }
    if (fence) continue;
    if (comment) { if (s.includes('%%')) comment = false; continue; }
    if (/^%%/.test(s)) { if (!/^%%.*%%$/.test(s) || s === '%%') comment = true; continue; }
    if (!s || /^(?:---+|\*\*\*+|___+)$/.test(s) || /^(?:!\[\[[^\]]*\]\]\s*)+$/.test(s) || /^!\[[^\]]*\]\([^)]*\)$/.test(s)) continue;
    s = s.replace(/^(?:>\s*)+/, '').replace(/^#{1,6}\s+/, '').replace(/^(?:[-*+]|\d+[.)])\s+/, '').replace(/^\[[ xX/-]\]\s+/, '');
    s = s.replace(/!?\[\[([^\]|]*)\|([^\]]*)\]\]/g, '$2').replace(/!?\[\[([^\]]*)\]\]/g, (m0, t) => t.split('#')[0]);
    s = s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, ' ').replace(/(\*\*|__|~~|==|`)/g, '').replace(/(^|\s)[*_](?=\S)|(?<=\S)[*_](?=\s|$)/g, '$1');
    s = s.replace(/(^|\s)#(?=[^\s#])/g, '$1');
    s = safe(s);
    if (!s || !/[\p{L}\p{N}]/u.test(s)) continue;
    if (Array.from(s).length > max) {
      const cut = Array.from(s).slice(0, max).join('');
      const sp = cut.lastIndexOf(' ');
      s = sp >= Math.floor(max / 2) ? cut.slice(0, sp) : cut;
    }
    s = s.replace(/[\s,;:.\-–—]+$/, '');
    s = safe(s);
    if (s) return s;
  }
  return '';
}

/* `base`, else "base 2", "base 3"… (Obsidian's count), never one `taken` says is taken. */
function writeUniqueName(base, taken) {
  if (!taken(base)) return base;
  for (let n = 2; ; n++) if (!taken(`${base} ${n}`)) return `${base} ${n}`;
}

/* What leaving does with the note: trash it (empty, and Write made it), name it (words, no type, a temporary name), or
   keep it as it is. Pure: `text` the note's text, `existed` it was there before Write, `basename` its name now. */
function writeLeavePlan({ text, existed, basename }) {
  if (writeIsEmpty(text)) return existed ? { do: 'keep', why: 'empty, but it was there before' } : { do: 'trash' };
  if (!writeTypeOf(text) && writeIsTemporary(basename)) {
    const title = writeTitleOf(text);
    if (title && title !== basename) return { do: 'rename', title };
  }
  return { do: 'keep' };
}

/* Write's states: off → entering → on → leaving → off. A second enter while one is under way, a leave with nothing
   to leave, or a leave while one is already leaving does nothing (a double Esc, the command twice in a row). */
function writeMachine() {
  let state = 'off';
  return {
    get state() { return state; },
    enter() { if (state !== 'off') return false; state = 'entering'; return true; },
    entered() { if (state !== 'entering') return false; state = 'on'; return true; },
    leave() { if (state !== 'on' && state !== 'entering') return false; state = 'leaving'; return true; },
    left() { if (state !== 'leaving') return false; state = 'off'; return true; },
    /* a failed entry falls back to off */
    reset() { state = 'off'; },
  };
}

/* The chrome Write may meet changed on the way out: the sidebars' fold state, read on the way in. */
function writeChromeSnapshot(ws) {
  const side = (sp) => (sp && typeof sp.collapsed === 'boolean' ? sp.collapsed : null);
  return { left: side(ws && ws.leftSplit), right: side(ws && ws.rightSplit) };
}

/* Set back only what differs from the snapshot, through the splits' own collapse() and expand(); returns what moved.
   No leaf is opened, closed or moved. */
function writeChromeRestore(ws, snap) {
  const moved = [];
  if (!ws || !snap) return moved;
  for (const side of ['left', 'right']) {
    const sp = side === 'left' ? ws.leftSplit : ws.rightSplit;
    const want = snap[side];
    if (!sp || typeof want !== 'boolean' || !!sp.collapsed === want) continue;
    if (want && typeof sp.collapse === 'function') { sp.collapse(); moved.push(`${side}:fold`); }
    else if (!want && typeof sp.expand === 'function') { sp.expand(); moved.push(`${side}:open`); }
  }
  return moved;
}

/* The hint's life: it may show once nothing was typed for 2 s, never while typing, and never again once a word is
   typed; the setting "Hide the hint in Write" keeps it away. */
function writeHint({ hidden = false, after = WRITE_HINT_AFTER, setTimeout: st, clearTimeout: ct, show, hide }) {
  let timer = 0, typed = false, shown = false;
  const arm = () => { ct(timer); if (hidden || typed) return; timer = st(() => { if (!typed && !hidden) { shown = true; show(); } }, after); };
  arm();
  return {
    get shown() { return shown; },
    get typed() { return typed; },
    /* a key went down: the hint goes, and waits another 2 s */
    key() { if (shown) { shown = false; hide(); } arm(); },
    /* the note changed: gone for good */
    typedNow() { typed = true; ct(timer); if (shown) { shown = false; hide(); } },
    stop() { ct(timer); if (shown) { shown = false; hide(); } },
  };
}

/* The BrowserWindow of a window of this vault: the main window's own, or a pop-out's, told apart from this process's
   other windows by its bounds. Null where Electron cannot be reached or the window cannot be told for sure. */
function writeBrowserWindow(win, mainWin) {
  let remote = null;
  try { const req = typeof window !== 'undefined' && window.require; const el = typeof req === 'function' ? req('electron') : null; remote = el && el.remote; } catch (e) { remote = null; }
  if (!remote || typeof remote.getCurrentWindow !== 'function') return null;
  try {
    const cur = remote.getCurrentWindow();
    if (!win || win === mainWin) return cur;
    const pid = cur.webContents.getOSProcessId();
    const near = (a, b) => Math.abs(a - b) <= 2;
    const mine = remote.BrowserWindow.getAllWindows().filter((w) => w.id !== cur.id && !w.isDestroyed() && w.webContents.getOSProcessId() === pid);
    const hit = mine.filter((w) => { const b = w.getBounds(); return near(b.x, win.screenX) && near(b.y, win.screenY) && near(b.width, win.outerWidth) && near(b.height, win.outerHeight); });
    if (hit.length === 1) return hit[0];
    const focused = mine.filter((w) => w.isFocused());
    if (focused.length === 1 && win.document && win.document.hasFocus()) return focused[0];
  } catch (e) { /* Electron changed or refused: the Fullscreen API instead */ }
  return null;
}

const WRITE_METHODS = {
  /* onload: the two commands, the setting's default, and Write off when the plugin unloads. */
  startWrite() {
    this.writeSm = writeMachine();
    this.writeSession = null;
    /* No default key, as every command here (Interface takes no key from the member or Obsidian). ⌘⇧↵ is free in
       Obsidian (its Enter keys are ⌥↵, ⌘↵, ⌘⌥↵ and ⌘⌥⇧↵) and in every ICOR plugin, for whoever wants one. */
    this.addCommand({
      id: WRITE_NEW, name: 'Write: new note in full screen', icon: 'pen-line',
      callback: () => { if (this.writeSession) void this.writeLeave(); else void this.writeNew(); },
    });
    this.addCommand({
      id: WRITE_THIS, name: 'Write: this note in full screen', icon: 'maximize-2',
      checkCallback: (checking) => {
        if (this.writeSession) { if (!checking) void this.writeLeave(); return true; }
        const leaf = this.writeLeafInFront();
        if (!leaf) return false;
        if (!checking) void this.writeEnter(leaf, { existed: true });
        return true;
      },
    });
    if (typeof this.register === 'function') this.register(() => {
      this.writeUnloaded = true;
      if (this.writeSession) void this.writeLeave({ unloading: true });
      window.clearTimeout(this.writeSettleTimer);
      this.narrowHold = false;
    });
  },

  /* The note in front, when it is a note (a markdown view with a file). */
  writeLeafInFront() {
    const ws = this.app.workspace;
    const view = ws && typeof ws.getActiveViewOfType === 'function' && MarkdownView ? ws.getActiveViewOfType(MarkdownView) : null;
    const leaf = view && view.leaf;
    return leaf && view.file && this.writeLeafInMain(leaf) ? leaf : null;
  },

  /* A leaf in the main area or a pop-out; a note in a sidebar would be hidden with the sidebar. */
  writeLeafInMain(leaf) {
    const ws = this.app.workspace;
    const root = leaf && typeof leaf.getRoot === 'function' ? leaf.getRoot() : null;
    return !root || (root !== ws.leftSplit && root !== ws.rightSplit);
  },

  /* A new untyped note in the Inbox, then Write on it. Objects' own New note when Objects is on (its temporary name,
     its "Type · Choose…"); else an empty `00 Inbox/<YYYY-MM-DD HHmm> Note.md`. No dialog either way. */
  async writeNew() {
    /* one at a time: a double press, a held key or a double click makes one note (the state is off until it opens) */
    if (this.writeMaking) return null;
    this.writeMaking = true;
    try {
      /* right after a leave (Esc, then the command again at once): the leave finishes first, then the new note */
      await this.writeLeft();
      if (this.writeSm && this.writeSm.state !== 'off') return null;
      return await this.writeMakeNote();
    } finally { this.writeMaking = false; }
  },

  async writeMakeNote() {
    const ws = this.app.workspace;
    const before = (typeof ws.getMostRecentLeaf === 'function' && ws.getMostRecentLeaf()) || ws.activeLeaf || null;
    const emptyBefore = !!(before && before.view && typeof before.view.getViewType === 'function' && before.view.getViewType() === 'empty');
    const run = this.writeObjectsNewNote();
    let file = null;
    if (run) {
      file = await new Promise((resolve) => {
        let done = false;
        const finish = (f) => { if (done) return; done = true; this.app.vault.offref(ref); window.clearTimeout(t); resolve(f); };
        const ref = this.app.vault.on('create', (f) => { if (f && f.extension === 'md') finish(f); });
        const t = window.setTimeout(() => finish(null), 4000);
        try { if (run() === false) finish(null); } catch (e) { finish(null); }
      });
      /* Objects opens it a moment after making it */
      for (let i = 0; file && i < 40 && !this.writeUnloaded; i++) {
        const leaf = this.writeLeafOf(file);
        if (leaf) return this.writeEnter(leaf, { existed: false, created: true, prevLeaf: before, ownLeaf: leaf !== before });
        await new Promise((r) => window.setTimeout(r, 50));
      }
      if (file) return null;
    }
    const inbox = ((this.navFolders && this.navFolders()) || {}).inbox || '00 Inbox';
    if (!this.app.vault.getAbstractFileByPath(inbox)) await this.app.vault.createFolder(inbox).catch(() => {});
    const names = new Set(this.app.vault.getMarkdownFiles().map((f) => f.basename.toLowerCase()));
    const name = writeUniqueName(writeFallbackName(new Date()), (n) => names.has(n.toLowerCase()) || !!this.app.vault.getAbstractFileByPath(`${inbox}/${n}.md`));
    file = await this.app.vault.create(`${inbox}/${name}.md`, '');
    const leaf = emptyBefore ? before : ws.getLeaf('tab');
    await leaf.openFile(file, { active: true, state: { mode: 'source' } });
    return this.writeEnter(leaf, { existed: false, created: true, prevLeaf: before, ownLeaf: leaf !== before });
  },

  /* ICOR Objects' "New note (choose its type later)", or null. Its own newNote() first: in Objects 1.22.x the command
     id new-note is also the per-type "New note" (type note), registered later, so the id alone can make a typed note;
     the command only while its name still says "choose its type later". */
  writeObjectsNewNote() {
    if (!this.pluginOn('icor-for-life-objects')) return null;
    const objects = this.app.plugins.plugins['icor-for-life-objects'];
    if (objects && typeof objects.newNote === 'function') return () => { void objects.newNote('auto').catch(() => {}); };
    const cmds = this.app.commands;
    for (const id of [OBJECTS_NEW_NOTE, OBJECTS_NEW_NOTE_OLD]) {
      const c = cmds && cmds.commands && cmds.commands[id];
      if (c && /type later/i.test(String(c.name || ''))) return () => this.runCommand(id);
    }
    return null;
  },

  /* The leaf that shows a file (stops at the first: iterateAllLeaves stops on a truthy return). */
  writeLeafOf(file) {
    let hit = null;
    this.app.workspace.iterateAllLeaves((l) => { if (!hit && l.view && l.view.file && l.view.file.path === file.path) hit = l; });
    return hit;
  },

  /* Resolves once a leave under way is done (at once when none is). */
  async writeLeft() {
    if (this.writeSm && this.writeSm.state === 'leaving' && this.writeLeaving) { try { await this.writeLeaving; } catch (e) { /* the leave logged it */ } }
  },

  async writeEnter(leaf, o = {}) {
    if (this.writeSm && this.writeSm.state === 'leaving') await this.writeLeft();
    if (!leaf || !leaf.view || !leaf.view.file || (typeof leaf.view.getViewType === 'function' && leaf.view.getViewType() !== 'markdown') || !this.writeLeafInMain(leaf)) return false;
    if (this.writeUnloaded || !this.writeSm.enter()) return false;
    const ws = this.app.workspace;
    const view = leaf.view;
    const root = leaf.containerEl;
    const doc = (root && root.ownerDocument) || document;
    const win = doc.defaultView || window;
    const s = this.writeSession = {
      leaf, path: view.file.path, doc, win, existed: o.existed !== false, prevLeaf: o.prevLeaf || null, ownLeaf: !!o.ownLeaf,
      main: doc === document, off: [], hint: null, hintEl: null, bw: null, wasFull: false, wentFull: false, htmlFs: false, wasPreview: false, timers: [],
    };
    /* a leave (the command, an unload) while this was still on its way: nothing more goes on */
    const stale = () => this.writeSession !== s || this.writeSm.state !== 'entering';
    try {
      s.snap = s.main ? writeChromeSnapshot(ws) : null;
      this.narrowHold = true;
      window.clearTimeout(this.writeSettleTimer);
      /* the text, editable: reading view switches to editing (Live Preview or Source, as the person has it) */
      if (typeof view.getMode === 'function' && view.getMode() === 'preview') {
        s.wasPreview = true;
        const st = leaf.getViewState();
        await leaf.setViewState(Object.assign({}, st, { state: Object.assign({}, st.state, { mode: 'source' }) }));
        if (stale()) return false;
      }
      doc.body.classList.add(WRITE_CLASS);
      if (Platform && Platform.isMobile) doc.body.classList.add(WRITE_MOBILE_CLASS);
      root.classList.add(WRITE_LEAF_CLASS);
      ws.setActiveLeaf(leaf, { focus: true });
      this.writeFullScreen(s, true);
      this.writeWire(s);
      this.writeFocusText(s, !!o.created);
      this.writeSm.entered();
      return true;
    } catch (e) {
      console.error('ICOR Interface: Write could not start', e);
      if (this.writeSession === s) { this.writeSm.leave(); await this.writeLeave({ failed: true }); }
      return false;
    }
  },

  /* Esc, the hint, the mobile Done, and what ends Write by itself (the note closed, another note in front). */
  writeWire(s) {
    const { doc, win, leaf } = s;
    const root = leaf.containerEl;
    const on = (el, ev, fn, opt) => { el.addEventListener(ev, fn, opt); s.off.push(() => el.removeEventListener(ev, fn, opt)); };
    const vim = () => { try { return !!this.app.vault.getConfig('vimMode'); } catch (e) { return false; } };
    /* the window's capture phase: before Obsidian's scopes and before ICOR Objects' "Esc discards" on a new note */
    on(win, 'keydown', (e) => {
      if (!this.writeSession || this.writeSession !== s) return;
      if (e.key !== 'Escape') {
        if (!['Shift', 'Control', 'Alt', 'Meta'].includes(e.key) && s.hint) s.hint.key();
        /* a key aimed at the hidden title (ICOR Objects puts the caret there on a new note) goes into the text */
        if (this.writeInTitle(s, e.target)) {
          const ed = leaf.view && leaf.view.editor;
          e.preventDefault();
          e.stopImmediatePropagation();
          if (ed) { ed.focus(); if (writeIsEmpty(ed.getValue())) ed.setCursor({ line: ed.lastLine(), ch: ed.getLine(ed.lastLine()).length }); if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) ed.replaceSelection(e.key); else if (e.key === 'Enter') ed.replaceSelection('\n'); }
        }
        return;
      }
      if (e.isComposing || vim() || this.writeBusy(doc)) return;
      /* several cursors: Esc gathers them into one first, as CodeMirror does */
      const ed = leaf.view && leaf.view.editor;
      try { if (ed && typeof ed.listSelections === 'function' && ed.listSelections().length > 1) return; } catch (x) { /* an editor without selections */ }
      e.preventDefault();
      e.stopImmediatePropagation();
      void this.writeLeave();
    }, true);
    /* the hint, at the foot of the page, out of the column */
    const C = INTERFACE_COPY.write;
    const el = s.hintEl = doc.createElement('div');
    el.className = 'icor-write-hint';
    el.setAttribute('aria-hidden', 'true');
    const key = (t) => { const k = doc.createElement('span'); k.className = 'ik-key ik-key--quiet'; k.textContent = t; return k; };
    el.append(key('esc'), doc.createTextNode(` ${C.hintLeave} · ${C.hintType} `), key('#'), doc.createTextNode(` ${C.hintObject}`));
    root.appendChild(el);
    s.hint = writeHint({
      hidden: !!this.settings.writeHideHint,
      setTimeout: (f, ms) => win.setTimeout(f, ms), clearTimeout: (t) => win.clearTimeout(t),
      show: () => el.classList.add('is-shown'), hide: () => el.classList.remove('is-shown'),
    });
    on(root, 'input', () => s.hint && s.hint.typedNow(), true);
    /* the hidden title never keeps the focus: back to the text once whoever moved it there is done */
    on(root, 'focusin', (e) => {
      if (!this.writeInTitle(s, e.target)) return;
      s.timers.push(win.setTimeout(() => { if (this.writeSession === s && leaf.view && leaf.view.editor) leaf.view.editor.focus(); }, 0));
    }, true);
    this.writeRef(s, this.app.workspace.on('editor-change', (ed, info) => { if (info && info.file && info.file.path === s.path && s.hint) s.hint.typedNow(); }));
    /* on a phone there is no Esc: a quiet Done in the corner */
    if (Platform && Platform.isMobile) {
      const b = doc.createElement('button');
      b.className = 'icor-write-done clickable-icon';
      b.setAttribute('aria-label', C.done);
      b.textContent = C.done;
      b.addEventListener('click', () => void this.writeLeave());
      root.appendChild(b);
      s.off.push(() => b.remove());
    }
    /* a rename keeps the path; the note closed, or another note in front of it, ends Write */
    this.writeRef(s, this.app.vault.on('rename', (f, old) => { if (old === s.path) s.path = f.path; }), this.app.vault);
    const check = () => {
      if (this.writeSession !== s || this.writeSm.state !== 'on') return;
      const gone = !root.isConnected || !leaf.view || !leaf.view.file || leaf.view.file.path !== s.path;
      const front = this.app.workspace.activeLeaf;
      if (gone || (front && front !== leaf)) void this.writeLeave();
    };
    this.writeRef(s, this.app.workspace.on('layout-change', () => win.setTimeout(check, 0)));
    this.writeRef(s, this.app.workspace.on('active-leaf-change', () => win.setTimeout(check, 0)));
    /* the window left full screen some other way (the green button, ⌃⌘F): Write stays, the chrome stays hidden */
  },

  /* The note's title (Obsidian's inline title or the header's), hidden in Write. */
  writeInTitle(s, t) {
    return !!(t && typeof t.closest === 'function' && t.closest('.inline-title, .view-header-title') && s.leaf.containerEl.contains(t));
  },

  writeRef(s, ref, src) {
    const from = src || this.app.workspace;
    s.off.push(() => { try { from.offref(ref); } catch (e) { /* gone with the plugin */ } });
  },

  /* A menu, a suggester or a dialog is open in this window: its Esc is its own. */
  writeBusy(doc) {
    for (const el of doc.querySelectorAll(WRITE_BUSY)) {
      if (el.closest('.icor-write-hint')) continue;
      if (el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden') return true;
    }
    return false;
  },

  /* The cursor in the text: a new note at its first body line, a note that was there where its cursor was. ICOR
     Objects puts it in the (hidden) title of a note it made, and takes it back there for 400 ms while nothing is
     typed: taken back once more after that. */
  writeFocusText(s, created) {
    const go = () => {
      if (this.writeSession !== s) return;
      const ed = s.leaf.view && s.leaf.view.editor;
      if (!ed) return;
      const a = s.doc.activeElement;
      const inText = a && typeof a.closest === 'function' && a.closest('.cm-content') && s.leaf.containerEl.contains(a);
      if (inText && !created) return;
      ed.focus();
      if (created && writeIsEmpty(ed.getValue())) ed.setCursor({ line: ed.lastLine(), ch: ed.getLine(ed.lastLine()).length });
    };
    go();
    for (const ms of [80, 250, 520, 800]) s.timers.push(s.win.setTimeout(go, ms));
  },

  /* The note's window full screen, or back as it was. */
  writeFullScreen(s, on) {
    if (!Platform || !Platform.isDesktopApp) return;
    try {
      if (on) {
        s.bw = writeBrowserWindow(s.win, window);
        if (s.bw) {
          s.wasFull = !!s.bw.isFullScreen();
          if (!s.wasFull) {
            s.bw.setFullScreen(true);
            s.wentFull = true;
            /* macOS ignores a request made while the window still animates out of full screen (Write left a moment
               ago): asked once more when it settled */
            s.timers.push(s.win.setTimeout(() => {
              try { if (this.writeSession === s && s.wentFull && !s.bw.isDestroyed() && !s.bw.isFullScreen()) s.bw.setFullScreen(true); } catch (e) { /* refused */ }
            }, 900));
          }
          return;
        }
        const de = s.doc.documentElement;
        if (!s.doc.fullscreenElement && de && typeof de.requestFullscreen === 'function') { s.htmlFs = true; const p = de.requestFullscreen(); if (p && p.catch) p.catch(() => { s.htmlFs = false; }); }
        return;
      }
      /* undone whenever Write made it, also in the middle of macOS's animation into full screen */
      if (s.bw) { if (s.wentFull && !s.bw.isDestroyed()) s.bw.setFullScreen(false); s.wentFull = false; return; }
      if (s.htmlFs && s.doc.fullscreenElement && typeof s.doc.exitFullscreen === 'function') void s.doc.exitFullscreen().catch(() => {});
    } catch (e) { /* full screen refused: the chrome stays hidden all the same */ }
  },

  /* Out of Write: the chrome and the window back, then the note: trashed when empty and Write made it, named from its
     first line when it has words, no type and a temporary name, else as it is. */
  writeLeave(o = {}) {
    const s = this.writeSession;
    if (!s) return Promise.resolve();
    if (!o.failed && !this.writeSm.leave()) return Promise.resolve();
    const p = this.writeLeaving = this.writeLeaveNow(s, o);
    return p.finally(() => { if (this.writeLeaving === p) this.writeLeaving = null; });
  },

  async writeLeaveNow(s, o) {
    for (const f of s.off.splice(0)) { try { f(); } catch (e) { /* already gone */ } }
    for (const t of s.timers.splice(0)) s.win.clearTimeout(t);
    if (s.hint) s.hint.stop();
    if (s.hintEl) s.hintEl.remove();
    s.doc.body.classList.remove(WRITE_CLASS, WRITE_MOBILE_CLASS);
    if (s.leaf.containerEl) s.leaf.containerEl.classList.remove(WRITE_LEAF_CLASS);
    this.writeFullScreen(s, false);
    this.writeSession = null;
    try {
      if (!o.unloading) await this.writeSettleNote(s);
    } catch (e) {
      console.error('ICOR Interface: leaving Write', e);
    } finally {
      this.writeSm.left();
      /* the window settles (macOS animates out of full screen); then Fold sidebars when narrow starts from the width
         it has, and a sidebar something folded or opened meanwhile is set back */
      window.clearTimeout(this.writeSettleTimer);
      const settle = () => {
        this.narrowHold = false;
        this.narrowLastW = window.innerWidth;
        if (s.snap) writeChromeRestore(this.app.workspace, s.snap);
      };
      if (o.unloading) settle(); else this.writeSettleTimer = window.setTimeout(settle, WRITE_SETTLE);
    }
  },

  async writeSettleNote(s) {
    const vault = this.app.vault;
    const leaf = s.leaf;
    const view = leaf && leaf.view;
    const showing = !!(view && view.file && view.file.path === s.path);
    if (showing && typeof view.save === 'function') await view.save();
    const file = vault.getAbstractFileByPath(s.path);
    if (!file || !file.extension) return;
    const text = await vault.read(file);
    const plan = writeLeavePlan({ text, existed: s.existed, basename: file.basename });
    if (plan.do === 'trash') {
      /* the tab Write's new note came in goes with it; a tab that was there (an empty one it reused) shows nothing */
      if (showing && leaf.containerEl && leaf.containerEl.isConnected) {
        if (s.ownLeaf) leaf.detach();
        else await leaf.setViewState({ type: 'empty' });
      }
      /* read once more right before: words that arrived meanwhile (Sync, another device) keep the note */
      const now = vault.getAbstractFileByPath(s.path);
      if (now && writeIsEmpty(await vault.read(now))) await this.app.fileManager.trashFile(now);
      /* back to the tab before only when Write closed or emptied this one (never away from a note opened since) */
      const back = s.prevLeaf;
      if (showing && back && back !== leaf && back.containerEl && back.containerEl.isConnected) this.app.workspace.setActiveLeaf(back, { focus: true });
      return;
    }
    if (plan.do === 'rename') {
      const folder = file.parent && file.parent.path && file.parent.path !== '/' ? file.parent.path : '';
      const names = new Set(vault.getMarkdownFiles().filter((f) => f.path !== file.path).map((f) => f.basename.toLowerCase()));
      const name = writeUniqueName(plan.title, (n) => names.has(n.toLowerCase()));
      await this.app.fileManager.renameFile(file, `${folder ? `${folder}/` : ''}${name}.md`);
    }
    if (showing && leaf.containerEl && leaf.containerEl.isConnected) {
      /* a note that was in reading view goes back to it */
      if (s.wasPreview && typeof leaf.getViewState === 'function') {
        const st = leaf.getViewState();
        await leaf.setViewState(Object.assign({}, st, { state: Object.assign({}, st.state, { mode: 'preview' }) }));
      }
      this.app.workspace.setActiveLeaf(leaf, { focus: true });
      const ed = leaf.view && leaf.view.editor;
      if (ed && !s.wasPreview) ed.focus();
      /* ICOR Objects draws its "Type · Choose…" on the next layout pass; ask for it now */
      const objects = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins['icor-for-life-objects'];
      try { if (objects && objects.typeBadges && typeof objects.typeBadges.drawAll === 'function') window.setTimeout(() => objects.typeBadges.drawAll(), 60); } catch (e) { /* an older Objects */ }
    }
  },
};

export {
  writeBody, writeIsEmpty, writeTypeOf, writeIsTemporary, writeFallbackName, writeTitleOf, writeUniqueName,
  writeLeavePlan, writeMachine, writeChromeSnapshot, writeChromeRestore, writeHint, writeBrowserWindow, WRITE_METHODS
};
