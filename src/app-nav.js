/* ICOR Interface: The App navigation (1.8.0, ICOR-67): its view id, events, tools, the ribbon rule, first run, moving and signatures. Pure parts.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { RIBBON_BOTTOM_KEYS } from './explorer.js';
import { pluginOfKey, ribbonPlan } from './ribbon.js';

/* ------------------------------------------------------------ the App navigation --
   1.8.0 (ICOR-67; 5 Dec 2026: "add another tab to have the app navigation there, to navigate the ICOR for Life
   setup as it is meant to be ... maybe just move the ribbon into this new main tab"). A view of this plugin's own in the
   left sidebar, a tab beside Files (Plugin.registerView, workspace.getLeftLeaf): nothing of Obsidian is patched,
   replaced or moved, so the tab drags, closes, pops out and is saved with the workspace like the Outline or Backlinks.

   Three groups of places in the ICOR method's order, split by space alone (no stage words): Home, Today, Inbox,
   Journal, Planner; My Life (Goals, Projects, Topics, Habits, Key Elements), Notes, Contacts, Sources; Workbench (1.8.6:
   no ICOR Agents group; its bots live in its own Bots tab, its ribbon icon is a tool). Then Tools: every other icon of Obsidian's ribbon, read live, the pinned ones first and the
   rest folded under "N more". At the foot, myICOR (ICOR Connect's row). A place that is a ribbon item too (today's note,
   Focus, the journal, the Planner, myICOR) is drawn once, as its place; New object is the + beside Search,
   the quick switcher is Search.

   Other ICOR plugins add their counts, bots and pages through the nav contract (ICOR kit 1.5.0, IcorKit.navItemOf):
   checked, and when a plugin has none its ribbon item is the row. No plugin depends on another.

   The ribbon: while the person chose "Ribbon lives in App navigation", the left sidebar is open and this view is its
   shown tab, the body class icor-an-ribbon hides the ribbon (styles.css); fold the sidebar, show another tab or close
   this one and the ribbon is back at once. The class goes with the plugin. Obsidian's own Show ribbon is never written.
   Pure parts first, for the tests. */
const APP_NAV_VIEW = 'icor-app-nav';
const NAV_EVENT = 'icor:nav-changed';
const APP_NAV_RIBBON_CLASS = 'icor-an-ribbon';
const APP_NAV_SEEN = 'appNavSeen';
/* Ribbon items that are a place (drawn once, as the place) or the field and button at the top. */
const NAV_PLACE_KEYS = { "daily-notes:Open today's daily note": 'today', 'switcher:Open quick switcher': 'search', 'icor-for-life-objects:New object': 'new' };
const NAV_PLACE_PLUGINS = { 'icor-for-life-focus': 'home', 'icor-for-life-journal': 'journal', 'icor-for-life-planner': 'planner', 'icor-for-life-connect': 'myicor' };
function navPlaceOf(id) {
  if (NAV_PLACE_KEYS[id]) return NAV_PLACE_KEYS[id];
  const p = pluginOfKey(id);
  return (p && NAV_PLACE_PLUGINS[p]) || null;
}

/* Tools: the ribbon's items that are not places, in the ribbon's own plan (ribbonPlan): the pinned ones in their order,
   then the rest (ICOR's, other plugins', Obsidian's own last). Hidden icons, icons of a plugin that is off, the file
   tree's own two tools (they belong to Files) and rows the person hid from the navigation are left out. */
function navTools(items, pinned, opts = {}) {
  const plan = ribbonPlan(items, pinned, opts);
  const hidden = Array.isArray(opts.hidden) ? opts.hidden : [];
  const pins = [], more = [];
  items.forEach((it, i) => {
    const p = plan[i];
    if (!p || p.group === 'home' || navPlaceOf(it.id) || RIBBON_BOTTOM_KEYS.includes(it.id) || hidden.includes(it.id)) return;
    (p.group === 'pinned' ? pins : more).push({ id: it.id, title: it.title, icon: it.icon, order: p.order, family: p.family || 'icor' });
  });
  const byOrder = (a, b) => a.order - b.order;
  return { pins: pins.sort(byOrder), more: more.sort(byOrder) };
}

