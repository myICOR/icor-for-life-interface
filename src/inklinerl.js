/* ICOR Interface: INKLINERL (1.7.0): the dense navigation, the quick bar, menu keys, the myICOR mark, group gaps and hotkey caps.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

/* ------------------------------------------------------------ INKLINERL (1.7.0) --
   4 Dec 2026, after the Linear study: "update … the interface plugin with this final design you've created in
   the mockups". Interface integrates with Obsidian's own palette, switcher and file menu: it never opens a palette of
   its own, never takes a key and never reorders what Obsidian lists (its keyboard and its choices stay Obsidian's). It
   adds what the theme cannot: group heads, the plugin's name and the note's folder as quiet meta, a type glyph, and the
   keys that already do the same thing. Pure where it can be, for the tests. */
const NAV_DENSE_CLASS = 'icor-nav-dense';
const QUICK_BAR_CLASS = 'icor-k-bar';
const MENU_KEYS_CLASS = 'icor-menu-keys';
const NAV_HEAD_CLASS = 'icor-nav-head';
/* 1.7.2 (5 Dec: "use our assymetric infinite myICOR logo not this generic infinite symbol"): the myICOR mark, the
   closed figure-eight with the small left loop and the large right loop, drawn from the brand's one source
   (inkline-design brand/source/myicor-logo-orange-on-ink.svg, which #ik-logo and every icon are made from): its centre
   line moved into a box that is exactly the drawn mark (240 wide, the line 20, so 16 px wide carries lucide's 2-in-24
   weight, as the folder icons below it), and re-smoothed from every third of its 96 anchors to 32 curves. It differs
   from the full drawing by 0.05 percent of its width at most: no pixel at 16, 20, 24 or 48 px. The line is currentColor:
   the logo never takes the marker (INKLINE rule 1; the shell's brand mark is drawn in the text colour). Built with
   createElementNS, never from an HTML string; no file, font or network. */
const MYICOR_MARK = {
  viewBox: '0 0 240 155.5',
  stroke: 20,
  d: 'M10 75.4C9.9 82.5 10.7 90.8 12.1 97.3C13.6 103.8 16 110.1 18.8 114.4C21.5 118.8 25.1 121.8 28.6 123.5C32.2 125.1 36.2 125.2 40.2 124.3C44.3 123.5 48.4 121.4 52.8 118.5C57.2 115.6 61.7 111.8 66.8 107.1C71.9 102.3 77.3 96.6 83.5 90.2C89.7 83.7 96.6 76.1 103.9 68.6C111.2 61.2 119.4 52.7 127.4 45.5C135.5 38.3 144.1 30.8 152.1 25.4C160.1 20 168.2 15.4 175.3 12.9C182.5 10.4 189.2 9.5 195.1 10.3C200.9 11.1 206.1 13.8 210.5 17.6C214.9 21.5 218.5 27 221.4 33.2C224.3 39.4 226.5 46.9 227.9 54.6C229.4 62.2 230.1 70.8 230 78.8C229.9 86.9 229.1 95.4 227.6 102.9C226.1 110.4 223.8 117.7 220.8 123.6C217.9 129.5 214.3 134.8 210 138.4C205.7 142 200.7 144.5 195 145.2C189.3 146 182.9 145.2 175.9 142.9C169 140.5 161.2 136.3 153.4 131.1C145.6 125.9 137.1 118.8 129.1 111.7C121.1 104.6 112.8 96.1 105.4 88.5C97.9 80.9 90.7 72.9 84.3 66.3C77.9 59.6 72.1 53.5 66.8 48.6C61.5 43.8 56.9 39.9 52.5 37C48 34.1 44 32.1 40.1 31.2C36.2 30.2 32.5 30.1 29.1 31.4C25.6 32.7 22.3 35.1 19.6 38.9C16.8 42.8 14.3 48.2 12.7 54.3C11.2 60.4 10.1 68.2 10 75.4Z',
};
/* The mark as an inline <svg> appended to parent; null when its document cannot make SVG. */
function drawMyIcorMark(parent) {
  const doc = parent && parent.ownerDocument;
  if (!doc || typeof doc.createElementNS !== 'function') return null;
  const NS = 'http://www.w3.org/2000/svg';
  const svg = doc.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', MYICOR_MARK.viewBox);
  svg.setAttribute('fill', 'none');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  svg.setAttribute('class', 'icor-myicor-mark');
  const path = doc.createElementNS(NS, 'path');
  path.setAttribute('d', MYICOR_MARK.d);
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', String(MYICOR_MARK.stroke));
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(path);
  parent.appendChild(svg);
  return svg;
}
const GROUP_GAP_ATTR = 'data-icor-group-gap';
/* 1.7.0's stage names (1.7.2 takes any left behind off). */
const STAGE_HEAD_ATTR = 'data-icor-stage-head';
const STAGE_TRAIL_ATTR = 'data-icor-stage-trail';
const NAV_STYLES = [['dense', 'Dense'], ['rooms', 'Rooms']];
const QUICK_HEADS = { recent: 'Recent', commands: 'Commands', notes: 'Notes', create: 'Create' };

