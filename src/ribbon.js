/* ICOR Interface: The ribbon's model: pins, Home, More, Obsidian's own icons. Pure, for the tests.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { DEFAULT_SETTINGS } from './defaults.js';
import { RIBBON_BOTTOM_KEYS } from './explorer.js';

/* ------------------------------------------------------------ the ribbon's model --
   1.5.0 (2026-12-03: "P1 would easily find things like the Focus dashboard"; "move it to the top too, easy to
   access as 'home' button"). Obsidian keys each ribbon item `<plugin id>:<title>` (Plugin.addRibbonIcon), so a pin is
   that key, never the title alone: a plugin that renames its icon keeps its pin (resolvePins follows the plugin), and a
   title a member pinned before 1.5.0 is read once into its key (LEGACY_PINS). The ribbon, top to bottom: Home (ICOR
   Focus, on Today), the pinned icons in the member's order, More; inside More, ICOR's other tools, a hairline, then
   Obsidian's own icons and the file tree's two tools. Pure, for the tests. */
const RIBBON_HOME_PLUGIN = 'icor-for-life-focus';
const FOCUS_TODAY_COMMAND = 'icor-for-life-focus:open-focus-today';
/* 1.10.0: the navigation's Map row (Focus's circular map) */
const FOCUS_MAP_COMMAND = 'icor-for-life-focus:open-focus-map';
const RIBBON_HOME_PREFIX = 'Home · ';
/* 2.0.0 (8 Dec 2026): ICOR Holista AI is now ICOR Agents, and its ribbon icon's title with it. Obsidian keys an icon by
   its title, so the same icon has the key CHAT_KEY on a new install and CHAT_KEY_OLD on one whose chat is older. Each
   group here is one icon under all its keys: a pin of either key finds the icon under the other (resolvePins), and the
   pins from before 1.5.0 are recognised under either (pinsAlike). */
const CHAT_KEY = 'icor-for-life-chat:ICOR Agents';
const CHAT_KEY_OLD = 'icor-for-life-chat:Holista AI';
const SAME_ICON = [[CHAT_KEY, CHAT_KEY_OLD]];
/* Whether two keys are the same icon: equal, or in one group of SAME_ICON. */
const sameIcon = (a, b) => a === b || SAME_ICON.some((g) => g.includes(a) && g.includes(b));
/* Start here: what a member new to Obsidian needs first, in this order (Focus is Home, above them): the default pins. */
const START_HERE = DEFAULT_SETTINGS.ribbonPinned.slice();
/* The pins every member had before 1.5.0, as keys: a member still on them is offered Start here, once. */
const OLD_DEFAULT_PINS = [
  "daily-notes:Open today's daily note",
  'icor-for-life-journal:Open the journal',
  'icor-for-life-planner:Open the Planner',
  CHAT_KEY_OLD,
  'canvas:Create new canvas',
];
/* A title pinned before 1.5.0 -> its key; the earlier names of a renamed icon go to its key today. */
const LEGACY_PINS = {
  "Open today's daily note": "daily-notes:Open today's daily note",
  'Open the journal': 'icor-for-life-journal:Open the journal',
  'Open the Planner': 'icor-for-life-planner:Open the Planner',
  'AI chat': CHAT_KEY,
  'ICOR AI Chat': CHAT_KEY,
  'ICOR AI chat': CHAT_KEY,
  'Open AI chat': CHAT_KEY,
  'Holista AI': CHAT_KEY,
  'ICOR Agents': CHAT_KEY,
  'Create new canvas': 'canvas:Create new canvas',
  'Open Focus': 'icor-for-life-focus:Open Focus',
  'Open the Focus map': 'icor-for-life-focus:Open Focus',
  'New object': 'icor-for-life-objects:New object',
  'Quick capture': 'icor-for-life-scratchpad:Quick capture',
  'Open highlights panel': 'icor-for-life-pdf-annotation:Open highlights panel',
  'New handwritten note': 'icor-for-life-ink:New handwritten note',
  'Open database dashboards': 'icor-for-life-sqlite-viewer:Open database dashboards',
  'Open dashboards': 'icor-for-life-sqlite-viewer:Open database dashboards',
  Terminal: 'icor-for-life-terminal:Terminal',
  'Open myICOR dashboard': 'icor-for-life-connect:Open myICOR dashboard',
};
/* ICOR's other tools, first inside More, in this order (by plugin, or by key for a core plugin ICOR builds on). */
const ICOR_MORE_ORDER = ['canvas:Create new canvas', 'icor-for-life-canvases', 'icor-for-life-ink', 'icor-for-life-pdf-annotation', 'icor-for-life-sqlite-viewer', 'icor-for-life-terminal', 'icor-for-life-connect'];
/* 1.12.2 (m1): ribbon icons that are an Obsidian command: the Tools row and More run the command, as the palette does. */
const RIBBON_COMMANDS = Object.freeze({ 'canvas:Create new canvas': 'canvas:new-file' });
/* Core plugins whose icon is part of ICOR for Life, not "Obsidian's own" (they open the daily note and the canvas). */
const ICOR_CORE_KEYS = ["daily-notes:Open today's daily note", 'canvas:Create new canvas'];
/* Obsidian's core plugins that put an icon in the ribbon, when the host does not list its own (app.internalPlugins). */
const CORE_PLUGINS = ['switcher', 'graph', 'canvas', 'daily-notes', 'templates', 'command-palette', 'zk-prefixer', 'bases', 'random-note',
  'audio-recorder', 'slides', 'publish', 'sync', 'workspaces', 'markdown-importer', 'file-explorer', 'global-search', 'bookmarks', 'webviewer'];
