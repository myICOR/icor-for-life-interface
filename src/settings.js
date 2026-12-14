/* ICOR Interface: The settings tab (the ICOR kit's settings page), its words and its pure parts.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import {
  PluginSettingTab, Setting, FuzzySuggestModal, Modal, setIcon, setTooltip, Platform, Menu
} from './obsidian.js';
import { SWITCHES, SAGE } from './switches.js';
import { PROPERTY_PLACES } from './defaults.js';
import { titleOfKey, resolvePins } from './ribbon.js';
import { STYLE_SETTINGS_ID } from './theme-bridge.js';
import { NAV_STYLES } from './inklinerl.js';
import { resolveIcorFolders } from './folders.js';
import { IconPicker } from './pickers.js';

/* ------------------------------------------------------------ settings --
 * The settings tab (1.4.0): the ICOR kit's settings page, the INKLINER way.
 *
 * Interface owns how the vault looks, so its page says so in one place: the
 * header, "Start here" (the Look and folder colours on or off), Sidebar
 * (file tree buttons and the left ribbon, one select each where three
 * switches overlapped before, the banner, the system folder), Notes,
 * Status bar, the Folder colours list (the top folders, their subfolders
 * folded), and a folded Advanced last. Every word a member reads is in
 * INTERFACE_COPY, so the tests hold it to the rules: a subline of one line
 * (at most 70 characters), an "i" of at most 240, no jargon outside Advanced.
 * Drawn through the element (el.doc, el.win), never document or window.
 */