/* The groups of the left navigation (1.7.2, 5 Dec, on the dense tree: "those sections make no sense. but spacing
   it does. input is missing"): no stage names any more, one gap between the groups. `rows` are the top-level rows in
   the order the tree shows them, each { path, stage, file } (stage a key or null; file true for a loose file such as
   AboutMe). The first row of each stage gets a gap, the first stage too ('first': under the navigation head, the same
   gap as between the others); a folder of a stage already shown further up (10 Files, 11 Databases under 09 AI) gets
   none and is a "trail": it sits in the group above, its icon quiet; the loose files after the folders are a group of
   their own ('loose'). A row with no stage before any stage (_System, when shown) stays where the tree starts.
   Returns path -> { gap: null | 'first' | 'stage' | 'loose', trail }. */
function groupGaps(rows) {
  const out = new Map();
  const seen = new Set();
  let group = null, loose = false;
  for (const r of rows) {
    if (!r || !r.path) continue;
    if (!r.stage) {
      const gap = seen.size && !loose ? 'loose' : null;
      if (seen.size) loose = true;
      out.set(r.path, { gap, trail: false });
      continue;
    }
    loose = false;
    if (!seen.has(r.stage)) {
      out.set(r.path, { gap: seen.size ? 'stage' : 'first', trail: false });
      seen.add(r.stage);
      group = r.stage;
    } else out.set(r.path, { gap: null, trail: r.stage !== group });
  }
  return out;
}

/* 1.7.1 (ICOR-62): is the indent Obsidian wrote on the top-level rows stale? Obsidian measures a row's
   padding-inline-start once and writes it back inline with !important, so a row measured before the dense rule applied
   keeps the old indent until something measures it again. `inline` is each top-level row's written
   padding-inline-start ('' when Obsidian wrote none), `want` the indent the stylesheet gives (px, or null when the
   dense navigation is off: then nothing is checked). Returns the rows' written indents as one key when any differs
   from `want`, else ''. The key lets the caller ask once per stale state, never in a loop. */
function indentStale(inline, want) {
  if (typeof want !== 'number' || !Number.isFinite(want) || !Array.isArray(inline)) return '';
  const written = inline.map((v) => String(v == null ? '' : v).trim());
  const off = written.some((v) => v !== '' && parseFloat(v) !== want);
  return off ? `${want}|${written.join(',')}` : '';
}

/* A switcher row's path as a folder word: the nearest folder that is not a date part, without its sort prefix
   ("03 My Life/Projects" -> "Projects", "01 Daily Notes/2026/12" -> "Daily Notes"). The vault's top level: "". */
function folderWord(folderPath) {
  const parts = String(folderPath || '').split('/').filter(Boolean);
  for (let i = parts.length - 1; i >= 0; i--) {
    if (/^\d+$/.test(parts[i])) continue;
    return parts[i].replace(/^\d{2}\s+/, '');
  }
  return '';
}

/* Where each group head goes in a list Obsidian has already ordered: before the first row, the head of its group; then
   a head wherever the group changes from the one above, but each group named once (a group that comes back is not
   named again: Obsidian's order wins over our grouping). `groups` is one key per row. Returns [{ at, key }]. */
