/* ICOR Interface: Chapter navigation (ICOR-65): the chapter rail beside a long note. Its methods are mixed into the plugin by main.js.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { Platform, MarkdownView } from './obsidian.js';
import { navLetter } from './app-nav.js';

/* ------------------------------------------------------------ chapter navigation --
   1.8.0 (ICOR-65; 5 Dec 2026: "this kind of chapter navigation on the note pages should be standard in ICOR for
   Life Obsidian too"). A slim rail of short ticks in the left margin of a note with a few headings or more, one per
   heading (a sub-heading's tick shorter and set in), the section you read in the text colour (never the marker: the
   view keeps its one marker for its own action). Point at the rail and the list of headings opens beside it (long names
   end in "…", the current one marked); a click jumps there. The command "Jump to a heading" opens the same list by
   keyboard (↑ ↓ ↵ esc, a letter jumps). Where the margin has no room (a narrow pane, a phone) there is no rail: a button
   in the note's header opens the list instead, as a sheet with 44 px rows on touch. The rail sits in the margin only,
   never over the text, and takes no key of Obsidian's. Pure parts first, for the tests. */
const CHAPTER_MIN = 3;
const CHAPTER_RAIL_W = 28;
const CHAPTER_ROOM = 16;

/* The headings as the rail draws them: depth from the note's own top level (a note that starts at H2 has H2 at 0). */
function chapterHeadings(cache) {
  const hs = cache && Array.isArray(cache.headings) ? cache.headings : [];
  const list = hs.filter((h) => h && typeof h.heading === 'string' && h.position && h.position.start)
    .map((h) => ({ text: h.heading.trim() || 'Untitled', level: Number(h.level) || 1, line: h.position.start.line }));
  const top = list.reduce((m, h) => Math.min(m, h.level), 6);
  return list.map((h) => Object.assign(h, { depth: Math.min(2, h.level - top) }));
}
/* The section a line is in: the last heading at or above it (-1: above the first heading). */
function chapterAt(headings, line) {
  let at = -1;
  for (let i = 0; i < headings.length; i++) { if (headings[i].line <= line) at = i; else break; }
  return at;
}
/* The ticks' pitch: 8 px, closer for a long note so the rail stays within `room` px (never under 4). */
function chapterPitch(n, room) {
  if (n <= 1) return 8;
  return Math.max(4, Math.min(8, Math.floor((room - 16) / n)));
}
/* Whether the rail fits in the margin: its width and room on both sides. `gutter` is the text's left edge from the pane's. */
const chapterFits = (gutter) => Number.isFinite(gutter) && gutter >= CHAPTER_RAIL_W + CHAPTER_ROOM * 2;

