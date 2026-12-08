/* ICOR Interface: What the INKLINE theme reads from this plugin: the ICOR markers, the attributes and custom properties on folder rows, the branch, the icon mask URL.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { getIcon } from './obsidian.js';

/* The two folders that make a vault an ICOR for Life vault. Present together
 * at the root, and this plugin has never saved anything, ICOR for Life's own
 * defaults apply on first run: ribbon hidden, chrome reduced. Number prefixes
 * here on purpose: every layout (2.x, 3.0, the stage layout) has a 00 and a
 * 06, and this only asks "is it ICOR", never which folder is which. Everyone else
 * starts with nothing hidden, because a plugin that removes navigation from
 * a vault it was just installed into has broken that vault. */
const ICOR_MARKERS = [/^00 /, /^06 /];

const INKLINE_THEME = 'ICOR for Life - INKLINE';
const STYLE_SETTINGS_ID = 'obsidian-style-settings';
const MANAGED = 'data-icor-managed';
const KIND = 'data-icor-kind';
const STAGE_ATTR = 'data-icor-stage';
const PROPS = ['--room-color', '--room-color-paper', '--room-icon', '--room-label'];
/* The branch (0.13.0, INKLINE 1.11.0 section 1.3): a coloured folder hands its
 * colour to everything inside it, files included. Set on the row's container
 * (.nav-folder), so it inherits to every row below; the theme turns it into
 * Obsidian's own row colours. The nearest coloured folder wins. */
const BRANCH = 'data-icor-branch';
const BRANCH_PROPS = ['--room-branch', '--room-branch-paper'];
function branchOf(row) {
  const el = row && row.parentElement;
  return el && el.classList && el.classList.contains('nav-folder') ? el : null;
}

/* Serialise one of Obsidian's Lucide icons into the mask URL the theme reads.
 * `stroke="currentColor"` has no colour to inherit inside a data URI, so it is
 * pinned to black; a mask reads alpha, and any opaque colour will do. */
function iconUrl(iconId) {
  const svg = getIcon(iconId) || getIcon(`lucide-${iconId}`) || getIcon(String(iconId).replace(/^lucide-/, ''));
  if (!svg) return null;
  const el = svg.cloneNode(true);
  el.removeAttribute('class');
  el.setAttribute('stroke', 'black');
  el.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  const src = el.outerHTML.replace(/currentColor/g, 'black');
  return `url("data:image/svg+xml,${encodeURIComponent(src)}")`;
}

export {
  ICOR_MARKERS, INKLINE_THEME, STYLE_SETTINGS_ID, MANAGED, KIND, STAGE_ATTR, PROPS, BRANCH, BRANCH_PROPS, branchOf,
  iconUrl
};
