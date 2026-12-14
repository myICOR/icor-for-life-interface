/* ICOR Interface: The saved settings' defaults, and the body classes for the look, the properties and the Outline depth.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

const DEFAULT_SETTINGS = {
  showRibbon: true,
  ribbonBack: true,
  showControls: true,
  showBanner: true,
  roomIcons: true,
  handwriting: true,
  /* [{ path, kind, color, colorPaper, icon, label }] */
  folders: [],
  /* the core Outline: 0 lists every level, 1-6 stop at that nesting depth */
  outlineDepth: 0,
  /* the fullscreen button on rendered mermaid diagrams */
  diagramsEnabled: true,
  /* the status bar folds away to a round button at the bottom right; off
     leaves Obsidian's bar exactly as it is */
  statusBarCollapsible: true,
  /* the fold itself, remembered across reloads */
  statusBarCollapsed: false,
  /* folded, the round button is invisible until the pointer comes near it
     (or it has keyboard focus); off, it is always visible */
  statusBarButtonOnHover: true,
  /* INKLINE's Look: 'gradient' (lit plates and glass) or 'flat' (ink and paper); the theme reads the class */
  look: 'gradient',
  /* _System (schema, templates, skills, tools) in the file tree; hidden by default, it is still there */
  showSystem: false,
  /* 1.10.0: fold the sidebars when the window narrows past the note's room (flow qualification X2) */
  narrowFold: true,
  /* the file explorer's own button row (New note, New folder, sort, auto-reveal, collapse); hidden by default, with
     Collapse all and Show the open note in the left ribbon instead (2026-11-23) */
  showExplorerButtons: false,
  /* where a note's properties show: 'top' (Obsidian's way), 'collapsed' (on top, folded), 'bottom' (under the note),
     'sidebar' (hidden in notes: Obsidian's own Properties in document: Hidden, and its File properties panel) */
  properties: 'top',
  /* the left ribbon in sections (2026-11-29; 1.5.0, 2026-12-03): Home (ICOR Focus) first, the pinned icons, then
     a More button that unfolds every other icon, ICOR's first and Obsidian's own after a hairline. Pinned by the key
     Obsidian gives an icon (`<plugin id>:<title>`, see resolvePins); new installs start with Start here, More folded. */
  ribbonSections: true,
  ribbonPinned: ["daily-notes:Open today's daily note", 'icor-for-life-scratchpad:Quick capture', 'icor-for-life-journal:Open the journal',
    'icor-for-life-planner:Open the Planner', 'icor-for-life-chat:ICOR Agents', 'icor-for-life-objects:New object'],
  /* the icon each pin had, so a renamed icon of a plugin with several finds its pin */
  ribbonPinIcons: {},
  ribbonMoreOpen: false,
  /* Obsidian's own icons: 'more' (in More, after ICOR's) or 'hide' (Obsidian's own hidden flag) */
  ribbonObsidianIcons: 'more',
  ribbonHiddenByIcor: [],
  ribbonObsidianSeen: [],
  /* a member still on the pins from before 1.5.0 is offered Start here once */
  ribbonStartHereOffered: false,
  /* 1.5.1: the row of tabs scrolls to the active tab when it sits outside the row (see keepTabInView) */
  keepActiveTabInView: true,
  /* 1.6.0: .html and .htm in the file tree, the quick switcher and search, opened in a sandboxed tab (see VIEW_HTML) */
  openHtml: true,
  workflowBadge: true,
  workflowColour: false,
  externalAssets: false,
  /* 1.7.0 (INKLINERL): the left navigation, dense (30 px rows, the stage colour in the icon, a small header instead of
     the banner, the groups set apart by space since 1.7.2) or 'rooms' (the coloured blocks and the banner, as before) */
  navStyle: 'dense',
  /* 1.7.0: Obsidian's own command palette and quick switcher, grouped (Recent, Commands, Notes) with the plugin as quiet
     meta, the note's type glyph and folder, and the keys shown quietly. Obsidian's keys and choices stay its own. */
  quickBar: true,
  /* 1.7.0: the keys that do the same thing, quietly, on Obsidian's file menu; Delete in the text colour */
  menuKeys: true,
  /* 1.8.0 (ICOR-67): the App navigation, a tab in the left sidebar (see APP_NAV_VIEW). A new ICOR vault and an updated
     one turn it on once (appNavFirstRun); a plain vault leaves it off. */
  appNav: false,
  /* the ribbon hidden while the App navigation is the sidebar's shown tab; back as the rail when the sidebar folds */
  ribbonInNav: false,
  /* the card "Your ribbon is in here now": 'pending' after an update, 'done' once answered, 'none' otherwise */
  appNavOffer: 'none',
  /* which tab the left sidebar shows on start: 'last' (Obsidian remembers), 'nav' or 'files' */
  appNavOnStart: 'last',
  /* the four counts (Inbox, Planner today, Projects started, Sources not read) */
  appNavCounts: true,
  /* rows hidden from the navigation (a place's key, or a tool's ribbon key) */
  appNavHidden: [],
  /* the person closed the App navigation's tab (it is not put back on start; the command or the setting brings it) */
  appNavClosed: false,
  /* which folds are open: My Life, ICOR Agents, Tools, the tools under "N more", myICOR's pages */
  appNavFolds: {},
  /* 1.8.0 (ICOR-65): the chapter rail on notes with a few headings or more */
  chapters: true,
  /* 1.12.0: Write's faint hint (esc to leave, # to make an object) kept away */
  writeHideHint: false,
  /* 2.1.0: formatting marks (**, *, ==, ~~, backticks, link brackets) stay hidden in Live Preview, even under the cursor */
  hideMarks: true,
};

/* Before 0.9.0 these three lived in ICOR Objects; its settings are read once, on the first load here. */
const FROM_OBJECTS = ['look', 'showSystem', 'properties'];
const PROPERTY_PLACES = ['top', 'collapsed', 'bottom', 'sidebar'];
const LOOK_CLASSES = { gradient: 'inkline-gradient', flat: 'inkline-flat' };
const HIDE_SYSTEM_CLASS = 'icor-hide-system';
const PROPS_BOTTOM_CLASS = 'icor-props-bottom';
const PROPS_FOLD_CLASS = 'icor-props-folding';

const OUTLINE_DEPTH_PREFIX = 'icor-outline-depth-';

export {
  DEFAULT_SETTINGS, FROM_OBJECTS, PROPERTY_PLACES, LOOK_CLASSES, HIDE_SYSTEM_CLASS, PROPS_BOTTOM_CLASS,
  PROPS_FOLD_CLASS, OUTLINE_DEPTH_PREFIX
};
