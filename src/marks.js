/* ICOR Interface: hidden formatting marks (2.1.0), an editor extension for Live Preview.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { Notice, MarkdownView, editorLivePreviewField, editorInfoField, codemirror } from './obsidian.js';

/* ------------------------------------------------------------ hidden formatting marks --
 * 9 Dec 2026, Tom: "I hate it that it shows the markdown formatting when the cursor is on the word with formatting on
 * it." Obsidian's Live Preview hides `**`, `*`, `==` and the rest only while the cursor is away; on the word they come
 * back. With "Hide formatting marks while you write" on (the default), they stay hidden, as in Typora or Bear:
 *
 *   **bold** __bold__ *em* _em_ ***both*** ==highlight== ~~struck~~ `code`   the marks around the text
 *   [[Note]] [[Note|alias]]                                                 the brackets; with an alias, the target
 *                                                                           and the pipe too (the alias shows)
 *   [text](url)                                                             the brackets and the url (the text shows)
 *
 * What stays as Obsidian has it: Source mode (everything shows), headings' #, list and task markers, quotes and
 * callout heads, code blocks, frontmatter, embeds (![[…]]), footnotes, escapes, math, comments, tags.
 *
 * How: the marks are found in the editor's own syntax tree (Obsidian's HyperMD tokens: formatting-strong,
 * formatting-em-end, formatting-link-start and so on, joined by "_" in the node's name) and replaced by empty
 * decorations, never hidden by CSS, so the text stays the text and nothing depends on the theme. Five small rules
 * keep editing sane where a hidden mark sits beside the cursor:
 *
 *   1. Arrows, ⌥/Ctrl-arrows (with ⇧ too), Backspace, Delete and their word variants first step over a hidden mark at
 *      the cursor, then let Obsidian's own command run from there. So one key moves or deletes one visible character
 *      (never an invisible star), and Obsidian's list, table and vim handling stays its own. Nothing here moves or
 *      deletes by itself.
 *   2. A deletion that leaves an empty pair (the last letter of **b**, a cut of a whole link's text) takes the pair
 *      with it in the same step, so no `****` or `[[]]` is left in the note; one undo brings all of it back.
 *   3. A hidden run with the cursor inside it shows (⌘B on an empty spot gives `****` with the cursor between: it shows
 *      until there is text between the marks), so a typed letter always lands where the cursor is drawn.
 *   4. While an input method composes (Japanese, Chinese, a dead key for ü), nothing is drawn again: the hidden runs
 *      only follow the text, and each is an empty span (as Obsidian's own hidden marks), so the browser has a real
 *      edge on either side of it. Drawn again beside a composition, they would cut it off.
 *   5. Text typed at a mark's edge goes where it shows: after the last letter it is inside, after the closing mark it
 *      is outside (the cursor sits before a closing mark when it comes from the left, after it from the right).
 *
 * The command "Show formatting marks" shows them in the note in front until it is run again (or Obsidian restarts);
 * Source mode always shows them. ⌘B, ⌘I and the rest are Obsidian's and work on the text as before. */

const MARKS_COMMAND = 'show-formatting-marks';
const INLINE_KINDS = ['strong', 'em', 'highlight', 'strikethrough'];
/* tokens that are never touched: code blocks, frontmatter, footnotes, math, comments */
const LEAVE = ['hmd-codeblock', 'formatting-code-block', 'hmd-frontmatter', 'footref', 'hmd-footnote', 'hmd-barelink', 'math', 'comment'];

/* The marks among a line's tokens ({ from, to, name, text } in document order; text only needed for one- or
   two-character tokens): [{ from, to, kind, open, close }], an opener or a closer each. A wiki link's alias target and
   pipe join its opener, a markdown link's "](url)" is one closer. Pure, for the gates. */