function groupHeads(groups) {
  const out = [];
  const named = new Set();
  let prev = null;
  groups.forEach((g, i) => {
    if (!g || g === prev) { prev = g || prev; return; }
    if (!named.has(g)) { out.push({ at: i, key: g }); named.add(g); }
    prev = g;
  });
  return out;
}

/* "Recent" is a group only while it leads the list: a recent row further down, after one that is not, belongs to the
   group around it (Obsidian ranks by the query; a Recent head in the middle would name rows that are not recent). */
function recentLeads(groups, base) {
  let lead = true;
  return groups.map((g) => {
    if (g !== 'recent') { if (g !== 'create') lead = false; return g; }
    return lead ? g : base;
  });
}

/* A hotkey as quiet caps: { modifiers: ['Mod', 'Shift'], key: 'F2' } -> ['⌘', '⇧', 'F2'] on a Mac, ['Ctrl', 'Shift', 'F2']
   elsewhere, in the order Obsidian prints its own keys (⌘ ⌥ ↵ in the switcher's foot). */
function hotkeyCaps(hk, mac) {
  if (!hk || typeof hk.key !== 'string' || !hk.key) return null;
  const mods = Array.isArray(hk.modifiers) ? hk.modifiers : [];
  const has = (m) => mods.includes(m);
  const caps = [];
  if (mac) {
    if (has('Mod') || has('Meta')) caps.push('⌘');
    if (has('Ctrl')) caps.push('⌃');
    if (has('Alt')) caps.push('⌥');
    if (has('Shift')) caps.push('⇧');
  } else {
    if (has('Mod') || has('Ctrl')) caps.push('Ctrl');
    if (has('Meta')) caps.push('Win');
    if (has('Alt')) caps.push('Alt');
    if (has('Shift')) caps.push('Shift');
  }
  const named = { ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Enter: '↵', Backspace: '⌫', Delete: 'Del', Escape: 'esc', ' ': 'Space' };
  caps.push(named[hk.key] || (hk.key.length === 1 ? hk.key.toUpperCase() : hk.key));
  return caps;
}

/* The file menu's keys: an item's title (Obsidian's English words) -> what does the same thing. A command is shown only
   with the hotkey it has in this vault (none: no key); a click is Obsidian's own modifier click in the file tree. */
const MENU_KEYS = [
  { title: 'Open in new tab', click: ['Mod'] },
  { title: 'Open to the right', click: ['Mod', 'Alt'] },
  { title: 'Open in new window', click: ['Mod', 'Alt', 'Shift'] },
  { title: 'Rename...', command: 'workspace:edit-file-title' },
  { title: 'Rename…', command: 'workspace:edit-file-title' },
  { title: 'Delete', command: 'app:delete-file' },
  { title: 'Move file to...', command: 'file-explorer:move-file' },
  { title: 'Move file to…', command: 'file-explorer:move-file' },
  { title: 'Bookmark...', command: 'bookmarks:bookmark-current-view' },
  { title: 'Bookmark…', command: 'bookmarks:bookmark-current-view' },
  { title: 'Make a copy', command: 'file-explorer:duplicate-file' },
];
function menuKeyFor(title, hotkeyOf, mac) {
  const t = String(title || '').trim();
  const spec = MENU_KEYS.find((k) => k.title === t);
  if (!spec) return null;
  if (spec.click) {
    const caps = hotkeyCaps({ modifiers: spec.click, key: 'x' }, mac);
    return caps ? caps.slice(0, -1).concat(mac ? 'click' : 'Click') : null;
  }
  const hk = typeof hotkeyOf === 'function' ? hotkeyOf(spec.command) : null;
  return hk ? hotkeyCaps(hk, mac) : null;
}

export {
  NAV_DENSE_CLASS, QUICK_BAR_CLASS, MENU_KEYS_CLASS, NAV_HEAD_CLASS, MYICOR_MARK, drawMyIcorMark, GROUP_GAP_ATTR,
  STAGE_HEAD_ATTR, STAGE_TRAIL_ATTR, NAV_STYLES, QUICK_HEADS, groupGaps, indentStale, folderWord, groupHeads,
  recentLeads, hotkeyCaps, menuKeyFor
};