/* Whether the ribbon is hidden now (decision A2 and the safety rules A4): never on a phone, never when the ribbon's
   items could not be read, never while the sidebar is folded, shows another tab, or the App navigation is closed. */
function navHidesRibbon(s) {
  return !!(s && s.enabled && s.ribbonInNav && s.readable && s.open && s.shown && !s.collapsed && !s.mobile);
}

/* What the plugin keeps about the App navigation, on load. `saved` is data.json as read (null: a new install), `icor`
   whether the vault is an ICOR vault. A new ICOR vault: the navigation on, the ribbon in it, no card. An update (saved
   settings without APP_NAV_SEEN): the navigation added and shown once, the ribbon stays, one card offers to hide it.
   A plain vault: nothing until the person turns it on. Returns the patch and whether to open the tab now. Pure. */
function appNavFirstRun(saved, icor) {
  if (saved && saved[APP_NAV_SEEN]) return { patch: {}, open: false };
  const now = { [APP_NAV_SEEN]: '1.8.0' };
  if (!icor) return { patch: Object.assign(now, { appNav: !!(saved && saved.appNav) }), open: false };
  if (!saved) return { patch: Object.assign(now, { appNav: true, ribbonInNav: true, showRibbon: true, appNavOffer: 'done' }), open: true };
  /* a ribbon the member had switched off ("Left ribbon: Off") is a ribbon that lives in the navigation now: one switch
     decides from here on (navHidesRibbon), so a folded sidebar still gets its rail, and no card offers what is done */
  const hidden = saved.ribbonInNav === true || saved.showRibbon === false;
  return { patch: Object.assign(now, { appNav: true, ribbonInNav: hidden, showRibbon: true, appNavOffer: hidden ? 'done' : 'pending' }), open: true };
}

/* "Fri 4": Today's meta, in the words Obsidian's English interface uses. */
const NAV_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const navDayMeta = (d) => `${NAV_DAYS[d.getDay()]} ${d.getDate()}`;
/* Today as YYYY-MM-DD, local time. Pure but for the clock. */
function navToday(d) {
  const t = d && typeof d.getFullYear === 'function' ? d : new Date();   // a Date from another window (a pop-out, a test's realm) too
  const pad = (n) => String(n).padStart(2, '0');
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
}
/* The link target inside a property: "[[a.svg]]", "[[a.svg|b]]", "a.svg" give "a.svg" (ICOR Handwriting's ink_file). Pure. */
function navLinkTarget(v) {
  const x = Array.isArray(v) ? v[0] : v;
  if (typeof x !== 'string' || !x.trim()) return null;
  const m = /^\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/.exec(x.trim());
  return ((m ? m[1] : x) || '').trim() || null;
}

/* Keyboard: the row the arrow keys land on, among `rows` ({ key, level, fold, parent }), from index `at`. */
function navMove(rows, at, key) {
  const n = rows.length;
  if (!n) return -1;
  if (key === 'ArrowDown') return Math.min(n - 1, at + 1);
  if (key === 'ArrowUp') return Math.max(0, at - 1);
  if (key === 'Home') return 0;
  if (key === 'End') return n - 1;
  return at;
}
/* The next row whose name starts with `ch`, after `at`, wrapping. */
function navLetter(rows, at, ch) {
  const c = String(ch || '').toLowerCase();
  if (!c) return -1;
  for (let k = 1; k <= rows.length; k++) {
    const i = (at + k) % rows.length;
    if (String(rows[i].label || '').toLowerCase().startsWith(c)) return i;
  }
  return -1;
}

