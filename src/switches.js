/* ICOR Interface: The switches: one body class each, which the INKLINE theme guards on; the palette.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

/* --------------------------------------------------------------- switches --
 * Each switch is a body class the theme guards on. The CLASS is the contract;
 * the key is what this plugin stores. `on` is what the class means when
 * present, so a switch whose class is a negation ("hide", "off", "no") reads
 * correctly in the settings tab without the user parsing double negatives. */
const SWITCHES = [
  /* Every switch reads as "is this on". The theme's classes do not all point
     the same way - some are present-means-hidden, some present-means-off - so
     `on` says which class state the switch's ON position maps to. The user
     never sees a negative; the class does the negating. */
  {
    key: 'showRibbon', cls: 'icor-hide-ribbon', on: 'absent',
    name: 'Left ribbon',
    desc: 'The thin column of icons on the far left, where every ICOR for Life plugin keeps its icon. Right-click it to reorder or hide single icons.',
  },
  {
    key: 'showControls', cls: 'icor-scaffold-chrome', on: 'absent',
    name: "Obsidian's own file controls",
    desc: "The vault switcher at the bottom of the sidebar, and New note, New folder and Change sort order in the file explorer's button row, while that row is shown.",
  },
  {
    key: 'showBanner', cls: 'icor-hide-banner', on: 'absent',
    name: 'ICOR for Life banner',
    desc: 'The banner above the folder tree.',
  },
  {
    key: 'roomIcons', cls: 'icor-rooms-off', on: 'absent',
    name: 'Folder icons and colours',
    desc: "Folders carry an icon and a colour: each ICOR stage its own (Input, Control, Output), and any folder you give one below. Off, every folder has Obsidian's default look.",
  },
  {
    key: 'handwriting', cls: 'inkline-no-hand', on: 'absent',
    name: 'Handwritten layer',
    desc: 'Blockquotes, note/tip/quote callouts and %%comments%% render in handwriting. Off, they use the body face.',
  },
];

/* Settings written by 0.5.x and earlier used the theme's negative names.
   Each maps to its positive successor by inversion, once, on load. */
const LEGACY_KEYS = {
  hideRibbon: 'showRibbon',
  reduceChrome: 'showControls',
  hideBanner: 'showBanner',
  roomsOff: 'roomIcons',
  noHand: 'handwriting',
};

/* INKLINE's place lights (Teams, Gold, ICOR AI) and its calmed hues, ink and
 * paper, offered beside the stage colours (palette(), below) so a folder can
 * take one in a single pick; the colour picker beside it takes anything else.
 * The marker is not offered (0.15.0): it marks the one action in a view, never
 * a folder. The data key `room` in KINDS and the
 * `--room-*` properties keep their names: they are what saved settings and
 * the theme read. */
const PALETTE = [
  { key: 'teams',      name: 'Purple',     ink: '#8863f3', paper: '#5b3ac0' },
  { key: 'gold',       name: 'Gold',       ink: '#e6c77e', paper: '#7d6220' },
  { key: 'ai',         name: 'Teal',       ink: '#1fc2b2', paper: '#0b7c72' },
  { key: 'yellow',     name: 'Yellow',     ink: '#c2a35c', paper: '#7f662f' },
  { key: 'terracotta', name: 'Terracotta', ink: '#c2765a', paper: '#9e4526' },
  { key: 'cyan',       name: 'Cyan',       ink: '#7a99a1', paper: '#4e6b73' },
  { key: 'success',    name: 'Sage',       ink: '#7d9a7f', paper: '#5e7a60' },
  { key: 'burgundy',   name: 'Burgundy',   ink: '#a87795', paper: '#7c5570' },
  { key: 'indigo',     name: 'Indigo',     ink: '#8087a6', paper: '#565e7e' },
  { key: 'rose',       name: 'Rose',       ink: '#b57a86', paper: '#8f5560' },
];
const SAGE = PALETTE.find((p) => p.key === 'success');

export { SWITCHES, LEGACY_KEYS, PALETTE, SAGE };