/* The stage each ICOR icon wears, as the theme colours it: the light of its stage (icon and a faint hover), never a fill. */
const RIBBON_TONES = {
  'daily-notes': 'input', 'icor-for-life-scratchpad': 'input', 'icor-for-life-journal': 'input', 'icor-for-life-ink': 'input',
  'icor-for-life-objects': 'control', 'icor-for-life-pdf-annotation': 'control', 'icor-for-life-sqlite-viewer': 'control',
  canvas: 'control', 'icor-for-life-canvases': 'control', 'icor-for-life-outliner': 'control',
  'icor-for-life-planner': 'output',
  'icor-for-life-focus': 'refine', 'icor-for-life-chat': 'refine', 'icor-for-life-terminal': 'refine', 'icor-for-life-connect': 'refine',
};

const PIN_KEY = /^[a-z0-9][a-z0-9._-]*:./;
const pluginOfKey = (k) => (PIN_KEY.test(String(k)) ? String(k).slice(0, String(k).indexOf(':')) : null);
const titleOfKey = (k) => (PIN_KEY.test(String(k)) ? String(k).slice(String(k).indexOf(':') + 1) : String(k));

/* Stored pins as keys: a title from before 1.5.0 becomes its key when it is a known one, and stays a title (matched by
   title on the ribbon, then turned into the key there) when it is not. Duplicates go. */
function migratePins(list) {
  const out = [];
  for (const p of Array.isArray(list) ? list : []) {
    if (typeof p !== 'string' || !p) continue;
    const k = PIN_KEY.test(p) ? p : (LEGACY_PINS[p] || p);
    if (!out.includes(k)) out.push(k);
  }
  return out;
}
const samePins = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((k, i) => k === b[i]);
/* samePins, where a key and another key of the same icon (sameIcon) count as the same pin. */
const pinsAlike = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((k, i) => sameIcon(k, b[i]));
const sameMap = (a, b) => {
  const ka = Object.keys(a || {}).sort(), kb = Object.keys(b || {}).sort();
  return samePins(ka, kb) && ka.every((k) => a[k] === b[k]);
};

/* Each pin -> the ribbon item it means. `items` are { id, title, icon, present } (present: the plugin is on and the
   button is drawn). By key first; then a title from before 1.5.0; then, for a key whose item is gone, the same plugin's
   one present item nobody else claims (with the icon it had, when the plugin has several): a renamed icon keeps its pin.
   Returns the item index per pin (-1: not on the ribbon now, kept for when it comes back), the pins rewritten to the
   keys found, and the icons seen. */
function resolvePins(items, pinned, icons) {
  const seen = icons && typeof icons === 'object' ? icons : {};
  const used = new Set();
  const match = pinned.map(() => -1);
  pinned.forEach((k, p) => {
    const i = items.findIndex((it, j) => !used.has(j) && it.id === k);
    if (i >= 0) { match[p] = i; used.add(i); }
  });
  /* the same icon under another of its keys (CHAT_KEY and CHAT_KEY_OLD): the pin follows the key the ribbon has now */
  pinned.forEach((k, p) => {
    if (match[p] >= 0) return;
    const i = items.findIndex((it, j) => !used.has(j) && it.present && sameIcon(it.id, k));
    if (i >= 0) { match[p] = i; used.add(i); }
  });
  pinned.forEach((k, p) => {
    if (match[p] >= 0 || PIN_KEY.test(k)) return;
    const i = items.findIndex((it, j) => !used.has(j) && it.present && it.title === k);
    if (i >= 0) { match[p] = i; used.add(i); }
  });
  pinned.forEach((k, p) => {
    if (match[p] >= 0) return;
    const plugin = pluginOfKey(k);
    if (!plugin) return;
    let cands = items.map((it, j) => j).filter((j) => !used.has(j) && items[j].present && pluginOfKey(items[j].id) === plugin && !pinned.includes(items[j].id));
    if (cands.length > 1 && seen[k]) cands = cands.filter((j) => items[j].icon === seen[k]);
    if (cands.length === 1) { match[p] = cands[0]; used.add(cands[0]); }
  });
  const out = [];
  const outIcons = {};
  pinned.forEach((k, p) => {
    const key = match[p] >= 0 ? items[match[p]].id : k;
    if (out.includes(key)) return;
    out.push(key);
    if (match[p] >= 0 && items[match[p]].icon) outIcons[key] = items[match[p]].icon;
    else if (seen[k]) outIcons[key] = seen[k];
  });
  return { match, pinned: out, icons: outIcons, changed: !samePins(out, pinned) };
}