const INTERFACE_COPY = {
  head: { title: 'Interface', lede: 'How your vault looks, in one place.' },
  links: [
    { label: 'How it works', href: 'https://myicor.com/obsidian' },
    { label: "What's new", href: 'https://github.com/myICOR/icor-for-life-interface/releases' },
  ],
  start: { name: 'Start here' },
  look: {
    name: 'Look',
    sub: 'How the INKLINE theme draws your vault.',
    info: 'Flat: ink and paper with one orange marker. Gradient: lit plates and glass cards with depth. Both need the INKLINE theme, chosen under Settings, Appearance.',
  },
  roomIcons: {
    name: 'Folder colours',
    sub: 'Each folder wears the colour and icon of its ICOR stage.',
    info: "Off, every folder has Obsidian's own look. Each folder's colour, icon and label are set under Folder colours, further down.",
  },
  styleSettings: {
    name: 'Set in Style Settings',
    sub: 'The banner, ribbon, folder colours and handwriting are set there.',
    info: 'Style Settings is installed, so it owns these switches and Interface steps aside: the two never disagree.',
  },
  sidebar: { name: 'Sidebar' },
  appNav: {
    name: 'App navigation',
    sub: 'A tab beside Files: your places, tools and myICOR.',
    info: 'Your places in the order of the method, then every other ribbon icon under Tools. Off closes the tab and gives the ribbon back; the command "App navigation: open" brings a closed tab back.',
  },
  ribbonInNav: {
    name: 'Ribbon in navigation',
    sub: 'The ribbon hides while the App navigation is open.',
    info: "Fold the sidebar and the ribbon is back as a slim rail. Show another tab, close the App navigation or turn Interface off, and the ribbon is back at once. Obsidian's own Show ribbon setting stays as you set it.",
  },
  appNavOnStart: { name: 'Sidebar on start', sub: 'The tab the left sidebar shows when Obsidian opens.' },
  appNavCounts: { name: 'Show counts', sub: 'A number beside every place: how many there are, or what waits.' },
  narrowFold: { name: 'Fold sidebars when narrow', sub: 'Too narrow for the note: they fold, and open again when it widens.' },
  appNavHidden: { name: 'Hidden rows', sub: 'Rows you hid from the App navigation.' },
  writeHideHint: {
    name: 'Hide hint in Write',
    sub: 'No "esc to leave" line at the foot of the page.',
    info: 'Write shows a note in full screen with nothing but its text (the command "Write: new note in full screen"). Before you type, a faint line fades in after two seconds: esc to leave, # to make a line an object. On, it never shows.',
  },
  write: { hintLeave: 'to leave', hintType: 'type', hintObject: 'to make this an object', done: 'Done' },
  hideMarks: {
    name: 'Hide formatting marks',
    sub: 'Stars and brackets stay hidden, even on the word you edit.',
    info: 'Stars, underscores, ==, ~~, backticks and link brackets stay hidden in Live Preview, also on the word you edit. Source mode shows them all. The command "Show formatting marks" shows them in the note in front, and hides them again.',
  },
  chapters: {
    name: 'Chapter navigation',
    sub: 'A rail of headings in the margin of longer notes.',
    info: 'One tick per heading, the section you read in the text colour. Point at it to see the headings and jump; the command "Jump to a heading" does it by keyboard. Where the margin is too narrow, a button in the note\'s header opens the list.',
  },
  treeButtons: {
    name: 'File tree buttons',
    sub: 'Hidden: Collapse all and the open note are in the left ribbon.',
    info: "ICOR's: the row above the file tree keeps Collapse all and Show the open note. Obsidian's: the whole row, with New note, New folder and Sort order, and the vault switcher.",
  },
  ribbon: {
    name: 'Left ribbon',
    sub: 'The icons on the far left, where every ICOR plugin keeps one.',
    info: "In sections: Home and your pinned icons on top, every other icon folded under More. Right-click an icon to pin, unpin or move it. Obsidian's: the ribbon as Obsidian draws it.",
  },
  ribbonIcons: {
    name: 'Ribbon icons',
    info: 'The ribbon is the strip of icons on the far left: one click to what you use most. Home opens Focus, your pinned icons sit under it, and More folds away every other tool.',
  },
  home: {
    name: 'Home',
    sub: 'The first icon: Focus, open on Today.',
    off: 'Turn on ICOR Focus to have a Home icon.',
    info: 'Home always sits at the top of the ribbon, above your pinned icons. A click opens Focus on Today, in the Focus tab you already have open.',
  },
  pinned: {
    name: 'Pinned icons',
    sub: 'Under Home, in this order. Each row\'s menu moves it.',
    info: "Start here pins what you need first: today's daily note, Quick capture, the journal, the Planner, ICOR Agents and New object. You can also right-click an icon in the ribbon to pin or unpin it.",
  },
  obsidianIcons: {
    name: "Obsidian's own icons",
    sub: 'In More after the ICOR tools, or hidden.',
    info: "Hide uses Obsidian's own ribbon setting, so Obsidian keeps them hidden even without Interface. Show them again here, or right-click the ribbon's empty space.",
  },
  showBanner: { name: 'ICOR for Life banner', sub: 'The banner above the folder tree.' },
  navStyle: {
    name: 'Left navigation',
    sub: 'Dense: 30 px rows, the stage colour in the icon.',
    info: "Dense: calm 30 px rows (44 px on touch), each stage's colour in its icons, groups set apart by space, and a small header with the myICOR mark and your vault's name instead of the banner. Rooms keeps the coloured blocks and the banner.",
  },
  menus: { name: 'Palette and menus' },
  quickBar: {
    name: 'Grouped palette and switcher',
    sub: "Recent first, the plugin and folder as quiet words.",
    info: "Obsidian's own palette and switcher, with heads for Recent, Commands and Notes, each command's plugin and each note's folder after its name, the note's type glyph and the keys shown quietly. Obsidian's keys, order and choices stay its own.",
  },
  menuKeys: {
    name: 'Keys on file menu',
    sub: 'The key or click that does the same, beside each item.',
    info: "Right-click a note or folder: an item with a shortcut in this vault shows it, quietly, on the right, and Delete is in the text colour. Nothing in the menu is added, moved or removed.",
  },
  showSystem: {
    name: 'Show system folder',
    sub: 'The folder of templates, skills and tools your AI uses.',
    info: 'It is the folder called _System. Hidden, it is still there, synced and used by your AI and the ICOR plugins.',
  },
  notes: { name: 'Notes' },
  keepActiveTabInView: {
    name: 'Keep active tab visible',
    sub: 'With many tabs open, the row scrolls to the tab you switch to.',
    info: 'INKLINE keeps tab titles readable, so a row of many tabs scrolls sideways. On, the row scrolls just far enough to show the tab you open or switch to. Stacked tabs stay as they are.',
  },
  workflowBadge: { name: 'Show the ICOR stage', sub: 'Choose a stage in the tab header for next steps and lessons.', info: 'The What next? command works even with the label hidden.' },
  workflowColour: { name: 'Use stage colours', sub: 'Add a coloured dot beside the stage name.', info: 'Task status and object colours stay the same.' },
  externalAssets: { name: 'Online page resources', sub: 'Allow web pages to load images, scripts and data online.', info: 'Keep this off unless you trust the pages in this vault. Reload the page after changing this.' },
  openHtml: {
    name: 'Open HTML in Obsidian',
    sub: 'Web pages show in the file tree and open in a tab.',
    info: 'Pages show in the file tree, the quick switcher and search, and open in a tab. Their scripts run in a sandbox that cannot reach your notes or Obsidian. Off takes effect after a restart: a plugin cannot take a file type back while it runs.',
  },
  properties: {
    name: 'Properties',
    sub: "Where a note's properties show.",
    info: "On top is Obsidian's way. Folded keeps them one click away. Under the note puts your writing first. Hidden in notes uses Obsidian's own switch and shows them in the right sidebar.",
  },
  handwriting: {
    name: 'Handwriting font for quotes',
    sub: 'Quotes, note boxes and comments in a handwritten face.',
    info: 'Blockquotes, note, tip and quote callouts and %%comments%% render in handwriting. Off, they use the body face.',
  },
  outline: {
    name: 'Outline depth',
    sub: 'How many heading levels the Outline pane lists.',
    info: 'Obsidian nests each heading under the one above it, so a note that skips a level (H1 straight to H3) counts the H3 as the second level.',
  },
  diagrams: {
    name: 'Fullscreen button on diagrams',
    sub: 'Open a diagram edge to edge, to zoom and pan.',
    info: 'Every rendered diagram gets a small button beside its edit control. Wheel or pinch to zoom, drag to pan, double-click to reset, Esc to close.',
  },
  status: { name: 'Status bar' },
  statusBar: {
    name: 'Collapsible status bar',
    sub: 'The status bar folds away to a small round button.',
    info: 'The button, the bar\'s left edge and the command "Toggle status bar" flip it, and the fold is remembered. Folded, plugin indicators are out of sight too. Off, the bar is as Obsidian draws it.',
  },
  folders: {
    name: 'Folder colours',
    lede: 'Each ICOR stage gives its folders one colour.',
    info: "Fill is a block with its own label, Outline a coloured name and icon, Plain Obsidian's look. Goals and Projects are purple and Habits pink, the colours of their types. Right-click a folder for the same choices.",
  },
  advanced: { sub: 'The file tree and the status bar, in detail' },
  details: { name: 'File tree, status bar', adv: true },
  autoReveal: { name: 'Auto-reveal current file', sub: 'The file tree highlights the note you are reading.', adv: true },
  foldHover: { name: 'Fold button on hover', sub: 'Folded, the round button shows when the pointer comes near.', adv: true },
};

/* The kit draws the settings page with Obsidian's own classes (it imports nothing itself). */
IcorKit.useObsidian({ Setting, Modal, setIcon, setTooltip, FuzzySuggestModal, Menu, Platform });

/* The three looks of a folder row, in the settings' words. The keys are the saved ones. */
const FOLDER_KINDS = [['room', 'Fill'], ['family', 'Outline'], ['none', 'Plain']];

/* File tree buttons and the left ribbon: one select each, over the switches they always were (the keys and their saved
   values stay; the select reads and writes them). Pure, for the tests. */