function markTokens(tokens) {
  const out = [];
  let embed = false;
  let wiki = null;
  let url = null;
  for (const t of tokens || []) {
    const c = new Set(String(t.name || '').split('_'));
    const lastWiki = wiki, lastUrl = url;
    wiki = null; url = null;
    if (LEAVE.some((k) => c.has(k))) continue;
    if (lastUrl && (c.has('formatting-link-string') || c.has('url'))) {
      lastUrl.to = t.to;
      if (!(c.has('formatting-link-string') && t.text === ')')) url = lastUrl;
      continue;
    }
    if (c.has('formatting-link-start')) {
      embed = c.has('formatting-embed');
      if (!embed) { wiki = { from: t.from, to: t.to, kind: 'link', open: true, close: false }; out.push(wiki); }
      continue;
    }
    if (c.has('formatting-link-end')) {
      if (!embed) out.push({ from: t.from, to: t.to, kind: 'link', open: false, close: true });
      embed = false;
      continue;
    }
    if (lastWiki && (c.has('link-has-alias') || c.has('link-alias-pipe'))) { lastWiki.to = t.to; wiki = lastWiki; continue; }
    if (c.has('formatting-link') && c.has('link') && !embed) {
      if (t.text === '[') out.push({ from: t.from, to: t.to, kind: 'mdlink', open: true, close: false });
      else if (t.text === ']') { url = { from: t.from, to: t.to, kind: 'mdlink', open: false, close: true }; out.push(url); }
      continue;
    }
    const kinds = INLINE_KINDS.filter((k) => c.has(`formatting-${k}`));
    if (c.has('formatting-code') && c.has('inline-code')) kinds.push('code');
    if (!kinds.length) continue;
    const end = kinds.some((k) => c.has(`formatting-${k}-end`));
    out.push({ from: t.from, to: t.to, kind: kinds.join('+'), open: !end, close: end });
  }
  /* an opener whose text was cut short at the line's end (a [[ typed but not closed) is still the member's to see */
  return out.filter((m) => m.to > m.from);
}

/* The marks as ranges to hide: touching marks joined into one ([[ after ** is one hidden run), in order. */
function hiddenRanges(marks) {
  const out = [];
  for (const m of [...(marks || [])].sort((a, b) => a.from - b.from)) {
    const last = out[out.length - 1];
    if (last && m.from <= last.to) last.to = Math.max(last.to, m.to);
    else out.push({ from: m.from, to: m.to });
  }
  return out;
}

/* The runs to hide, but never one with a cursor inside it: `****` from ⌘B on an empty spot, or a click that lands
   between two marks. The editor cannot draw a cursor inside a hidden run, and text typed there would land beside it,
   so that run shows (as Obsidian shows it) until there is text between the marks. */
function visibleRuns(ranges, heads) {
  return (ranges || []).filter((r) => !(heads || []).some((h) => h > r.from && h < r.to));
}

/* Where the cursor goes before a move or a delete: past the hidden run that starts (forward) or ends (backward) at
   pos, else pos itself. */
function hopFrom(ranges, pos, forward) {
  for (const r of ranges || []) {
    if (forward && r.from === pos && r.to > pos) return r.to;
    if (!forward && r.to === pos && r.from < pos) return r.from;
  }
  return pos;
}

/* A deletion of [from, to] that empties a pair (an opener ends at from, its closer starts at to, of one kind): the
   wider range that takes the pair along, outward as long as pairs nest (**[[x]]** loses all of it), or null. */
function emptyPair(marks, from, to) {
  let a = from, b = to;
  for (;;) {
    const L = (marks || []).find((m) => m.open && m.to === a);
    const R = (marks || []).find((m) => m.close && m.from === b);
    if (!L || !R || L.kind !== R.kind) break;
    a = L.from; b = R.to;
  }
  return a === from && b === to ? null : [a, b];
}

/* The editor's leaf tokens between from and to (whole lines), as markTokens reads them. */
function tokensIn(syntaxTree, state, from, to) {
  const out = [];
  syntaxTree(state).iterate({
    from, to,
    enter: (n) => {
      if (n.from >= n.to || n.name === 'Document' || n.name.startsWith('HyperMD-')) return;
      out.push({ from: n.from, to: n.to, name: n.name, text: n.to - n.from <= 2 ? state.sliceDoc(n.from, n.to) : '' });
    },
  });
  return out;
}