/* The myICOR row's dot and the bots' states share the window's one marker (decision A14): Connect's refused sign-in
   first (something broke), else the first bot that needs you; any other needs-you shows as a filled text-2 dot. Pure:
   returns the bot ids that wear the marker (at most one) and whether the myICOR dot does. */
function navMarkers(connectDot, bots) {
  if (connectDot === 'marker') return { myicor: true, bot: null };
  const first = (Array.isArray(bots) ? bots : []).find((b) => b && b.state === 'needs-you');
  return { myicor: false, bot: first ? first.id : null };
}

/* 1.8.6 (ICOR-73; 5 Dec: "remove the AI list from the navigation page, we want it only as separate tab as we had it
   already. otherwise we need to double manage those things"): the bots, their sessions and the group rooms are no longer
   drawn here. They live in ICOR Agents' own Bots tab (a left-sidebar tab of its own), and ICOR Agents' ribbon icon is an
   ordinary tool. The nav contract's chat fields (children[].sessions, rooms, faceIcon, faceSrc) are still read, for which
   session is in front, and harmless; the navigation spends the window's one marker only for myICOR's refused sign-in, so
   ICOR Agents' own tab wears it when a session needs you. */
/* Whether any row of a tree wears the marker (the navigation spends the window's one marker). Pure. */
function navHasMarker(rows) {
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r) continue;
    if (r.marker) return true;
    if (r.children && r.open && navHasMarker(r.children)) return true;
  }
  return false;
}

/* 1.8.2 (5 Dec: "navigation is broken. either a big delay before page opens or nothing happens at all"). A click is
   a press and a release on the same element. The navigation redrew its whole tree on every workspace event, and pressing
   a row makes the sidebar the active leaf (an active-leaf-change): 40 ms later the row under the pointer was a new
   element, so a click held longer than that (a person's click is 80 to 150 ms) was a press on one row and a release on
   another, and nothing opened. Now a redraw happens only when what the navigation shows changed (navSignature), the
   place you are in moves the soft fill without a redraw, no redraw happens while a pointer is down in the navigation,
   and the redraws are throttled, never starved (navThrottle; since 1.14.0 one per animation frame, navFrames). */

/* What the navigation shows, as two strings: `struct` (every row and what it says, in order) and `active` (the row of
   the place you are in). The same struct is the same tree: nothing to draw.
   1.14.0 (ICOR-83): also `layout` (which rows there are and where: their keys, levels and groups, the card, the search
   key, the + button) and `rows` (each drawn row: its key, its `shape`, everything it shows but its count, and its
   `meta` and `metaLabel`), so a tree whose layout is the same is changed row by row: a count that moved changes one
   number, never the tree. Pure. */
function navSignature(m) {
  const out = [];
  const layout = [];
  const rows = [];
  const row = (r, level) => {
    if (!r) return;
    const kids = r.children && r.open ? r.children : [];
    const shape = [level, r.key, r.kind || '', r.label || '', r.icon || '', r.face || '', r.faceIcon || '', r.faceSrc || '', r.mark ? 1 : 0, r.metaFolded ? 1 : 0,
      r.state || '', r.slot || '', r.marker ? 1 : 0, r.dot || '', r.title || '', r.action ? r.action.label : '', r.children === undefined || r.children === null ? '-' : (r.open ? 'open' : 'shut') + r.children.length].join('\u0001');
    const meta = r.meta || '', metaLabel = r.metaLabel || '';
    out.push([shape, meta, metaLabel].join('\u0001'));
    layout.push(`${level}\u0001${r.key}`);
    rows.push({ key: r.key, shape, meta, metaLabel });
    for (const c of kids) row(c, level + 1);
  };
  let active = null;
  const find = (r) => { if (!r || active) return; if (r.active) active = r.key; for (const c of (r.children && r.open ? r.children : [])) find(c); };
  for (const g of (m && m.groups) || []) {
    if (!g.rows.length && !g.label) continue;
    out.push('group'); layout.push('group');
    if (g.label) row(g.label, 0);
    for (const r of g.rows) { row(r, 0); find(r); }
  }
  if (m && m.foot) { out.push('foot'); layout.push('foot'); row(m.foot, 0); find(m.foot); }
  const tail = [`offer:${m && m.offer ? 1 : 0}`, `keys:${m && m.searchKeys ? m.searchKeys.join('') : ''}`, `new:${m && m.canNew ? 1 : 0}`];
  out.push(...tail); layout.push(...tail);
  return { struct: out.join('\u0002'), active, layout: layout.join('\u0002'), rows };
}