function treeButtonsValue(s, styleOwned) {
  if (!s.showExplorerButtons) return 'hidden';
  return !styleOwned && !s.showControls ? 'icor' : 'obsidian';
}
function treeButtonsPatch(v, styleOwned) {
  if (v === 'hidden') return styleOwned ? { showExplorerButtons: false } : { showExplorerButtons: false, showControls: true };
  if (v === 'icor' && !styleOwned) return { showExplorerButtons: true, showControls: false };
  return styleOwned ? { showExplorerButtons: true } : { showExplorerButtons: true, showControls: true };
}
function ribbonValue(s, styleOwned) {
  if (!styleOwned && !s.showRibbon && !s.appNav) return 'off';
  return s.ribbonSections ? 'sections' : 'obsidian';
}
function ribbonPatch(v, styleOwned) {
  if (v === 'off' && !styleOwned) return { showRibbon: false };
  const p = { ribbonSections: v !== 'obsidian' };
  if (!styleOwned) p.showRibbon = true;
  return p;
}

/* A palette name as a colour a member knows: INKLINE's place names (Teams, ICOR AI) are no stages and no teams. */
const COLOUR_WORDS = { teams: 'purple', 'icor ai': 'teal', gold: 'gold' };
const colourWord = (name) => COLOUR_WORDS[String(name || '').toLowerCase()] || String(name || '').toLowerCase();

/* The choices of the page's selects, in the settings' words: the page and Obsidian's settings search offer the same. */
const LOOK_CHOICES = [['flat', 'Flat'], ['gradient', 'Gradient']];
const treeButtonsChoices = (styleOwned) => (styleOwned ? [['hidden', 'Hidden'], ['obsidian', "Obsidian's"]] : [['hidden', 'Hidden'], ['icor', "ICOR's"], ['obsidian', "Obsidian's"]]);
const OBSIDIAN_ICON_CHOICES = [['more', 'Show in More'], ['hide', 'Hide']];
 /* 1.8.0: no "Off" while the App navigation is on: "Ribbon in navigation" hides it then, and the fold brings the rail */
const ribbonChoices = (styleOwned, appNav) => (styleOwned || appNav ? [['sections', 'In sections'], ['obsidian', "Obsidian's"]] : [['off', 'Off'], ['sections', 'In sections'], ['obsidian', "Obsidian's"]]);
const PROPERTY_CHOICES = [['top', 'On top'], ['collapsed', 'On top, folded'], ['bottom', 'Under the note'], ['sidebar', 'Hidden in notes']];
function outlineChoices() {
  const depths = [['0', 'All levels']];
  for (let i = 1; i <= 6; i++) depths.push([String(i), i === 1 ? 'H1 only' : `H1 to H${i}`]);
  return depths;
}

/* The toggles Obsidian's settings search writes straight to their stored key (the page writes them the same way). */
const SEARCH_TOGGLES = ['quickBar', 'menuKeys', 'roomIcons', 'showBanner', 'showSystem', 'keepActiveTabInView', 'workflowBadge', 'workflowColour', 'externalAssets', 'openHtml', 'handwriting', 'diagramsEnabled', 'statusBarCollapsible', 'statusBarButtonOnHover', 'writeHideHint'];

/* Every setting the page shows, as Obsidian 1.13+'s settings search lists it (kit 1.1.4, searchableSettings): the same
   names and sublines as the page, in its order, with the control Obsidian draws in a search result. The selects are
   the page's own choices; Style Settings, when it owns a switch, hides that row here as on the page. Pure, for the
   tests: `styleOwned` as styleSettingsActive(), `autoReveal` as autoRevealState() (null: the File explorer is off). */
function searchRows({ styleOwned = false, autoReveal = null, sections = true, homeSub = INTERFACE_COPY.home.sub, appNav = false } = {}) {
  const C = INTERFACE_COPY;
  const toggle = (c, key) => ({ name: c.name, sub: c.sub, control: { type: 'toggle', key } });
  const dropdown = (c, key, choices) => ({ name: c.name, sub: c.sub, control: { type: 'dropdown', key, options: Object.fromEntries(choices) } });
  return [
    dropdown(C.look, 'look', LOOK_CHOICES),
    { ...toggle(C.roomIcons, 'roomIcons'), visible: !styleOwned },
    { name: C.styleSettings.name, sub: C.styleSettings.sub, visible: styleOwned },
    { ...toggle(C.appNav, 'appNav'), aliases: ['navigation', 'sidebar', 'ribbon', 'app'] },
    { ...toggle(C.narrowFold, 'narrowFold'), aliases: ['narrow', 'small window', 'split screen', 'sidebars'] },
    { ...toggle(C.ribbonInNav, 'ribbonInNav'), aliases: ['ribbon', 'hide ribbon'] },
    dropdown(C.appNavOnStart, 'appNavOnStart', APP_NAV_START_CHOICES),
    toggle(C.appNavCounts, 'appNavCounts'),
    dropdown(C.treeButtons, 'treeButtons', treeButtonsChoices(styleOwned)),
    dropdown(C.ribbon, 'ribbon', ribbonChoices(styleOwned, appNav)),
    { ...toggle(C.showBanner, 'showBanner'), visible: !styleOwned },
    { ...dropdown(C.navStyle, 'navStyle', NAV_STYLES), aliases: ['file tree', 'folders', 'sidebar'] },
    toggle(C.showSystem, 'showSystem'),
    { name: C.home.name, sub: homeSub, aliases: ['Focus', 'ribbon'], visible: sections },
    { name: C.pinned.name, sub: C.pinned.sub, aliases: ['Start here', 'ribbon'], visible: sections },
    { ...dropdown(C.obsidianIcons, 'ribbonObsidianIcons', OBSIDIAN_ICON_CHOICES), visible: sections },
    { ...toggle(C.keepActiveTabInView, 'keepActiveTabInView'), aliases: ['tabs', 'scroll'] },
    { ...toggle(C.openHtml, 'openHtml'), aliases: ['html', 'web page', 'artifact'] },
    { ...toggle(C.hideMarks, 'hideMarks'), aliases: ['formatting', 'markdown', 'syntax', 'while you write', 'live preview', 'typora', 'stars', 'asterisks', 'brackets'] },
    { ...toggle(C.chapters, 'chapters'), aliases: ['headings', 'outline', 'table of contents', 'toc'] },
    { ...toggle(C.writeHideHint, 'writeHideHint'), aliases: ['write', 'full screen', 'focus mode', 'distraction free'] },
    ...['workflowBadge', 'workflowColour', 'externalAssets'].map((key) => toggle(C[key], key)),
    dropdown(C.properties, 'properties', PROPERTY_CHOICES),
    { ...toggle(C.handwriting, 'handwriting'), visible: !styleOwned },
    dropdown(C.outline, 'outlineDepth', outlineChoices()),
    toggle(C.diagrams, 'diagramsEnabled'),
    { ...toggle(C.quickBar, 'quickBar'), aliases: ['command palette', 'quick switcher', 'cmd k'] },
    { ...toggle(C.menuKeys, 'menuKeys'), aliases: ['context menu', 'right-click', 'shortcuts'] },
    toggle(C.statusBar, 'statusBarCollapsible'),
    { name: C.folders.name, sub: C.folders.lede, aliases: ['folder icons', 'folder labels'] },
    autoReveal === null ? { name: C.autoReveal.name, sub: AUTO_REVEAL_OFF } : toggle(C.autoReveal, 'autoReveal'),
    toggle(C.foldHover, 'statusBarButtonOnHover'),
  ];
}