const CHAPTER_METHODS = {
  startChapters() {
    this.chapterRails = new Map();
    this.addCommand({
      id: 'jump-to-heading', name: 'Jump to a heading',
      checkCallback: (checking) => {
        const view = this.activeMarkdownView();
        const hs = view && view.file ? chapterHeadings(this.app.metadataCache.getFileCache(view.file)) : [];
        if (!view || !hs.length) return false;
        if (!checking) this.openChapterList(view, true);
        return true;
      },
    });
    let timer = 0;
    const soon = () => { window.clearTimeout(timer); timer = window.setTimeout(() => this.syncChapters(), 60); };
    this.navRegister(() => window.clearTimeout(timer));
    const ws = this.app.workspace;
    this.navOn(ws, 'layout-change', soon);
    this.navOn(ws, 'active-leaf-change', soon);
    this.navOn(ws, 'file-open', soon);
    this.navOn(ws, 'resize', soon);
    this.navOn(ws, 'css-change', soon);
    this.navOn(this.app.metadataCache, 'changed', soon);
    if (ws && typeof ws.onLayoutReady === 'function') ws.onLayoutReady(soon);
  },

  activeMarkdownView() {
    const ws = this.app.workspace;
    if (MarkdownView && typeof ws.getActiveViewOfType === 'function') return ws.getActiveViewOfType(MarkdownView);
    const v = ws.activeLeaf && ws.activeLeaf.view;
    return v && typeof v.getViewType === 'function' && v.getViewType() === 'markdown' ? v : null;
  },

  /* Every markdown view on screen gets its rail (or its header button), and loses it when it no longer qualifies. */
  syncChapters() {
    const on = this.settings.chapters !== false;
    const seen = new Set();
    const leaves = typeof this.app.workspace.getLeavesOfType === 'function' ? this.app.workspace.getLeavesOfType('markdown') : [];
    for (const leaf of leaves) {
      const view = leaf.view;
      if (!view || !view.contentEl) continue;
      seen.add(view);
      const hs = on && view.file ? chapterHeadings(this.app.metadataCache.getFileCache(view.file)) : [];
      if (hs.length < CHAPTER_MIN) { this.dropChapters(view); continue; }
      this.drawChapters(view, hs);
    }
    for (const view of [...this.chapterRails.keys()]) if (!seen.has(view)) this.dropChapters(view);
  },

  dropChapters(view) {
    const c = this.chapterRails.get(view);
    if (!c) return;
    this.closeChapterList(view);
    c.rail.remove();
    if (c.button) c.button.remove();
    if (c.list) c.list.remove();
    if (c.off) c.off();
    view.contentEl.classList.remove('icor-ch-host');
    this.chapterRails.delete(view);
  },

  /* The text's left edge, from the pane's: the editor's lines or the reading view's column. */
  chapterGutter(view) {
    const host = view.contentEl.getBoundingClientRect();
    const mode = typeof view.getMode === 'function' ? view.getMode() : 'source';
    const sel = mode === 'preview' ? '.markdown-preview-view.is-readable-line-width .markdown-preview-sizer, .markdown-preview-sizer' : '.cm-content';
    const el = view.contentEl.querySelector(sel);
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return r.left + (mode === 'preview' ? pad : 0) - host.left;
  },

  drawChapters(view, hs) {
    let c = this.chapterRails.get(view);
    if (!c) {
      view.contentEl.classList.add('icor-ch-host');
      const rail = view.contentEl.createDiv({ cls: 'icor-ch-rail', attr: { 'aria-hidden': 'true' } });
      c = { rail, headings: hs, current: -1, list: null, button: null };
      this.chapterRails.set(view, c);
      let openT = 0, closeT = 0;
      const enter = () => { window.clearTimeout(closeT); openT = window.setTimeout(() => this.openChapterList(view, false), 90); };
      const leave = () => { window.clearTimeout(openT); closeT = window.setTimeout(() => { if (c.list && !c.list.matches(':hover') && !c.keys) this.closeChapterList(view); }, 160); };
      c.leave = leave;
      c.enter = () => window.clearTimeout(closeT);
      rail.addEventListener('pointerenter', enter);
      rail.addEventListener('pointerleave', leave);
      rail.addEventListener('click', () => this.openChapterList(view, false));
      const onScroll = () => { if (!c.raf) c.raf = window.requestAnimationFrame(() => { c.raf = 0; this.markChapter(view); }); };
      view.contentEl.addEventListener('scroll', onScroll, true);
      c.off = () => { view.contentEl.removeEventListener('scroll', onScroll, true); window.clearTimeout(openT); window.clearTimeout(closeT); if (c.raf) window.cancelAnimationFrame(c.raf); c.raf = 0; };
    }
    c.headings = hs;
    /* the margin: a rail when it fits, else the header button (and on a phone always the button) */
    const gutter = this.chapterGutter(view);
    const fits = !(Platform && Platform.isMobile) && chapterFits(gutter);
    c.rail.toggleClass('is-hidden', !fits);
    if (fits) {
      c.rail.style.left = `${Math.max(4, Math.round(gutter - CHAPTER_ROOM - CHAPTER_RAIL_W))}px`;
      const room = Math.round(view.contentEl.clientHeight * 0.6);
      const pitch = chapterPitch(hs.length, room);
      c.rail.style.setProperty('--icor-ch-pitch', `${pitch}px`);
      c.rail.empty();
      hs.forEach((h, i) => c.rail.createSpan({ cls: `icor-ch-tick d${h.depth}`, attr: { 'data-i': String(i) } }));
    }
    if (!fits && !c.button && typeof view.addAction === 'function') {
      c.button = view.addAction('list', 'Headings', () => this.openChapterList(view, false, true));
      c.button.addClass('icor-ch-button');
    } else if (fits && c.button) { c.button.remove(); c.button = null; }
    c.current = -2;
    this.markChapter(view);
    if (c.list) this.fillChapterList(view);
  },

  /* The line at the top of the view, in either mode (both modes report their scroll as a line). */
  chapterTopLine(view) {
    try {
      const m = view.currentMode;
      if (m && typeof m.getScroll === 'function') { const s = m.getScroll(); if (Number.isFinite(s)) return Math.floor(s) + 1; }
    } catch (e) { /* not drawn yet */ }
    return 0;
  },

  markChapter(view) {
    const c = this.chapterRails.get(view);
    if (!c) return;
    const at = Math.max(0, chapterAt(c.headings, this.chapterTopLine(view)));
    if (at === c.current) return;
    c.current = at;
    for (const t of c.rail.children) t.classList.toggle('is-current', Number(t.getAttribute('data-i')) === at);
    if (c.list) for (const r of c.list.querySelectorAll('.icor-ch-row')) {
      const cur = Number(r.getAttribute('data-i')) === at;
      r.classList.toggle('is-current', cur);
      if (cur) r.setAttribute('aria-current', 'location'); else r.removeAttribute('aria-current');
    }
  },

  openChapterList(view, keys, fromButton) {
    const c = this.chapterRails.get(view) || (this.drawChapters(view, chapterHeadings(this.app.metadataCache.getFileCache(view.file))), this.chapterRails.get(view));
    if (!c) return;
    if (c.list) { if (keys) { c.keys = true; c.list.addClass('has-keys'); this.focusChapterRow(view, c.current); } return; }
    const sheet = !!(Platform && Platform.isMobile) || !!fromButton && !!(Platform && Platform.isPhone);
    const list = c.list = view.contentEl.createDiv({ cls: `icor-ch-list${sheet ? ' is-sheet' : ''}${fromButton && !sheet ? ' is-top' : ''}`, attr: { role: 'listbox', 'aria-label': 'Headings' } });
    c.keys = !!keys;
    if (keys) list.addClass('has-keys');
    if (!fromButton && !sheet) list.style.left = c.rail.style.left || '8px';
    list.addEventListener('pointerenter', () => c.enter && c.enter());
    list.addEventListener('pointerleave', () => { if (!c.keys && c.leave) c.leave(); });
    list.addEventListener('keydown', (e) => this.chapterKey(view, e));
    /* the keyboard left the list (Tab, a click in the note): it closes, the note keeps the focus it got */
    list.addEventListener('focusout', (e) => { if (c.keys && c.list && !(e.relatedTarget && c.list.contains(e.relatedTarget))) window.setTimeout(() => { if (c.list && !c.list.contains(document.activeElement)) this.closeChapterList(view); }, 0); });
    this.fillChapterList(view);
    if (sheet || fromButton || keys) {
      const away = (e) => { if (c.list && !c.list.contains(e.target) && !(c.button && c.button.contains(e.target))) this.closeChapterList(view); };
      window.setTimeout(() => document.addEventListener('pointerdown', away, true), 0);
      c.away = away;
    }
    if (keys || sheet || fromButton) this.focusChapterRow(view, c.current);
  },

  fillChapterList(view) {
    const c = this.chapterRails.get(view);
    if (!c || !c.list) return;
    const list = c.list;
    list.empty();
    const rows = list.createDiv({ cls: 'icor-ch-rows' });
    c.headings.forEach((h, i) => {
      const r = rows.createDiv({ cls: `icor-ch-row d${h.depth}${i === c.current ? ' is-current' : ''}`, attr: { role: 'option', tabindex: '-1', 'data-i': String(i), 'aria-selected': 'false' } });
      if (i === c.current) r.setAttribute('aria-current', 'location');
      r.createSpan({ cls: 'icor-ch-tick' });
      r.createSpan({ cls: 'icor-ch-text', text: h.text });
      r.setAttribute('title', h.text);
      r.addEventListener('click', () => this.jumpToChapter(view, i));
    });
    const keys = list.createDiv({ cls: 'icor-ch-keys', attr: { 'aria-hidden': 'true' } });
    for (const [caps, word] of [[['↑', '↓'], 'move'], [['↵'], 'jump'], [['esc'], 'back']]) {
      const s = keys.createSpan();
      for (const k of caps) s.createSpan({ cls: 'ik-key', text: k });
      s.appendText(word);
    }
    const cur = rows.querySelector('.is-current');
    if (cur && typeof cur.scrollIntoView === 'function') cur.scrollIntoView({ block: 'center' });
  },

  focusChapterRow(view, i) {
    const c = this.chapterRails.get(view);
    if (!c || !c.list) return;
    const rows = [...c.list.querySelectorAll('.icor-ch-row')];
    const r = rows[Math.max(0, Math.min(rows.length - 1, i))];
    if (!r) return;
    for (const x of rows) { x.setAttribute('tabindex', x === r ? '0' : '-1'); x.setAttribute('aria-selected', String(x === r)); }
    r.focus();
    c.focusAt = Number(r.getAttribute('data-i'));
  },

  chapterKey(view, e) {
    const c = this.chapterRails.get(view);
    if (!c) return;
    const n = c.headings.length;
    const at = Number.isFinite(c.focusAt) ? c.focusAt : Math.max(0, c.current);
    const stop = () => { e.preventDefault(); e.stopPropagation(); };
    if (e.key === 'ArrowDown') { stop(); this.focusChapterRow(view, Math.min(n - 1, at + 1)); }
    else if (e.key === 'ArrowUp') { stop(); this.focusChapterRow(view, Math.max(0, at - 1)); }
    else if (e.key === 'Home') { stop(); this.focusChapterRow(view, 0); }
    else if (e.key === 'End') { stop(); this.focusChapterRow(view, n - 1); }
    else if (e.key === 'Enter') { stop(); this.jumpToChapter(view, at); }
    else if (e.key === 'Escape') { stop(); this.closeChapterList(view, true); }
    else if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const to = navLetter(c.headings.map((h) => ({ label: h.text })), at, e.key);
      if (to >= 0) { stop(); this.focusChapterRow(view, to); }
    }
  },

  closeChapterList(view, refocus) {
    const c = this.chapterRails.get(view);
    if (!c || !c.list) return;
    c.list.remove();
    c.list = null;
    c.keys = false;
    c.focusAt = undefined;
    if (c.away) { document.removeEventListener('pointerdown', c.away, true); c.away = null; }
    if (refocus) this.focusNote(view);
  },

  focusNote(view) {
    const ws = this.app.workspace;
    if (view.leaf && typeof ws.setActiveLeaf === 'function') ws.setActiveLeaf(view.leaf, { focus: true });
    if (view.editor && typeof view.editor.focus === 'function' && (typeof view.getMode !== 'function' || view.getMode() === 'source')) view.editor.focus();
  },

  /* A heading to the top of the view, in either mode. */
  jumpToChapter(view, i) {
    const c = this.chapterRails.get(view);
    const h = c && c.headings[i];
    if (!h) return;
    const keys = c.keys;
    this.closeChapterList(view, false);
    try {
      const cm = view.editor && view.editor.cm;
      const source = typeof view.getMode !== 'function' || view.getMode() === 'source';
      if (source && cm && cm.state && cm.constructor && typeof cm.constructor.scrollIntoView === 'function') {
        /* the editor (CodeMirror 6): the heading's line to the top, with a little room above it */
        const pos = cm.state.doc.line(Math.min(cm.state.doc.lines, h.line + 1)).from;
        cm.dispatch({ effects: cm.constructor.scrollIntoView(pos, { y: 'start', yMargin: 24 }) });
      } else if (view.currentMode && typeof view.currentMode.applyScroll === 'function') view.currentMode.applyScroll(h.line);
      else if (typeof view.setEphemeralState === 'function') view.setEphemeralState({ line: h.line });
    } catch (e) { /* a view that went away */ }
    if (keys) this.focusNote(view);
    window.setTimeout(() => this.markChapter(view), 50);
  },

  stopChapters() {
    for (const view of [...(this.chapterRails ? this.chapterRails.keys() : [])]) this.dropChapters(view);
  },
};

export { chapterHeadings, chapterAt, chapterPitch, chapterFits, CHAPTER_METHODS };