/* Every row of the model by its key (children included), so a click runs the row as the model has it now. Pure. */
function navRowsByKey(m) {
  const map = new Map();
  const add = (r) => { if (!r) return; map.set(r.key, r); for (const c of r.children || []) add(Object.assign({ parent: r.key }, c)); };
  for (const g of (m && m.groups) || []) { if (g.label) add(g.label); for (const r of g.rows) add(r); }
  if (m && m.foot) add(m.foot);
  return map;
}

/* The redraws (1.14.0, ICOR-83): at most one per animation frame, however many asked, and never starved by a stream
   of events (a sync, a bot that works); held while a pointer is down in the navigation and run once when it comes up
   (1.8.2: the row you press stays the row you release on). A window that paints no frames (behind others, hidden)
   still draws, `late` ms after the first ask. request(ms) with more than a frame's worth asks for a second look after
   that long (a view that sets its file a moment after it is shown): one waits at a time, the earliest.
   Up to 1.13 this was a timer (40 ms after an event, 120 ms between draws).
   `o`: { run, frame(cb) → id, cancelFrame(id), setTimeout, clearTimeout, late }. */
const NAV_FRAME_MS = 50;
function navFrames(o) {
  const late = typeof o.late === 'number' ? o.late : 250;
  let frame = null, timer = null, later = null, held = false, pending = false;
  const clear = () => {
    if (frame !== null && typeof o.cancelFrame === 'function') o.cancelFrame(frame);
    if (timer !== null) o.clearTimeout(timer);
    frame = null; timer = null;
  };
  const fire = () => {
    if (frame === null && timer === null) return;
    clear();
    if (held) { pending = true; return; }
    o.run();
  };
  const ask = () => {
    if (held) { pending = true; return; }
    if (frame !== null || timer !== null) return;
    timer = o.setTimeout(fire, late);
    frame = typeof o.frame === 'function' ? o.frame(fire) : null;
  };
  const t = {
    request(ms) {
      if (typeof ms === 'number' && ms > NAV_FRAME_MS) {
        if (later === null) later = o.setTimeout(() => { later = null; ask(); }, ms);
        return;
      }
      ask();
    },
    hold() { held = true; },
    release() { if (!held) return; held = false; if (pending) { pending = false; ask(); } },
    get held() { return held; },
    get waiting() { return frame !== null || timer !== null || later !== null || pending; },
    cancel() { clear(); if (later !== null) o.clearTimeout(later); later = null; pending = false; },
  };
  return t;
}

/* A plugin's generation counter, when its API has one (ICOR Planner 1.25.0: api.generation(), a number that moves
   whenever anything the API answers may have changed): a function or a plain value, a number or a string. null when
   the plugin has none, or it throws. Pure. */
function navGenerationOf(api) {
  try {
    const g = api ? api.generation : undefined;
    const v = typeof g === 'function' ? g.call(api) : g;
    if (typeof v === 'number') return Number.isFinite(v) ? v : null;
    return typeof v === 'string' && v ? v : null;
  } catch (e) { return null; }
}