/* Which family an item is: 'icor' (an ICOR plugin's, or the daily note and canvas), 'obsidian' (a core plugin's, and the
   file tree's two tools), 'other' (a community plugin's: with ICOR's, above the hairline). */
function ribbonFamily(id, core) {
  if (RIBBON_BOTTOM_KEYS.includes(id)) return 'obsidian';
  if (ICOR_CORE_KEYS.includes(id)) return 'icor';
  const plugin = pluginOfKey(id) || '';
  if (/^icor-for-life-/.test(plugin)) return 'icor';
  if ((core || CORE_PLUGINS).includes(plugin)) return 'obsidian';
  return 'other';
}

/* The ribbon's plan: each item's group and CSS order. `items` are { id, title, icon, hidden, present }. Home (Focus's
   icon, while Focus is on and its icon is not hidden in Obsidian's own Ribbon menu) is first, the pins follow in their
   order, More's button sits at 100, and inside More ICOR's tools come first, then the hairline (`firstObsidian`), then
   Obsidian's own, the file tree's two tools last. A hidden icon, or one whose plugin is off, gets no group: it stays as
   Obsidian has it, with no gap. */
function ribbonPlan(items, pinned, opts = {}) {
  const match = opts.match || resolvePins(items, pinned, {}).match;
  const pinAt = new Map();
  match.forEach((i, p) => { if (i >= 0 && !pinAt.has(i)) pinAt.set(i, p); });
  const home = items.findIndex((it) => it.present && !it.hidden && pluginOfKey(it.id) === RIBBON_HOME_PLUGIN);
  const rank = (id) => {
    const at = ICOR_MORE_ORDER.findIndex((k) => k === id || k === pluginOfKey(id));
    return at < 0 ? ICOR_MORE_ORDER.length : at;
  };
  let firstObsidian = null;
  const plan = items.map((it, i) => {
    if (!it.present || it.hidden) return null;
    if (i === home) return { group: 'home', order: 0 };
    if (pinAt.has(i)) return { group: 'pinned', order: 10 + pinAt.get(i) };
    const fam = ribbonFamily(it.id, opts.core);
    if (fam === 'icor') return { group: 'more', family: 'icor', order: 200 + rank(it.id) * 100 + Math.min(i, 99) };
    if (fam === 'other') return { group: 'more', family: 'other', order: 1000 + i };
    const b = RIBBON_BOTTOM_KEYS.indexOf(it.id);
    const p = { group: 'more', family: 'obsidian', order: b >= 0 ? 3000 + b : 2000 + i };
    if (!firstObsidian || p.order < firstObsidian.order) firstObsidian = p;
    return p;
  });
  if (firstObsidian && plan.some((p) => p && p.group === 'more' && p.family !== 'obsidian')) firstObsidian.firstObsidian = true;
  return plan;
}

/* Obsidian's own icons, shown in More or hidden (1.5.0). Hiding sets Obsidian's own hidden flag (its Ribbon menu, saved
   in the workspace), so plain Obsidian keeps them hidden and a member can show one again there. Interface remembers the
   ones it hid, to show exactly those again, and the ones it has decided on, so an icon the member shows again in
   Obsidian's menu is not hidden a second time. Returns the ids to hide and to show, and the state to keep. */
function obsidianIconsPlan(items, mode, state = {}, core) {
  const hiddenByIcor = Array.isArray(state.hiddenByIcor) ? state.hiddenByIcor.slice() : [];
  const seen = Array.isArray(state.seen) ? state.seen.slice() : [];
  const hide = [];
  const show = [];
  if (mode === 'hide') {
    for (const it of items) {
      if (!it.present || ribbonFamily(it.id, core) !== 'obsidian' || seen.includes(it.id)) continue;
      seen.push(it.id);
      if (!it.hidden) { hide.push(it.id); hiddenByIcor.push(it.id); }
    }
    return { hide, show, hiddenByIcor, seen };
  }
  const pending = [];
  for (const id of hiddenByIcor) {
    const it = items.find((x) => x.id === id);
    if (!it) { pending.push(id); continue; }
    if (it.hidden) show.push(id);
  }
  return { hide, show, hiddenByIcor: pending, seen: [] };
}

/* Home's tooltip: "Home · " before the icon's own name, without its "Open" ("Open Focus" -> "Home · Focus"). */
const homeLabel = (title) => RIBBON_HOME_PREFIX + (String(title || 'Focus').replace(/^Open\s+(the\s+)?/i, '') || 'Focus');

export {
  RIBBON_HOME_PLUGIN, FOCUS_TODAY_COMMAND, FOCUS_MAP_COMMAND, START_HERE, OLD_DEFAULT_PINS, RIBBON_COMMANDS,
  CHAT_KEY, CHAT_KEY_OLD, sameIcon, pinsAlike,
  CORE_PLUGINS, RIBBON_TONES, pluginOfKey, titleOfKey, migratePins, samePins, sameMap, resolvePins, ribbonFamily,
  ribbonPlan, obsidianIconsPlan, homeLabel
};