/* The CodeMirror extension, from the editor's own CodeMirror (cm, see codemirror() in obsidian.js). */
function formattingMarksExtension(plugin, cm) {
  const { ViewPlugin, Decoration, keymap } = cm.view;
  const { Prec, RangeSetBuilder, EditorSelection, EditorState, StateEffect } = cm.state;
  const { syntaxTree } = cm.language;
  const refresh = StateEffect.define();
  plugin.marksRefreshEffect = refresh;
  plugin.marksEditorOf = (el) => cm.view.EditorView.findFromDOM(el);
  /* An empty span where the marks were, as Obsidian's own Live Preview draws a hidden mark: the browser then has a real
     edge on each side, so a cursor (and an input method's composition) before a closing mark stays before it. */
  class HiddenMark extends cm.view.WidgetType {
    eq() { return true; }
    toDOM(view) { const el = view.dom.ownerDocument.createElement('span'); el.className = 'icor-hidden-mark'; return el; }
    ignoreEvent() { return false; }
  }
  const hide = Decoration.replace({ widget: new HiddenMark() });

  const livePreview = (state) => {
    try { return !!editorLivePreviewField && state.field(editorLivePreviewField, false) === true; } catch { return false; }
  };
  const pathOf = (state) => {
    let info = null;
    try { info = editorInfoField ? state.field(editorInfoField, false) : null; } catch { info = null; }
    const file = (info && info.file) || plugin.app.workspace.getActiveFile();
    return file ? file.path : '';
  };
  const active = (state) => plugin.settings.hideMarks !== false && livePreview(state) && !plugin.marksShownIn(pathOf(state));
  const lineMarks = (state, from, to) => markTokens(tokensIn(syntaxTree, state, state.doc.lineAt(from).from, state.doc.lineAt(to).to));

  const hider = ViewPlugin.fromClass(class {
    constructor(view) {
      this.on = active(view.state);
      this.decorations = this.build(view);
    }

    update(u) {
      const on = active(u.state);
      const asked = u.transactions.some((tr) => tr.effects.some((e) => e.is(refresh)));
      /* While an input method composes, the hidden runs only follow the text (rule 4 above). */
      if ((u.view.composing || u.view.compositionStarted) && !asked) {
        if (u.docChanged) this.decorations = this.decorations.map(u.changes);
        this.stale = true;
        return;
      }
      if (this.stale || on !== this.on || asked || u.docChanged || u.viewportChanged || u.selectionSet || syntaxTree(u.startState) !== syntaxTree(u.state)) {
        this.on = on;
        this.stale = false;
        this.decorations = this.build(u.view);
      }
    }

    build(view) {
      if (!this.on) return Decoration.none;
      const b = new RangeSetBuilder();
      const heads = view.state.selection.ranges.map((r) => r.head);
      let last = -1;
      for (const { from, to } of view.visibleRanges) {
        for (const r of visibleRuns(hiddenRanges(lineMarks(view.state, from, to)), heads)) {
          if (r.from < last) continue;
          b.add(r.from, r.to, hide);
          last = r.to;
        }
      }
      return b.finish();
    }
  }, { decorations: (p) => p.decorations });

  /* Step over a hidden mark at the cursor, then let the key's own command run (return false). */
  const stepOver = (forward, extend) => (view) => {
    const st = view.state;
    if (!active(st)) return false;
    let moved = false;
    const ranges = st.selection.ranges.map((r) => {
      if (!extend && !r.empty) return r;
      const p = hopFrom(hiddenRanges(lineMarks(st, r.head, r.head)), r.head, forward);
      if (p === r.head) return r;
      moved = true;
      return extend ? EditorSelection.range(r.anchor, p) : EditorSelection.cursor(p);
    });
    if (moved) view.dispatch({ selection: EditorSelection.create(ranges, st.selection.mainIndex) });
    return false;
  };
  const keys = [];
  for (const [k, fwd] of [['ArrowLeft', false], ['ArrowRight', true]]) {
    for (const mod of ['', 'Alt-', 'Ctrl-']) {
      keys.push({ key: `${mod}${k}`, run: stepOver(fwd, false) }, { key: `Shift-${mod}${k}`, run: stepOver(fwd, true) });
    }
  }
  for (const [k, fwd] of [['Backspace', false], ['Delete', true]]) {
    for (const mod of ['', 'Alt-', 'Ctrl-']) keys.push({ key: `${mod}${k}`, run: stepOver(fwd, false) });
  }

  /* A deletion that empties a pair takes the pair along, in the same transaction (one undo). */
  const pairs = EditorState.transactionFilter.of((tr) => {
    if (!tr.docChanged || !(tr.isUserEvent('delete') || tr.isUserEvent('cut'))) return tr;
    const st = tr.startState;
    if (!active(st)) return tr;
    const extra = [];
    let cursor = null;
    tr.changes.iterChanges((fromA, toA, fromB, toB, inserted) => {
      if (inserted.length || fromA === toA) return;
      const wider = emptyPair(lineMarks(st, fromA, toA), fromA, toA);
      if (!wider) return;
      const a = tr.changes.mapPos(wider[0], -1), b = tr.changes.mapPos(wider[1], 1);
      extra.push({ from: a, to: fromB }, { from: fromB, to: b });
      if (cursor === null) cursor = a;
    });
    if (!extra.length) return tr;
    const spec = { changes: extra.filter((c) => c.to > c.from), sequential: true };
    if (cursor !== null && st.selection.ranges.length === 1) spec.selection = EditorSelection.cursor(cursor);
    return [tr, spec];
  });

  return [hider, Prec.highest(keymap.of(keys)), pairs];
}