/* The Auto-reveal row's subline when there is nothing to mirror. */
const APP_NAV_START_CHOICES = [['last', 'As you left it'], ['nav', 'App navigation'], ['files', 'Files']];
const AUTO_REVEAL_OFF = 'The File explorer is off, or Obsidian is older than 1.8.3.';

class IcorInterfaceSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  /* Obsidian 1.13 and newer: the page, and every setting beside it for the settings search (kit 1.1.4). */
  getSettingDefinitions() {
    const rows = searchRows({ styleOwned: this.plugin.styleSettingsActive(), autoReveal: this.plugin.autoRevealState(), sections: this.ribbonInSections(), homeSub: this.homeSub(), appNav: !!this.plugin.settings.appNav });
    return IcorKit.searchableSettings(this, { name: INTERFACE_COPY.head.title, draw: (el) => this.drawPage(el), rows });
  }

  getControlValue(key) {
    const plugin = this.plugin, s = plugin.settings, styleOwned = plugin.styleSettingsActive();
    if (key === 'look') return s.look === 'flat' ? 'flat' : 'gradient';
    if (key === 'treeButtons') return treeButtonsValue(s, styleOwned);
    if (key === 'ribbon') return ribbonValue(s, styleOwned);
    if (key === 'ribbonObsidianIcons') return s.ribbonObsidianIcons === 'hide' ? 'hide' : 'more';
    if (key === 'properties') return this.propertiesValue();
    if (key === 'outlineDepth') return String(s.outlineDepth || 0);
    if (key === 'navStyle') return s.navStyle === 'rooms' ? 'rooms' : 'dense';
    if (key === 'quickBar' || key === 'menuKeys' || key === 'appNavCounts' || key === 'chapters' || key === 'hideMarks') return s[key] !== false;
    if (key === 'appNavOnStart') return ['nav', 'files'].includes(s.appNavOnStart) ? s.appNavOnStart : 'last';
    if (key === 'autoReveal') return plugin.autoRevealState() === true;
    return !!s[key];
  }

  /* A change from a search result, through the same setters the page's controls use. */
  async setControlValue(key, value) {
    const styleOwned = this.plugin.styleSettingsActive();
    if (key === 'look') return this.setLook(value);
    if (key === 'treeButtons') return this.set(treeButtonsPatch(String(value), styleOwned));
    if (key === 'ribbon') return this.setRibbon(String(value), styleOwned);
    if (key === 'ribbonObsidianIcons') return this.plugin.setObsidianIcons(String(value));
    if (key === 'properties') return this.setProperties(String(value));
    if (key === 'outlineDepth') return this.set({ outlineDepth: Number(value) });
    if (key === 'navStyle') return this.set({ navStyle: value === 'rooms' ? 'rooms' : 'dense' });
    if (key === 'autoReveal') return this.plugin.setAutoReveal(value === true);
    if (key === 'appNav') return this.plugin.setAppNav(value === true);
    if (key === 'ribbonInNav') { await this.set({ ribbonInNav: value === true, appNavOffer: this.plugin.settings.appNavOffer === 'pending' ? 'done' : this.plugin.settings.appNavOffer }); this.plugin.refreshNav(); return; }
    if (key === 'appNavOnStart') return this.set({ appNavOnStart: ['nav', 'files'].includes(value) ? value : 'last' });
    if (key === 'appNavCounts') { await this.set({ appNavCounts: value === true }); this.plugin.navCountsReset(); this.plugin.refreshNav(); return; }
    if (key === 'chapters') { await this.set({ chapters: value === true }); this.plugin.syncChapters(); return; }
    if (key === 'hideMarks') { await this.set({ hideMarks: value === true }); this.plugin.refreshMarks(); return; }
    if (key === 'openHtml') { await this.set({ openHtml: value === true }); if (value === true) this.plugin.registerHtmlView(); return; }
    if (key === 'workflowBadge' || key === 'workflowColour') {
      await this.set({ [key]: value === true });
      this.plugin.refreshGuide?.();
      return;
    }
    if (SEARCH_TOGGLES.includes(key)) return this.set({ [key]: value === true });
  }

  /* Obsidian before 1.13: the page alone. */
  display() {
    this.containerEl.empty();
    this.drawPage(this.containerEl);
  }

  /* The page again (a folder changed), in place: on Obsidian 1.13+ its rows for the search stay in the tab. */
  redraw() {
    const el = this.containerEl;
    const old = Array.from(el.children).find((c) => c.classList.contains('ik-set'));
    if (old) old.remove();
    this.drawPage(el);
  }

  /* The page, into the tab (never emptying it: on Obsidian 1.13+ its own rows for the search are there too). */
  drawPage(containerEl) {
    const page = IcorKit.settingsPage(containerEl, this.plugin.manifest.id);
    const C = INTERFACE_COPY;
    const plugin = this.plugin;
    const styleOwned = plugin.styleSettingsActive();
    IcorKit.header(page, { title: C.head.title, lede: C.head.lede, icon: 'palette', version: plugin.manifest.version, links: C.links });

    /* Start here: the Look, and folder colours on or off. */
    const start = IcorKit.group(page, { name: C.start.name });
    const look = IcorKit.setRow(start.body, C.look);
    IcorKit.segmented(look, {
      options: LOOK_CHOICES, value: plugin.settings.look === 'flat' ? 'flat' : 'gradient', label: 'Look',
      onChange: (v) => this.setLook(v),
    });
    if (styleOwned) {
      const ss = IcorKit.setRow(start.body, C.styleSettings);
      IcorKit.obsidianTabButton(ss, { app: this.app, tab: STYLE_SETTINGS_ID, label: 'Open Style Settings' });
    } else {
      this.switchRow(start.body, 'roomIcons');
    }

    /* Sidebar. */
    const side = IcorKit.group(page, { name: C.sidebar.name });
    /* 1.8.0: the App navigation, and the way back (off closes the tab, the ribbon comes back). */
    IcorKit.toggleRow(side.body, { ...C.appNav, value: !!plugin.settings.appNav, onChange: async (v) => { await plugin.setAppNav(v); this.redraw(); } });
    IcorKit.toggleRow(side.body, { ...C.narrowFold, value: plugin.settings.narrowFold !== false, onChange: (v) => this.set({ narrowFold: v }) });
    if (plugin.settings.appNav) {
      IcorKit.toggleRow(side.body, { ...C.ribbonInNav, value: !!plugin.settings.ribbonInNav, onChange: (v) => this.setControlValue('ribbonInNav', v) });
      const start = IcorKit.setRow(side.body, C.appNavOnStart);
      IcorKit.select(start, { options: APP_NAV_START_CHOICES, value: this.getControlValue('appNavOnStart'), label: C.appNavOnStart.name, onChange: (v) => this.setControlValue('appNavOnStart', v) });
      IcorKit.toggleRow(side.body, { ...C.appNavCounts, value: plugin.settings.appNavCounts !== false, onChange: (v) => this.setControlValue('appNavCounts', v) });
      const hidden = Array.isArray(plugin.settings.appNavHidden) ? plugin.settings.appNavHidden : [];
      if (hidden.length) {
        const row = IcorKit.setRow(side.body, { ...C.appNavHidden, sub: `${hidden.length} hidden. Right-click a row in the navigation to hide it.` });
        row.addButton((b) => b.setButtonText('Show all again').onClick(async () => { await this.set({ appNavHidden: [] }); plugin.refreshNav(); this.redraw(); }));
      }
    }
    const tree = IcorKit.setRow(side.body, C.treeButtons);
    IcorKit.select(tree, {
      options: treeButtonsChoices(styleOwned),
      value: treeButtonsValue(plugin.settings, styleOwned), label: C.treeButtons.name,
      onChange: (v) => this.set(treeButtonsPatch(v, styleOwned)),
    });
    const ribbon = IcorKit.setRow(side.body, { ...C.ribbon, sub: this.ribbonSub() });
    IcorKit.select(ribbon, {
      options: ribbonChoices(styleOwned, !!plugin.settings.appNav),
      value: ribbonValue(plugin.settings, styleOwned), label: C.ribbon.name,
      onChange: async (v) => {
        const was = this.ribbonInSections();
        await this.setRibbon(v, styleOwned);
        ribbon.setDesc(this.ribbonSub());
        if (was !== this.ribbonInSections()) this.redraw();
      },
    });
    if (!styleOwned) this.switchRow(side.body, 'showBanner');
    const nav = IcorKit.setRow(side.body, C.navStyle);
    IcorKit.select(nav, {
      options: NAV_STYLES, value: plugin.settings.navStyle === 'rooms' ? 'rooms' : 'dense', label: C.navStyle.name,
      onChange: (v) => this.set({ navStyle: v === 'rooms' ? 'rooms' : 'dense' }),
    });
    IcorKit.toggleRow(side.body, { ...C.showSystem, value: !!plugin.settings.showSystem, onChange: (v) => this.set({ showSystem: v }) });

    /* Ribbon icons (1.5.0): Home, the pinned icons, Obsidian's own; only while the ribbon is in sections. */
    if (this.ribbonInSections()) this.renderRibbonIcons(page);

    /* Notes. */
    const notes = IcorKit.group(page, { name: C.notes.name });
    IcorKit.toggleRow(notes.body, {
      ...C.keepActiveTabInView, value: plugin.settings.keepActiveTabInView !== false,
      onChange: async (v) => { await this.set({ keepActiveTabInView: v }); if (v) plugin.activeTabInView(); },
    });
    IcorKit.toggleRow(notes.body, {
      ...C.openHtml, value: plugin.settings.openHtml !== false,
      onChange: async (v) => { await this.set({ openHtml: v }); if (v) plugin.registerHtmlView(); },
    });
    IcorKit.toggleRow(notes.body, { ...C.hideMarks, value: plugin.settings.hideMarks !== false, onChange: (v) => this.setControlValue('hideMarks', v) });
    IcorKit.toggleRow(notes.body, { ...C.chapters, value: plugin.settings.chapters !== false, onChange: (v) => this.setControlValue('chapters', v) });
    IcorKit.toggleRow(notes.body, { ...C.writeHideHint, value: !!plugin.settings.writeHideHint, onChange: (v) => this.set({ writeHideHint: v }) });
    for (const key of ['workflowBadge', 'workflowColour', 'externalAssets']) {
      IcorKit.toggleRow(notes.body, { ...C[key], value: !!plugin.settings[key], onChange: (v) => this.setControlValue(key, v) });
    }
    const props = IcorKit.setRow(notes.body, C.properties);
    IcorKit.select(props, {
      options: PROPERTY_CHOICES, value: this.propertiesValue(), label: C.properties.name,
      onChange: (v) => this.setProperties(v),
    });
    if (!styleOwned) this.switchRow(notes.body, 'handwriting');
    const outline = IcorKit.setRow(notes.body, C.outline);
    IcorKit.select(outline, {
      options: outlineChoices(), value: String(plugin.settings.outlineDepth || 0), label: C.outline.name,
      onChange: (v) => this.set({ outlineDepth: Number(v) }),
    });
    IcorKit.toggleRow(notes.body, { ...C.diagrams, value: !!plugin.settings.diagramsEnabled, onChange: (v) => this.set({ diagramsEnabled: v }) });

    /* Palette and menus (1.7.0). */
    const menus = IcorKit.group(page, { name: C.menus.name });
    IcorKit.toggleRow(menus.body, { ...C.quickBar, value: plugin.settings.quickBar !== false, onChange: (v) => this.set({ quickBar: v }) });
    IcorKit.toggleRow(menus.body, { ...C.menuKeys, value: plugin.settings.menuKeys !== false, onChange: (v) => this.set({ menuKeys: v }) });

    /* Status bar. */
    const status = IcorKit.group(page, { name: C.status.name });
    IcorKit.toggleRow(status.body, { ...C.statusBar, value: !!plugin.settings.statusBarCollapsible, onChange: (v) => this.set({ statusBarCollapsible: v }) });

    /* Folder colours: the list. */
    this.renderFolders(page);

    /* Advanced, folded and last. */
    const adv = IcorKit.advanced(page, { pluginId: plugin.manifest.id, sub: C.advanced.sub });
    const details = IcorKit.group(adv.body, { name: C.details.name });
    this.renderAutoReveal(details.body);
    IcorKit.toggleRow(details.body, { ...C.foldHover, value: !!plugin.settings.statusBarButtonOnHover, onChange: (v) => this.set({ statusBarButtonOnHover: v }) });
  }

  async set(patch) {
    Object.assign(this.plugin.settings, patch);
    await this.plugin.saveSettings();
  }

  setLook(v) {
    return this.set({ look: v === 'flat' ? 'flat' : 'gradient' });
  }

  async setRibbon(v, styleOwned) {
    await this.set(ribbonPatch(v, styleOwned));
    this.plugin.arrangeRibbon();
  }

  /* The ribbon is drawn in sections: shown, and not Obsidian's own. */
  ribbonInSections() {
    return ribbonValue(this.plugin.settings, this.plugin.styleSettingsActive()) === 'sections';
  }

  homeSub() {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (rib && Array.isArray(rib.items) && !this.plugin.homeItem()) return INTERFACE_COPY.home.off;
    return INTERFACE_COPY.home.sub;
  }

  /* Home, fixed first; the pinned icons, a list to reorder, add to and reset; Obsidian's own icons in More or hidden. */
  renderRibbonIcons(page) {
    const C = INTERFACE_COPY;
    const plugin = this.plugin;
    const grp = IcorKit.group(page, { name: C.ribbonIcons.name, info: C.ribbonIcons.info, id: 'ribbon-icons' });
    const home = plugin.homeItem();
    const homeRow = IcorKit.setRow(grp.body, { ...C.home, sub: this.homeSub(), cls: 'icor-set-ribbon-home' });
    homeRow.settingEl.setAttribute('data-icor-home', home ? home.id : '');

    const pinRow = IcorKit.setRow(grp.body, { ...C.pinned, cls: 'icor-set-ribbon-pins' });
    pinRow.addButton((b) => b.setButtonText('Reset to Start here').onClick(async () => {
      await plugin.useStartHere();
      this.redraw();
    }));
    const view = plugin.ribbonView();
    const pinned = plugin.settings.ribbonPinned;
    const { match } = resolvePins(view, pinned, plugin.settings.ribbonPinIcons);
    const items = pinned.map((k, p) => {
      const it = match[p] >= 0 ? view[match[p]] : null;
      const menu = [];
      if (p > 0) menu.push({ label: 'Move up', run: async () => { await plugin.movePin(p, -1); this.redraw(); } });
      if (p < pinned.length - 1) menu.push({ label: 'Move down', run: async () => { await plugin.movePin(p, 1); this.redraw(); } });
      menu.push({ label: 'Unpin, into More', run: async () => { await plugin.unpinIcon(p); this.redraw(); } });
      const off = !it || !it.present;
      return { name: it ? it.title : titleOfKey(k), icon: it && it.icon ? it.icon : 'pin', status: off ? 'Not on' : (it.hidden ? 'Hidden' : ''), menu };
    });
    IcorKit.list(grp.body, {
      items, max: 12,
      empty: { text: 'Nothing pinned yet.' },
      add: { label: 'Pin an icon', run: () => this.pickRibbonIcon() },
    });

    const own = IcorKit.setRow(grp.body, C.obsidianIcons);
    IcorKit.select(own, {
      options: OBSIDIAN_ICON_CHOICES, value: plugin.settings.ribbonObsidianIcons === 'hide' ? 'hide' : 'more', label: C.obsidianIcons.name,
      onChange: (v) => plugin.setObsidianIcons(v),
    });
  }

  /* The ribbon's icons not pinned yet (Home aside), to pin one. */
  pickRibbonIcon() {
    const plugin = this.plugin;
    const view = plugin.ribbonView();
    const { match } = resolvePins(view, plugin.settings.ribbonPinned, plugin.settings.ribbonPinIcons);
    const home = plugin.homeItem();
    const taken = new Set(match.filter((i) => i >= 0));
    const free = view.filter((it, i) => it.present && !taken.has(i) && (!home || it.id !== home.id));
    const tab = this;
    class PickIcon extends FuzzySuggestModal {
      getItems() { return free; }
      getItemText(it) { return it.title; }
      async onChooseItem(it) { await plugin.pinIcon(it.id); tab.redraw(); }
    }
    const m = new PickIcon(this.app);
    if (typeof m.setPlaceholder === 'function') m.setPlaceholder('Pin an icon from the ribbon');
    if (typeof m.open === 'function') m.open();
    return m;
  }

  /* Where a note's properties show: Obsidian's own "hidden" switch reads as Hidden in notes. */
  propertiesValue() {
    const plugin = this.plugin;
    return plugin.nativeProperties() === 'hidden' ? 'sidebar' : PROPERTY_PLACES.includes(plugin.settings.properties) ? plugin.settings.properties : 'top';
  }

  async setProperties(v) {
    const plugin = this.plugin;
    plugin.settings.properties = PROPERTY_PLACES.includes(v) ? v : 'top';
    plugin.folded = new WeakMap();
    await plugin.saveSettings();
    if (plugin.settings.properties === 'sidebar') await plugin.showPropertiesPanel(true);
  }

  /* One of the theme's switches (the keys Style Settings would own), as a toggle row in the settings' words. */
  switchRow(body, key) {
    const s = SWITCHES.find((x) => x.key === key);
    return IcorKit.toggleRow(body, { ...INTERFACE_COPY[key], value: !!this.plugin.settings[s.key], onChange: (v) => this.set({ [s.key]: v }) });
  }

  /* The ribbon's subline, or the hint when the ribbon is off on another theme (a warning: in the subline, never an "i"). */
  ribbonSub() {
    return this.plugin.ribbonThemeHint() || INTERFACE_COPY.ribbon.sub;
  }

  /* The mirror, not a second copy: it reads the live file-explorer leaf when the tab opens and writes straight back to
     it. Nothing is stored here, so this switch and Obsidian's own toolbar button can never disagree. */
  renderAutoReveal(body) {
    const C = INTERFACE_COPY.autoReveal;
    const state = this.plugin.autoRevealState();
    if (state === null) {
      IcorKit.setRow(body, { ...C, sub: AUTO_REVEAL_OFF });
      return;
    }
    IcorKit.toggleRow(body, { ...C, value: state, onChange: (v) => this.plugin.setAutoReveal(v) });
  }

  /* ---------------------------------------------------- the folder list */

  renderFolders(page) {
    const C = INTERFACE_COPY.folders;
    const plugin = this.plugin;
    const g = IcorKit.group(page, { name: C.name, lede: C.lede, info: C.info, id: 'folder-colours' });
    const icorFolders = resolveIcorFolders(this.app, plugin.stageMap);
    const icorPaths = new Set(icorFolders.map((f) => f.path));
    const doc = IcorKit.docOf(g.body);

    const stageRow = (f, into) => {
      const override = plugin.folderConfig(f.path);
      this.folderRow(into, override || f.defaults, {
        path: f.path, isOverride: !!override, words: f.words, description: f.description,
        onChange: (patch) => plugin.overrideFolder(f.defaults, patch),
        onReset: () => plugin.resetFolder(f.path),
      });
    };
    const tops = icorFolders.filter((f) => !f.path.includes('/'));
    const subs = icorFolders.filter((f) => f.path.includes('/'));
    for (const f of tops) stageRow(f, g.body);

    /* The member's own folders, after the stage folders. */
    for (const cfg of plugin.settings.folders) {
      if (icorPaths.has(cfg.path)) continue;
      this.folderRow(g.body, cfg, {
        path: cfg.path, isOverride: true, own: true, words: 'Your folder',
        onChange: async (patch) => { Object.assign(cfg, patch); await plugin.saveSettings(); },
        onReset: async () => { plugin.settings.folders.splice(plugin.settings.folders.indexOf(cfg), 1); await plugin.saveSettings(); },
      });
    }

    if (subs.length) {
      const fold = doc.createElement('details');
      fold.className = 'icor-set-subs';
      const sum = doc.createElement('summary');
      sum.className = 'icor-set-subs__summary';
      sum.textContent = `Subfolders (${subs.length})`;
      fold.appendChild(sum);
      g.body.appendChild(fold);
      for (const f of subs) stageRow(f, fold);
    }

    const foot = doc.createElement('div');
    foot.className = 'ik-set-list__foot icor-set-folders__foot';
    g.body.appendChild(foot);
    const add = doc.createElement('button');
    add.type = 'button';
    add.className = 'ik-btn ik-btn--ghost ik-btn--sm';
    add.textContent = 'Add folder';
    foot.appendChild(add);
    add.addEventListener('click', () => IcorKit.pickFolder(this.app, (path) => this.addFolder(path, icorPaths)));
  }

  async addFolder(path, icorPaths) {
    const plugin = this.plugin;
    if (!path) return;
    if (icorPaths.has(path) || plugin.folderConfig(path)) { plugin.openFolderLook(path); return; }
    plugin.settings.folders.push({ path, kind: 'family', color: SAGE.ink, colorPaper: SAGE.paper, icon: 'folder', label: '' });
    await plugin.saveSettings();
    this.redraw();
  }

  /* One row per folder: its icon (a click picks another), its name, its stage, one swatch (both shades in its
     tooltip; a click offers the palette), the look (Fill, Outline, Plain), a pencil for a Fill's label, and Reset or
     Remove once the member changed it. */
  folderRow(into, cfg, { path, isOverride, own = false, words = '', description = '', onChange, onReset }) {
    const plugin = this.plugin;
    const change = async (patch) => { await onChange(patch); this.redraw(); };
    const parts = String(path || '').split('/').filter(Boolean);
    const name = parts.length ? parts[parts.length - 1] : 'New folder';
    const where = parts.length > 1 ? `in ${plugin.defaultLabel(parts[parts.length - 2])}` : '';
    const sub = [this.folderWords(words), where, isOverride && !own ? 'changed by you' : ''].filter(Boolean).join(' · ');
    const s = IcorKit.setRow(into, { name, sub, info: description ? { text: description.charAt(0).toUpperCase() + description.slice(1) + '.' } : undefined, cls: 'icor-set-folder' });
    s.settingEl.setAttribute('data-path', path || '');
    const doc = IcorKit.docOf(s.settingEl);

    /* the icon, before the name */
    const iconBtn = doc.createElement('button');
    iconBtn.type = 'button';
    iconBtn.className = 'icor-set-folder__icon';
    iconBtn.setAttribute('aria-label', `Icon of ${name}: ${cfg.icon || 'none'}. Change`);
    setIcon(iconBtn, String(cfg.icon || 'folder').replace(/^lucide-/, ''));
    s.settingEl.insertBefore(iconBtn, s.infoEl);
    iconBtn.addEventListener('click', () => new IconPicker(this.app, (id) => change({ icon: id.replace(/^lucide-/, '') })).open());

    if (own && !path) {
      s.addButton((b) => {
        b.setButtonText('Pick folder');
        b.buttonEl.classList.add('ik-btn', 'ik-btn--ghost', 'ik-btn--sm');
        b.onClick(() => IcorKit.pickFolder(this.app, (p) => change({ path: p })));
      });
    }

    /* one swatch */
    const ink = cfg.color || '#888888', paper = cfg.colorPaper || cfg.color || '#888888';
    const swatch = doc.createElement('button');
    swatch.type = 'button';
    swatch.className = 'icor-set-swatch';
    swatch.style.setProperty('--icor-swatch-ink', ink);
    swatch.style.setProperty('--icor-swatch-paper', paper);
    const known = plugin.palette().find((p) => p.ink === cfg.color && p.paper === cfg.colorPaper);
    const shades = `${known ? colourWord(known.name.replace(/ \(ICOR stage\)$/, '')) + ': ' : ''}${ink} in ink, ${paper} on paper`;
    swatch.setAttribute('aria-label', `Colour of ${name}, ${shades}. Change`);
    setTooltip(swatch, shades);
    s.controlEl.appendChild(swatch);
    swatch.addEventListener('click', (ev) => this.swatchMenu(ev, path, change));

    /* the look */
    IcorKit.select(s, {
      options: FOLDER_KINDS, value: cfg.kind || 'family', label: `Look of ${name}`,
      onChange: (v) => change({ kind: v }),
    });

    /* a Fill's label, edited in place */
    if ((cfg.kind || 'family') === 'room' && path) {
      const pencil = doc.createElement('button');
      pencil.type = 'button';
      pencil.className = 'icor-set-folder__btn';
      pencil.setAttribute('aria-label', `Label of ${name}: ${cfg.label || plugin.defaultLabel(path)}. Edit`);
      setIcon(pencil, 'pencil');
      setTooltip(pencil, `Label: ${cfg.label || plugin.defaultLabel(path)}`);
      s.controlEl.appendChild(pencil);
      pencil.addEventListener('click', () => this.editLabel(s, cfg, path, onChange));
    }

    if (isOverride) {
      const reset = doc.createElement('button');
      reset.type = 'button';
      reset.className = 'icor-set-folder__btn';
      reset.setAttribute('aria-label', own ? `Remove ${name}` : `Reset ${name} to its own colour`);
      setIcon(reset, own ? 'trash-2' : 'rotate-ccw');
      setTooltip(reset, own ? 'Remove' : 'Reset to its own colour');
      s.controlEl.appendChild(reset);
      reset.addEventListener('click', async () => { await onReset(); this.redraw(); });
    }
    return s;
  }

  /* "Control stage · the colour of goals, purple": the stage words without INKLINE's place names. */
  folderWords(words) {
    const stages = new Set(((this.plugin.stageMap && this.plugin.stageMap.stages) || []).map((st) => String(st.label).toLowerCase()));
    return String(words || '').replace(/, in the colour of ([^()]+) \(([^)]+)\)/, (m, noun, nameOf) => (stages.has(nameOf.toLowerCase())
      ? ` · the colour of ${noun} (${nameOf})` : ` · the colour of ${noun}, ${colourWord(nameOf)}`));
  }

  swatchMenu(ev, path, change) {
    const plugin = this.plugin;
    if (typeof Menu !== 'function') { if (path) plugin.openFolderLook(path); return; }
    const menu = new Menu();
    for (const p of plugin.palette()) {
      menu.addItem((i) => {
        i.setTitle(p.name.replace(/ \(ICOR stage\)$/, ' stage').replace(/^Teams$/, 'Purple').replace(/^ICOR AI$/, 'Teal'));
        i.setIcon('circle');
        i.onClick(() => change({ color: p.ink, colorPaper: p.paper }));
      });
    }
    if (path) menu.addItem((i) => { i.setTitle('Both shades…'); i.setIcon('palette'); i.onClick(() => plugin.openFolderLook(path)); });
    menu.showAtMouseEvent(ev);
  }

  /* The pencil: the name gives way to a field; Enter or leaving keeps the label, Escape keeps the old one. */
  editLabel(s, cfg, path, onChange) {
    const doc = IcorKit.docOf(s.nameEl);
    const wrap = doc.createElement('div');
    wrap.className = 'ik-field icor-set-label';
    const input = doc.createElement('input');
    input.type = 'text';
    input.value = cfg.label || '';
    input.placeholder = this.plugin.defaultLabel(path);
    input.setAttribute('aria-label', `Label of ${path}`);
    wrap.appendChild(input);
    s.infoEl.insertBefore(wrap, s.descEl);
    s.nameEl.hidden = true;
    let done = false;
    const finish = async (keep) => {
      if (done) return;
      done = true;
      if (keep && input.value.trim() !== (cfg.label || '')) await onChange({ label: input.value.trim() });
      this.redraw();
    };
    input.addEventListener('keydown', (k) => {
      if (k.key === 'Enter') { k.preventDefault(); void finish(true); }
      if (k.key === 'Escape') { k.preventDefault(); k.stopPropagation(); void finish(false); }
    });
    input.addEventListener('blur', () => { void finish(true); });
    input.focus();
  }
}

export {
  INTERFACE_COPY, treeButtonsValue, treeButtonsPatch, ribbonValue, ribbonPatch, colourWord, searchRows,
  IcorInterfaceSettingTab
};
