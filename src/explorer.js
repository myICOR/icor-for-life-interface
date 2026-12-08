/* ICOR Interface: The file explorer's button row and its two tools in the ribbon (Collapse all, Show the open note).
   Part of src/, bundled into main.js by esbuild.config.mjs. */

/* The file explorer's button row (0.11.0, 2026-11-23). One body class hides the row (styles.css, any theme); this
   file never writes into the row, so taking the class off gives Obsidian's row back exactly as it was.
   Its two buttons worth having move to the left ribbon, where members reorder or hide them under Settings,
   Appearance, Ribbon menu like any plugin's icon: Collapse all (which presses the host's own button, hidden or not)
   and reveal the open note, which runs Obsidian's own command. */
const EXPLORER_BUTTONS_CLASS = 'icor-hide-explorer-buttons';
const REVEAL_COMMAND = 'file-explorer:reveal-active-file';
/* The host's row inside the file explorer view, only ever read (to find its own Collapse all button and press it):
   see collapseButton. */
const EXPLORER_ROW = '.nav-buttons-container';
const REVEAL_ICON = 'navigation';
const REVEAL_LABEL = 'Show the open note in the file tree';
const COLLAPSE_ICON = 'chevrons-down-up';
const EXPAND_ICON = 'chevrons-up-down';
const COLLAPSE_LABEL = 'Collapse all folders';

/* The file tree's two tools in the ribbon, by title and by the key Obsidian gives them. */
const RIBBON_BOTTOM = [COLLAPSE_LABEL, REVEAL_LABEL];
const RIBBON_BOTTOM_KEYS = RIBBON_BOTTOM.map((t) => `icor-for-life-interface:${t}`);

const EXPAND_LABEL = 'Expand all folders';

export {
  EXPLORER_BUTTONS_CLASS, REVEAL_COMMAND, EXPLORER_ROW, REVEAL_ICON, REVEAL_LABEL, COLLAPSE_ICON, EXPAND_ICON,
  COLLAPSE_LABEL, RIBBON_BOTTOM_KEYS, EXPAND_LABEL
};