const MARKS_METHODS = {
  /* onload: the extension (it reads the setting on every update, so it is registered once) and the command. */
  startMarks() {
    this.marksShown = new Set();
    /* registered at once and filled when CodeMirror is there: Obsidian reads the array again on updateOptions() */
    const extension = [];
    if (typeof this.registerEditorExtension === 'function') this.registerEditorExtension(extension);
    this.marksReady = codemirror().then((cm) => {
      if (!cm || this.marksUnloaded) return false;
      extension.push(formattingMarksExtension(this, cm));
      if (this.app.workspace && typeof this.app.workspace.updateOptions === 'function') this.app.workspace.updateOptions();
      return true;
    });
    if (typeof this.register === 'function') this.register(() => { this.marksUnloaded = true; });
    /* No default key (Obsidian's guidelines); ⌥⌘/ is free in Obsidian and every ICOR plugin, for whoever wants one. */
    this.addCommand({
      id: MARKS_COMMAND, name: 'Show formatting marks', icon: 'pilcrow',
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(MarkdownView);
        if (this.settings.hideMarks === false || !view || !view.file) return false;
        if (!checking) this.toggleMarksIn(view.file.path);
        return true;
      },
    });
  },

  marksShownIn(path) {
    return !!(this.marksShown && path && this.marksShown.has(path));
  },

  /* The command: the marks in this note shown, or hidden again. */
  toggleMarksIn(path) {
    const shown = !this.marksShown.has(path);
    if (shown) this.marksShown.add(path); else this.marksShown.delete(path);
    this.refreshMarks();
    new Notice(shown ? 'Formatting marks shown in this note' : 'Formatting marks hidden again', 2000);
  },

  /* Every open editor draws its marks again (the setting or the command changed), the table cells' own editors too. */
  refreshMarks() {
    const effect = this.marksRefreshEffect, find = this.marksEditorOf;
    if (!effect || !find) return;
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (!(leaf.view instanceof MarkdownView) || !leaf.view.containerEl) return;
      for (const el of Array.from(leaf.view.containerEl.querySelectorAll('.cm-editor'))) {
        const cmView = find(el);
        if (cmView && typeof cmView.dispatch === 'function') cmView.dispatch({ effects: effect.of(null) });
      }
    });
  },
};

export { MARKS_COMMAND, markTokens, hiddenRanges, visibleRuns, hopFrom, emptyPair, formattingMarksExtension, MARKS_METHODS };