/* The plugins' nav items, each asked once and kept (1.14.0, ICOR-83; up to 1.13 every draw of the navigation asked
   every plugin again, the Planner twice, and at 20,000 notes one answer cost 100 to 270 ms). An answer is kept until
   its plugin says it changed: the nav contract's navChanged (stale(id)), or the plugin's generation counter moved, or
   the plugin's API is another object (the plugin was loaded again), or the day turned (a count for "today").
   minute(): an answer that was quick to give and has no generation counter is asked again (myICOR's "Synced 2 min
   ago" has no event of its own); one that was slow twice in a row is kept until its plugin speaks, or the safety net
   asks (check(), every few minutes, in idle time).
   `o`: { ask(id, place) → item, api(id) → the plugin's api or null, day() → 'YYYY-MM-DD', now() → ms, cheap: ms }. */
function navItemKeeper(o) {
  const kept = new Map();
  const cheap = typeof o.cheap === 'number' ? o.cheap : 4;
  const keyOf = (id, place) => `${id}\u0001${place === undefined || place === null ? '' : place}`;
  const k = {
    asks: 0,
    get(id, place) {
      const api = o.api(id);
      if (!api) { kept.delete(keyOf(id, place)); return null; }
      const gen = navGenerationOf(api);
      const day = o.day();
      const key = keyOf(id, place);
      const had = kept.get(key);
      if (had && !had.stale && had.api === api && had.gen === gen && had.day === day) return had.item;
      const t0 = o.now();
      let item = null;
      try { item = o.ask(id, place); } catch (e) { item = null; }
      k.asks += 1;
      /* the generation as it is after the answer (a plugin that builds its index on the first ask moves it then) */
      const ms = o.now() - t0;
      kept.set(key, { id, place, api, gen: navGenerationOf(api), day, item, ms, slow: ms < cheap ? 0 : ((had && had.api === api && had.slow) || 0) + 1, stale: false });
      return item;
    },
    /* a plugin said navChanged: its answers are asked again at the next draw; with no id, every plugin's */
    stale(id) { for (const [key, e] of kept) if (typeof id !== 'string' || !id || key.startsWith(`${id}\u0001`)) e.stale = true; },
    /* slow twice in a row before it is left alone: one slow answer (a cold start, a busy moment) is no measure */
    minute() { let n = 0; for (const e of kept.values()) if (e.gen === null && e.slow < 2 && !e.stale) { e.stale = true; n += 1; } return n; },
    /* the safety net (navReconcile, in idle time): every kept answer asked again and replaced; says how many said
       something else than what was kept (a plugin whose change never reached the navigation) */
    check() {
      let n = 0;
      const said = (x) => (x ? [x.meta || '', x.metaLabel || '', x.state || '', x.dot || '', Array.isArray(x.children) ? x.children.map((c) => `${c.id}\u0001${c.label}\u0001${c.state || ''}`).join('\u0002') : ''].join('\u0003') : null);
      for (const [key, e] of [...kept]) {
        const api = o.api(e.id);
        if (!api) { kept.delete(key); continue; }
        const stale = e.stale || e.api !== api;
        const t0 = o.now();
        let item = null;
        try { item = o.ask(e.id, e.place); } catch (x) { item = null; }
        k.asks += 1;
        if (!stale && said(item) !== said(e.item)) n += 1;
        const ms = o.now() - t0;
        kept.set(key, { id: e.id, place: e.place, api, gen: navGenerationOf(api), day: o.day(), item, ms, slow: ms < cheap ? 0 : (e.slow || 0) + 1, stale: false });
      }
      return n;
    },
    clear() { kept.clear(); },
    get size() { return kept.size; },
  };
  return k;
}

export {
  APP_NAV_VIEW, NAV_EVENT, APP_NAV_RIBBON_CLASS, navPlaceOf, navTools, navHidesRibbon, appNavFirstRun, navDayMeta,
  navToday, navLinkTarget, navMove, navLetter, navMarkers, navHasMarker, navSignature, navRowsByKey, navFrames, navGenerationOf,
  navItemKeeper
};
