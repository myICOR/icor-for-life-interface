/* THE INTERFACE GATES.
 *
 * This plugin writes no CSS. It writes two kinds of data the INKLINE theme
 * reads: five classes on <body>, and per-row attributes plus custom
 * properties on file-explorer folders. So the gates measure exactly that -
 * what is on the body and on the rows after each pass - against a fake DOM,
 * with the real main.js loaded.
 *
 * Behaviour, not source text, for the reason every gate in this suite gives:
 * a grep for the class name stays green on a class that is toggled and never
 * applied, or applied and never removed.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { createRequire } from 'node:module';
import vm from 'node:vm';

import { FakeEl, makeEl } from './fake-dom.mjs';

const repo = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(resolve(repo, 'main.js'), 'utf8');
const nodeRequire = createRequire(import.meta.url);

const SWITCH_CLASSES = ['icor-hide-ribbon', 'icor-scaffold-chrome', 'icor-hide-banner', 'icor-rooms-off', 'inkline-no-hand'];

/* A vault: root folders as a tiny TFolder tree, and the explorer rows the host
   renders for them. `icor` decides whether the two ICOR marker rooms exist. */
function loadPlugin({
  saved = null, icor = true, styleSettings = false, folders = null,
  explorerLeaf = undefined, schema = undefined, leftRibbon = undefined, theme = undefined, customTheme = undefined,
  allCollapsed = false, noTree = false, activeFile = 'Notes/a.md', revealWorks = true, deferred = false,
} = {}) {
  const body = new FakeEl('body');
  /* The host's status bar, with one core item in it, exists before any
     plugin loads. */
  const statusBar = body.createDiv({ cls: 'status-bar' });
  statusBar.createDiv({ cls: 'status-bar-item plugin-word-count', text: '12 words' });
  const commands = [];
  const explorer = body.createDiv({ cls: 'workspace-leaf-content', attr: { 'data-type': 'file-explorer' } });
  /* The host's button row, as Obsidian 1.15.1 builds it: its Collapse all button swaps its glyph on a click
     (chevrons-down-up: collapse; chevrons-up-down: all folded, expand). `deferred` leaves it out until the tab
     loads; `noTree` is a host with no such button. */
  const hostCollapse = { folded: allCollapsed, clicks: 0, btn: null };
  const buildRow = () => {
    const header = explorer.createDiv({ cls: 'nav-header' });
    const row = header.createDiv({ cls: 'nav-buttons-container' });
    row.createDiv({ cls: 'clickable-icon nav-action-button', attr: { 'aria-label': 'New note' } }).createEl('svg', { cls: 'svg-icon lucide-edit' });
    if (noTree) return row;
    const btn = row.createDiv({ cls: 'clickable-icon nav-action-button' });
    const draw = () => { btn.empty(); btn.createEl('svg', { cls: `svg-icon ${hostCollapse.folded ? 'lucide-chevrons-up-down' : 'lucide-chevrons-down-up'}` }); };
    draw();
    btn.addEventListener('click', () => { hostCollapse.folded = !hostCollapse.folded; hostCollapse.clicks += 1; draw(); });
    hostCollapse.btn = btn;
    return row;
  };
  if (!deferred && explorerLeaf !== null) buildRow();
  const tree = explorer.createDiv({ cls: 'nav-files-container' });

  const paths = folders || (icor
    ? ['00 Daily Scratchpad', '03 Clients', '03 Clients/Acme', '06 AI Team', 'Notes', 'Notes/Ideas']
    : ['Notes', 'Notes/Ideas', 'Archive']);

  const buildRows = () => {
    for (const r of [...tree.children]) r.remove();
    for (const p of paths) {
      /* as in Obsidian: each title sits in its folder's container (.nav-folder), which the branch colour goes on */
      const row = tree.createDiv({ cls: 'nav-folder' }).createDiv({ cls: 'nav-folder-title', attr: { 'data-path': p } });
      row.createDiv({ cls: 'nav-folder-title-content', text: p.split('/').pop() });
    }
  };
  buildRows();

  class TFolder { constructor(path) { this.path = path; this.name = path.split('/').pop(); this.children = []; } }
  const root = new TFolder('');
  const byPath = new Map([['', root]]);
  for (const p of paths.slice().sort()) {
    const f = new TFolder(p);
    const parent = byPath.get(p.includes('/') ? p.slice(0, p.lastIndexOf('/')) : '') || root;
    parent.children.push(f);
    byPath.set(p, f);
  }

  const savedData = { value: saved };
  const notices = [];
  const settingTabs = [];
  /* Every Setting the tab builds, with its toggle's live value and its
     onChange, so a gate can read what the tab SHOWED and drive what it does. */
  const settings = [];
  /* Every ribbon icon the plugin adds, and every command it runs by id. */
  const ribbons = [];
  const ran = [];
  const obsidian = {
    Plugin: class {
      constructor(app, manifest) { this.app = app; this.manifest = manifest; }
      async loadData() { return savedData.value; }
      async saveData(d) { savedData.value = JSON.parse(JSON.stringify(d)); }
      addSettingTab(tab) { settingTabs.push(tab); }
      registerEvent() {}
      registerMarkdownPostProcessor() {}
      registerDomEvent() {}
      addCommand(c) { commands.push(c); }
      addRibbonIcon(icon, title, cb) {
        const el = body.createDiv({ cls: 'side-dock-ribbon-action', attr: { 'aria-label': title } });
        el.attrs['data-icon'] = icon;
        ribbons.push({ icon, title, cb, el });
        return el;
      }
      /* the host appends a fresh item at the end of the bar */
      addStatusBarItem() { return statusBar.createDiv({ cls: 'status-bar-item plugin-icor-for-life-interface' }); }
    },
    PluginSettingTab: class { constructor(app, plugin) { this.app = app; this.plugin = plugin; } },
    Setting: class {
      constructor() { this.name = ''; this.desc = ''; this.heading = false; this.toggle = null; settings.push(this); }
      setName(n) { this.name = String(n); return this; }
      setDesc(d) { this.desc = String(d); return this; }
      setHeading() { this.heading = true; return this; }
      addToggle(fn) {
        const t = {
          value: undefined, cb: null,
          setValue(v) { t.value = v; return t; },
          onChange(cb) { t.cb = cb; return t; },
          setDisabled() { return t; },
        };
        this.toggle = t;
        fn(t);
        return this;
      }
      addText(fn) {
        const t = { placeholder: '', inputEl: {}, setPlaceholder(p) { t.placeholder = String(p); return t; }, setValue() { return t; }, onChange() { return t; } };
        this.text = t;
        fn(t);
        return this;
      }
      /* Dropdown options, button texts and tooltips are words a member reads, so they are recorded too. */
      addButton(fn) {
        const b = { text: '', setButtonText(t) { b.text = String(t); return b; }, setCta() { return b; }, onClick() { return b; } };
        this.button = b; if (fn) fn(b); return this;
      }
      addDropdown(fn) {
        const d = { options: [], value: undefined, cb: null, addOption(k, v) { d.options.push([String(k), String(v)]); return d; }, setValue(v) { d.value = v; return d; }, onChange(cb) { d.cb = cb; return d; } };
        (this.dropdowns = this.dropdowns || []).push(d); if (fn) fn(d); return this;
      }
      addExtraButton(fn) {
        const b = { tooltip: '', setIcon() { return b; }, setTooltip(t) { b.tooltip = String(t); return b; }, onClick() { return b; } };
        (this.extraButtons = this.extraButtons || []).push(b); if (fn) fn(b); return this;
      }
      addColorPicker(fn) {
        const c = { value: undefined, setValue(v) { c.value = v; return c; }, onChange() { return c; } };
        (this.colorPickers = this.colorPickers || []).push(c); if (fn) fn(c); return this;
      }
    },
    FuzzySuggestModal: class { constructor() {} setPlaceholder() {} },
    AbstractInputSuggest: class { constructor() {} },
    Modal: class { constructor(app) { this.app = app; } open() {} },
    Notice: class { constructor(msg) { notices.push(String(msg)); } },
    Platform: { isMobile: false, isDesktop: true },
    TFolder,
    setIcon: (el, icon) => { el.attrs['data-icon'] = icon; },
    setTooltip: (el, text) => { el.attrs['aria-label'] = String(text); },
    getIconIds: () => ['lucide-folder', 'lucide-sprout', 'lucide-bot'],
    getIcon: (id) => ({
      cloneNode: () => ({
        removeAttribute() {}, setAttribute() {},
        outerHTML: `<svg stroke="currentColor"><path d="M0 0 ${id}"/></svg>`,
      }),
    }),
  };

  const sandbox = {
    require: (name) => (name === 'obsidian' ? obsidian : nodeRequire(name)),
    module: { exports: {} },
    document: { body, querySelector: (s) => body.querySelector(s), querySelectorAll: (s) => body.querySelectorAll(s) },
    window: { setTimeout, clearTimeout },
    MutationObserver: class { observe() {} disconnect() {} },
    encodeURIComponent,
    JSON,
    console,
    setTimeout,
    clearTimeout,
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox, { filename: 'main.js' });

  /* A file-explorer leaf as the host hands one over: getViewState returns the
     saved shape out of workspace.json, setViewState is recorded verbatim so a
     gate can assert what was sent rather than only what came back. Passing
     `explorerLeaf: null` is a vault whose core File explorer is turned off. */
  const leafCalls = [];
  const saveLayoutCalls = { n: 0 };
  /* `deferred`: a sidebar tab Obsidian has not loaded since start; its row exists only after loadIfDeferred. */
  const makeLeaf = (autoReveal, { legacy = false } = {}) => ({
    isDeferred: deferred,
    view: { containerEl: explorer },
    async loadIfDeferred() { if (this.isDeferred) { this.isDeferred = false; buildRow(); } },
    getViewState: () => {
      const state = { sortOrder: 'alphabetical', showSearch: false, searchQuery: '' };
      /* Obsidian 1.5.0 to 1.8.2: the file explorer predates the setting and
         emits no key at all. `legacy` is that host, not a host with the
         setting turned off. */
      if (!legacy) state.autoReveal = autoReveal;
      return { type: 'file-explorer', state, icon: 'lucide-folder-closed', title: 'Files' };
    },
    setViewState: async (vs) => {
      leafCalls.push(JSON.parse(JSON.stringify(vs)));
      /* the pre-1.8.3 host ignores a key it does not know */
      if (!legacy && vs && vs.state) autoReveal = vs.state.autoReveal;
    },
  });
  const leaf = explorerLeaf === undefined ? makeLeaf(false)
    : (explorerLeaf === null ? null
      : (explorerLeaf === 'legacy' ? makeLeaf(false, { legacy: true }) : makeLeaf(!!explorerLeaf)));

  const layoutReady = [];
  /* `schema`: the vault's _System/schema.json as an object (or a raw string); undefined means the vault has none. */
  const schemaText = schema === undefined ? null : (typeof schema === 'string' ? schema : JSON.stringify(schema));
  const app = {
    vault: {
      getRoot: () => root,
      adapter: {
        exists: async (p) => p === '_System/schema.json' && schemaText !== null,
        read: async (p) => { if (p === '_System/schema.json' && schemaText !== null) return schemaText; throw new Error(`no file ${p}`); },
      },
      ...(theme === undefined ? {} : { getConfig: (k) => (k === 'cssTheme' ? theme : undefined) }),
    },
    ...(customTheme === undefined ? {} : { customCss: { theme: customTheme } }),
    workspace: {
      leftRibbon,
      onLayoutReady: (fn) => layoutReady.push(fn),
      on: () => ({}),
      getLeavesOfType: (t) => ((t === 'file-explorer' && leaf) ? [leaf] : []),
      requestSaveLayout: () => { saveLayoutCalls.n += 1; },
      iterateAllLeaves: () => {},
      getActiveFile: () => (activeFile ? { path: activeFile } : null),
    },
    /* As Obsidian 1.15.1 does: executeCommandById is true for any command that exists, whether it ran or not. */
    commands: {
      findCommand: (id) => (id === 'file-explorer:reveal-active-file' && revealWorks ? { id } : null),
      executeCommandById: (id) => {
        ran.push(id);
        return id !== 'file-explorer:reveal-active-file' || revealWorks;
      },
    },
    metadataCache: { on: () => ({}), getFileCache: () => null },
    plugins: { enabledPlugins: new Set(styleSettings ? ['obsidian-style-settings'] : []) },
  };
  const PluginClass = sandbox.module.exports;
  const plugin = new PluginClass(app, { id: 'icor-for-life-interface', version: '0.0.0-gate' });
  /* Render the settings tab the plugin registered, into a container the tab
     can empty, and hand back every Setting it built. */
  const openSettings = () => {
    settings.length = 0;
    const tab = settingTabs[0];
    tab.containerEl = new FakeEl('div');
    tab.display();
    return settings;
  };
  return {
    plugin, body, explorer, tree, statusBar, commands, buildRows, savedData,
    notices, leafCalls, saveLayoutCalls, settingTabs, openSettings, ribbons, ran, hostCollapse,
    ready: () => layoutReady.forEach((f) => f()),
  };
}

/* By attribute value rather than by selector: the fake engine splits selectors
   on whitespace, and half the paths in an ICOR vault have a space in them. */
const row = (tree, path) => tree.querySelectorAll('.nav-folder-title').find((r) => r.getAttribute('data-path') === path) || null;

/* --------------------------------------------------------------- chrome -- */

test('a fresh vault that is not ICOR starts with nothing hidden', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  for (const cls of SWITCH_CLASSES) {
    assert.ok(!body.classSet.has(cls),
      `${cls} was applied to a vault that is not an ICOR vault. A plugin that removes navigation from `
      + 'a vault it was just installed into has broken that vault.');
  }
});

test('saved settings win over the first-run defaults', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true, saved: { showRibbon: true, showControls: true, showBanner: false } });
  await plugin.onload(); ready();
  assert.ok(!body.classSet.has('icor-hide-ribbon'), 'the first-run default overrode a saved choice');
  assert.ok(body.classSet.has('icor-hide-banner'), 'a saved switch was not applied');
});

test('a positive switch maps to the theme\'s negative class, both ways', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  plugin.settings.handwriting = false;
  await plugin.saveSettings();
  assert.ok(body.classSet.has('inkline-no-hand'), 'switching handwriting OFF did not add the theme\'s no-hand class');
  plugin.settings.handwriting = true;
  await plugin.saveSettings();
  assert.ok(!body.classSet.has('inkline-no-hand'), 'switching handwriting back ON did not remove the class');
});

test('with Style Settings installed the plugin never touches the five classes', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true, styleSettings: true });
  await plugin.onload(); ready();
  for (const cls of SWITCH_CLASSES) {
    assert.ok(!body.classSet.has(cls),
      `${cls} was written while Style Settings owns it. Two writers on one class is a fight the user `
      + 'watches and cannot referee.');
  }
});

test('unload removes every class it set', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true, saved: { showRibbon: false, showControls: false, showBanner: false, roomIcons: false, handwriting: false, ribbonBack: true } });
  await plugin.onload(); ready();
  assert.equal(SWITCH_CLASSES.filter((c) => body.classSet.has(c)).length, 5, 'not every switch applied');
  plugin.onunload();
  assert.equal(SWITCH_CLASSES.filter((c) => body.classSet.has(c)).length, 0, 'a class outlived the plugin');
});

/* -------------------------------------------------------------- folders -- */

test('a configured folder gets the kind and the four properties the theme reads', async () => {
  const { plugin, tree, ready } = loadPlugin({
    saved: { folders: [{ path: 'Notes', kind: 'room', color: '#123456', colorPaper: '#654321', icon: 'lucide-sprout', label: 'My notes' }] },
  });
  await plugin.onload(); ready();
  const r = row(tree, 'Notes');
  assert.equal(r.getAttribute('data-icor-kind'), 'room', 'the row was not claimed as a room');
  assert.equal(r.style.getPropertyValue('--room-color'), '#123456');
  assert.equal(r.style.getPropertyValue('--room-color-paper'), '#654321');
  assert.equal(r.style.getPropertyValue('--room-label'), '"My notes"', 'the label is not a quoted CSS string');
  assert.match(r.style.getPropertyValue('--room-icon'), /^url\("data:image\/svg\+xml,/, 'the icon is not a data URI the theme can mask with');
  assert.ok(!r.style.getPropertyValue('--room-icon').includes('currentColor'),
    'the icon still says currentColor, which has nothing to inherit inside a data URI');
});

test('3.0 has no WiP: the folder path a member types into is never shown "03 WiP" as its example', async () => {
  const { plugin, openSettings } = loadPlugin({ saved: { folders: [{ path: '', kind: 'family', color: '#111111', icon: 'lucide-folder' }] } });
  await plugin.onload();
  const shown = openSettings().filter((s) => s.text).map((s) => s.text.placeholder);
  assert.ok(shown.length, 'no folder path field was drawn for a folder the member added');
  for (const p of shown) assert.ok(!/WiP/i.test(p), `a placeholder still names WiP: ${p}`);
});

test('a folder nobody configured is never touched', async () => {
  const { plugin, tree, ready } = loadPlugin({ saved: { folders: [{ path: 'Notes', kind: 'family', color: '#111111', icon: 'lucide-folder' }] } });
  await plugin.onload(); ready();
  const untouched = row(tree, '03 Clients');
  assert.ok(!untouched.hasAttribute('data-icor-kind'), 'an unconfigured ICOR room was claimed; the theme owns it');
  assert.equal(untouched.style.cssText, '', 'an unconfigured row got inline properties');
});

test('a room with no label gets the folder name minus its sort prefix', async () => {
  const { plugin, tree, ready } = loadPlugin({ saved: { folders: [{ path: '03 Clients', kind: 'room', color: '#111111', icon: 'lucide-folder' }] } });
  await plugin.onload(); ready();
  assert.equal(row(tree, '03 Clients').style.getPropertyValue('--room-label'), '"Clients"');
});

test('kind "none" claims the row and clears every property, so the theme leaves it alone', async () => {
  const { plugin, tree, ready } = loadPlugin({ saved: { folders: [{ path: '06 AI Team', kind: 'none', color: '#111111', icon: 'lucide-bot' }] } });
  await plugin.onload(); ready();
  const r = row(tree, '06 AI Team');
  assert.equal(r.getAttribute('data-icor-kind'), 'none');
  assert.equal(r.style.cssText, '', 'a "none" row still carries properties');
});

test('removing a folder from settings releases its row completely', async () => {
  const { plugin, tree, ready } = loadPlugin({ saved: { folders: [{ path: 'Notes', kind: 'family', color: '#111111', icon: 'lucide-folder' }] } });
  await plugin.onload(); ready();
  assert.ok(row(tree, 'Notes').hasAttribute('data-icor-kind'), 'not claimed to begin with');
  plugin.settings.folders = [];
  await plugin.saveSettings();
  const r = row(tree, 'Notes');
  assert.ok(!r.hasAttribute('data-icor-kind'), 'the kind attribute survived removal');
  assert.ok(!r.hasAttribute('data-icor-managed'), 'the managed marker survived removal');
  assert.equal(r.style.cssText, '', 'inline properties survived removal');
});

test('configuration comes back after the host rebuilds the tree', async () => {
  const { plugin, tree, buildRows, ready } = loadPlugin({ saved: { folders: [{ path: 'Notes', kind: 'family', color: '#111111', icon: 'lucide-folder' }] } });
  await plugin.onload(); ready();
  buildRows();
  assert.ok(!row(tree, 'Notes').hasAttribute('data-icor-kind'), 'the fixture did not actually rebuild');
  plugin.applyFolders();
  assert.equal(row(tree, 'Notes').getAttribute('data-icor-kind'), 'family', 'the row was not reclaimed after a rebuild');
});

test('unload releases every row it claimed', async () => {
  const { plugin, tree, ready } = loadPlugin({ icor: false, saved: { folders: [
    { path: 'Notes', kind: 'room', color: '#111111', icon: 'lucide-folder' },
    { path: 'Notes/Ideas', kind: 'family', color: '#222222', icon: 'lucide-folder' },
  ] } });
  await plugin.onload(); ready();
  assert.equal(tree.querySelectorAll('[data-icor-managed]').length, 2, 'not both rows claimed');
  plugin.onunload();
  assert.equal(tree.querySelectorAll('[data-icor-managed]').length, 0, 'a claimed row outlived the plugin');
  assert.equal(row(tree, 'Notes').style.cssText, '', 'inline properties outlived the plugin');
});

/* --------------------------------------------------------------- stages --
 * The ICOR stages colour the top folders (the Workbench layout, 2026-11-28):
 * Input 00 Daily Notes, 01 Inbox; Control 02 My Life, 03 Journal, 04 Notes,
 * 05 Contacts, 06 Sources, 10 Files, 11 Databases; Output 07 Planner,
 * 08 Workbench; Refine 09 AI. The colour comes from the vault's
 * _System/schema.json `stages`, and from a built-in map with the same values
 * when the schema has none. Folders are matched by their full name, never by
 * the number in front. */

const NEW_LAYOUT = ['00 Daily Notes', '01 Inbox', '02 My Life', '03 Journal', '03 Journal/2026', '04 Notes', '04 Notes/Meetings',
  '05 Contacts', '06 Sources', '07 Planner', '08 Workbench', '08 Workbench/2026-11-28 ICOR for Life 3.0 release', '09 AI', '09 AI/Log', '10 Files', '10 Files/Images', '11 Databases', 'Notes'];
const STAGES = (colors = {}) => ({
  input: { label: 'Input', color: colors.input || '#5271FC', folders: ['00 Daily Notes', '01 Inbox'] },
  control: { label: 'Control', color: colors.control || '#52F49A', folders: ['02 My Life', '03 Journal', '04 Notes', '05 Contacts', '06 Sources', '10 Files', '11 Databases'] },
  output: { label: 'Output', color: colors.output || '#FD63FF', folders: ['07 Planner', '08 Workbench'] },
  refine: { label: 'Refine', color: colors.refine || '#F8A73E', folders: ['09 AI'] },
});
const FOLDER_NOTES = {
  '00 Daily Notes': 'your raw writing, one note a day',
  '01 Inbox': 'anything not yet sorted',
  '02 My Life': 'the map of your life',
  '04 Notes': 'your knowledge',
  '06 Sources': 'what others made',
  '08 Workbench': 'work in progress',
  '09 AI': "your AI's own record",
  '10 Files': 'files only',
};
const STAGE_OF = {
  '00 Daily Notes': 'input', '01 Inbox': 'input',
  '02 My Life': 'control', '03 Journal': 'control', '04 Notes': 'control', '05 Contacts': 'control', '06 Sources': 'control',
  '10 Files': 'control', '11 Databases': 'control',
  '07 Planner': 'output', '08 Workbench': 'output',
  '09 AI': 'refine',
};
const color = (r) => r.style.getPropertyValue('--room-color').toLowerCase();

test('each new top folder gets its stage colour from the schema\'s stages, with an icon and its name minus the number', async () => {
  /* Colours the built-in map does not have, so the only way to get them is to have read the schema. */
  const mine = { input: '#123456', control: '#00aa55', output: '#aa00aa', refine: '#cc7700' };
  const { plugin, tree, ready } = loadPlugin({ folders: NEW_LAYOUT, schema: { schema: 1, folders: FOLDER_NOTES, stages: STAGES(mine) } });
  await plugin.onload(); ready();
  for (const [path, stage] of Object.entries(STAGE_OF)) {
    const r = row(tree, path);
    assert.equal(r.getAttribute('data-icor-kind'), 'room', `${path} is not drawn as a top folder`);
    assert.equal(color(r), mine[stage], `${path} does not carry the ${stage} colour from the schema`);
    assert.ok(r.style.getPropertyValue('--room-color-paper'), `${path} has no paper colour`);
    assert.match(r.style.getPropertyValue('--room-icon'), /^url\("data:image\/svg\+xml,/, `${path} has no icon`);
    assert.equal(r.style.getPropertyValue('--room-label'), JSON.stringify(path.replace(/^\d{2} /, '')), `${path} is not labelled by its name`);
    assert.equal(r.getAttribute('data-icor-stage'), stage, `${path} does not say which stage it belongs to`);
  }
  assert.ok(!row(tree, 'Notes').hasAttribute('data-icor-kind'), 'a folder in no stage was claimed');
});

test('a folder inside a stage folder takes the stage colour, a dated one too (0.13.0)', async () => {
  const { plugin, tree, ready } = loadPlugin({ folders: NEW_LAYOUT, schema: { folders: FOLDER_NOTES, stages: STAGES({ control: '#00aa55' }) } });
  await plugin.onload(); ready();
  const meetings = row(tree, '04 Notes/Meetings');
  assert.equal(meetings.getAttribute('data-icor-kind'), 'family');
  assert.equal(color(meetings), '#00aa55', 'Meetings does not carry its stage\'s colour');
  assert.match(meetings.style.getPropertyValue('--room-icon'), /messages-square/, 'Meetings lost its own icon');
  for (const p of ['03 Journal/2026', '08 Workbench/2026-11-28 ICOR for Life 3.0 release']) {
    const r = row(tree, p);
    assert.equal(r.getAttribute('data-icor-kind'), 'family', `${p} is left plain`);
    assert.equal(color(r), p.startsWith('03') ? '#00aa55' : '#fd63ff', `${p} does not carry its stage's colour`);
  }
});

test('a coloured folder hands its colour to its contents: the branch on its container (0.13.0)', async () => {
  const { plugin, tree, ready } = loadPlugin({ folders: NEW_LAYOUT, schema: { folders: FOLDER_NOTES, stages: STAGES({ output: '#aa00aa' }) } });
  await plugin.onload(); ready();
  const box = (p) => row(tree, p).parentElement;
  for (const p of ['08 Workbench', '08 Workbench/2026-11-28 ICOR for Life 3.0 release', '04 Notes/Meetings']) {
    assert.equal(box(p).getAttribute('data-icor-branch'), '1', `${p} does not hand its colour on`);
    assert.ok(box(p).style.getPropertyValue('--room-branch-paper'), `${p} hands on no paper colour`);
  }
  assert.equal(box('08 Workbench').style.getPropertyValue('--room-branch'), '#aa00aa');
  assert.ok(!box('Notes').hasAttribute('data-icor-branch'), 'a folder in no stage hands on a colour');
  plugin.onunload();
  assert.ok(!box('08 Workbench').hasAttribute('data-icor-branch'), 'unloading left the branch behind');
  assert.equal(box('08 Workbench').style.getPropertyValue('--room-branch'), '', 'unloading left the branch colour behind');
});

test('a schema without stages falls back to the built-in stage map', async () => {
  for (const schema of [{ schema: 1, folders: FOLDER_NOTES }, undefined, 'not json at all']) {
    const { plugin, tree, ready } = loadPlugin({ folders: NEW_LAYOUT, schema });
    await plugin.onload(); ready();
    const want = { input: '#5271fc', control: '#52f49a', output: '#fd63ff', refine: '#f8a73e' };
    for (const [path, stage] of Object.entries(STAGE_OF)) {
      assert.equal(color(row(tree, path)), want[stage], `${path} is not ${stage} with schema ${JSON.stringify(schema)}`);
    }
  }
});

test('a legacy schema that still says "rooms" works: its folders are coloured by stage and its descriptions shown', async () => {
  const legacy = ['00 Daily Scratchpad', '01 Inbox', '02 Planner', '04 Inner World', '05 Assets', '06 Outer World', '07 Databases'];
  const { plugin, tree, ready, openSettings } = loadPlugin({
    folders: legacy,
    schema: { schema: 1, rooms: { '04 Inner World': 'what you know and who you know', '02 Planner': 'tasks synced from your task apps' } },
  });
  await plugin.onload(); ready();
  assert.equal(color(row(tree, '04 Inner World')), '#52f49a', 'the Inner World of a vault before the stage layout is not Control');
  assert.equal(color(row(tree, '02 Planner')), '#fd63ff', 'the Planner of a vault before the stage layout is not Output');
  assert.equal(color(row(tree, '00 Daily Scratchpad')), '#5271fc');
  const descs = openSettings().map((x) => x.desc).join('\n');
  assert.match(descs, /what you know and who you know/, 'the description from "rooms" is not shown with its folder');
});

test('"06 AI Team" (2.x) is never coloured as Output: folders match by full name, not by number', async () => {
  for (const schema of [{ folders: FOLDER_NOTES, stages: STAGES() }, undefined]) {
    const { plugin, tree, ready } = loadPlugin({ folders: ['06 AI Team', '06 AI Team/Agents', '07 Planner', '03 WiP', '02 Somewhere Else'], schema });
    await plugin.onload(); ready();
    for (const p of ['06 AI Team', '06 AI Team/Agents', '03 WiP', '02 Somewhere Else']) {
      const r = row(tree, p);
      assert.ok(!r.hasAttribute('data-icor-kind'), `${p} was claimed for a stage`);
      assert.equal(r.style.cssText, '', `${p} carries a colour`);
    }
    assert.equal(color(row(tree, '07 Planner')), '#fd63ff');
  }
});

test('a member\'s own folder settings win over the stage colour', async () => {
  const { plugin, tree, ready } = loadPlugin({
    folders: NEW_LAYOUT,
    schema: { folders: FOLDER_NOTES, stages: STAGES() },
    saved: { folders: [
      { path: '02 My Life', kind: 'room', color: '#ff0000', colorPaper: '#880000', icon: 'heart', label: 'Mine' },
      { path: '07 Planner', kind: 'none' },
    ] },
  });
  await plugin.onload(); ready();
  const inner = row(tree, '02 My Life');
  assert.equal(color(inner), '#ff0000', 'the stage colour beat the member\'s');
  assert.equal(inner.style.getPropertyValue('--room-label'), '"Mine"');
  const planner = row(tree, '07 Planner');
  assert.equal(planner.getAttribute('data-icor-kind'), 'none', 'the member switched the Planner off and it is still drawn');
  assert.equal(planner.style.cssText, '');
  assert.equal(color(row(tree, '06 Sources')), '#52f49a', 'the folders the member left alone lost their stage colour');
});

test('a schema colour that is not a colour never reaches the row', async () => {
  const bad = STAGES({ input: 'red;} body{display:none' });
  const { plugin, tree, ready } = loadPlugin({ folders: NEW_LAYOUT, schema: { stages: bad } });
  await plugin.onload(); ready();
  const v = color(row(tree, '00 Daily Notes'));
  assert.ok(!/[;{}]/.test(v), `a schema value went into the style as written: ${v}`);
  assert.equal(v, '#5271fc', 'a broken stage colour does not fall back to the built-in one');
});

test('no member-visible settings text says room, scaffold, local folder, full stack or harness', async () => {
  const { plugin, ready, openSettings } = loadPlugin({
    folders: NEW_LAYOUT,
    schema: { folders: FOLDER_NOTES, stages: STAGES() },
    saved: { folders: [{ path: 'Notes', kind: 'room', color: '#111111', icon: 'folder' }, { path: '02 Inner World', kind: 'family', color: '#222222' }] },
  });
  await plugin.onload(); ready();
  const words = [];
  for (const x of openSettings()) {
    words.push(x.name, x.desc);
    if (x.text) words.push(x.text.placeholder);
    if (x.button) words.push(x.button.text);
    for (const d of x.dropdowns || []) for (const [, label] of d.options) words.push(label);
    for (const b of x.extraButtons || []) words.push(b.tooltip);
  }
  assert.ok(words.length > 30, 'the settings tab drew almost nothing; the check would pass on an empty tab');
  const bad = words.filter((w) => /\brooms?\b|scaffold|local folder|full stack|harness/i.test(w));
  assert.deepEqual(bad, [], 'settings text a member reads uses a word it must not');
  assert.ok(words.some((w) => /\bstage/i.test(w)), 'the settings never mention the ICOR stages');
});

test('the ICOR folder list shows the stage folders that exist, by full name, starting from the stage colour', async () => {
  const { plugin, ready } = loadPlugin({ folders: ['00 Daily Notes', '02 Inner World', '02 Inner World/Journal', '06 AI Team', 'Notes'] });
  await plugin.onload(); ready();
  const rows = plugin.constructor.resolveIcorFolders(plugin.app, plugin.stageMap);
  const paths = Array.from(rows, (r) => r.path);
  assert.deepEqual(paths.sort(), ['00 Daily Notes', '02 Inner World', '02 Inner World/Journal'], `listed: ${paths}`);
  const inner = rows.find((r) => r.path === '02 Inner World');
  assert.equal(inner.defaults.kind, 'room');
  assert.equal(inner.defaults.color.toLowerCase(), '#52f49a');
  assert.equal(inner.defaults.icon, 'sprout');
  assert.equal(inner.defaults.label, 'Inner World');
  assert.equal(inner.stage.key, 'control');
});

test('editing a stage folder stores an override starting from the stage\'s values', async () => {
  const { plugin, tree, ready, savedData } = loadPlugin({ folders: ['02 Inner World', '02 Inner World/Journal', '00 Daily Notes'] });
  await plugin.onload(); ready();
  const journal = plugin.constructor.resolveIcorFolders(plugin.app, plugin.stageMap).find((r) => r.path === '02 Inner World/Journal');
  await plugin.overrideFolder(journal.defaults, { color: '#ff0000' });
  const stored = savedData.value.folders.find((f) => f.path === '02 Inner World/Journal');
  assert.ok(stored, 'no override was stored');
  assert.equal(stored.color, '#ff0000', 'the change was not stored');
  assert.equal(stored.icon, 'notebook-pen', 'the override lost its icon; changing one thing changed two');
  assert.ok(stored.colorPaper, 'the override lost the paper colour');
  const r = row(tree, '02 Inner World/Journal');
  assert.equal(r.getAttribute('data-icor-kind'), 'family');
  assert.equal(color(r), '#ff0000');
});

test('resetting a stage folder removes the override and gives it its stage colour back', async () => {
  const { plugin, tree, ready, savedData } = loadPlugin({ folders: ['02 Inner World', '00 Daily Notes'] });
  await plugin.onload(); ready();
  const inner = plugin.constructor.resolveIcorFolders(plugin.app, plugin.stageMap).find((r) => r.path === '02 Inner World');
  await plugin.overrideFolder(inner.defaults, { color: '#ff0000' });
  assert.equal(color(row(tree, '02 Inner World')), '#ff0000');
  await plugin.resetFolder('02 Inner World');
  assert.equal(savedData.value.folders.length, 0, 'the override survived the reset');
  assert.equal(color(row(tree, '02 Inner World')), '#52f49a', 'the reset did not bring the stage colour back');
});

test('only what the member changed is stored: stage colours are never written to settings', async () => {
  const { plugin, ready, savedData } = loadPlugin({ folders: NEW_LAYOUT, schema: { stages: STAGES() } });
  await plugin.onload(); ready();
  plugin.constructor.resolveIcorFolders(plugin.app, plugin.stageMap);
  await plugin.saveSettings();
  assert.ok(!savedData.value.folders || savedData.value.folders.length === 0,
    'the stage colours were stored as overrides; the schema is where they live');
});

test('unload takes the stage colours off every row', async () => {
  const { plugin, tree, ready } = loadPlugin({ folders: NEW_LAYOUT });
  await plugin.onload(); ready();
  assert.ok(tree.querySelectorAll('[data-icor-managed]').length >= 7, 'the stage folders were not claimed');
  plugin.onunload();
  assert.equal(tree.querySelectorAll('[data-icor-managed]').length, 0);
  assert.ok(!row(tree, '02 My Life').hasAttribute('data-icor-stage'), 'the stage attribute outlived the plugin');
});

/* ------------------------------------------------------------ positives -- */

test('every switch reads as ON in a plain vault, and the body carries no theme class', async () => {
  /* The names say "banner", "handwriting", "room icons": ON means shown.
     The theme's classes are the negations, so a fresh vault has none. */
  const { plugin, body, ready } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  for (const k of ['showRibbon', 'showControls', 'showBanner', 'roomIcons', 'handwriting']) {
    assert.equal(plugin.settings[k], true, `${k} is not ON by default`);
  }
  assert.equal(SWITCH_CLASSES.filter((c) => body.classSet.has(c)).length, 0, 'a theme class is on body with every switch ON');
});

test('settings saved by 0.5.x with the old negative keys migrate by inversion', async () => {
  const { plugin, body, ready, savedData } = loadPlugin({ saved: { ribbonBack: true, hideRibbon: true, reduceChrome: false, hideBanner: true, roomsOff: false, noHand: true, tocEnabled: true, tocDepth: 2 } });
  await plugin.onload(); ready();
  assert.equal(plugin.settings.showRibbon, false, 'hideRibbon:true did not become showRibbon:false');
  assert.equal(plugin.settings.showControls, true, 'reduceChrome:false did not become showControls:true');
  assert.equal(plugin.settings.showBanner, false);
  assert.equal(plugin.settings.roomIcons, true);
  assert.equal(plugin.settings.handwriting, false);
  for (const k of ['hideRibbon', 'reduceChrome', 'hideBanner', 'roomsOff', 'noHand', 'tocEnabled', 'tocDepth']) {
    assert.ok(!(k in plugin.settings), `the old key ${k} survived migration; the file would carry both answers`);
  }
  assert.ok(body.classSet.has('icor-hide-ribbon'), 'the migrated ribbon choice was not applied');
  assert.ok(body.classSet.has('inkline-no-hand'), 'the migrated handwriting choice was not applied');
  assert.ok(!body.classSet.has('icor-scaffold-chrome'));
});

/* ------------------------------------------------------- ribbon hiding -- */

const INKLINE = 'ICOR for Life - INKLINE';
const ribbonRow = (open) => open().find((s) => s.name === 'Left ribbon');

test('the ribbon class is set even on a host whose ribbon has a toggle, and the toggle is never called', async () => {
  const calls = [];
  const { plugin, body, ready } = loadPlugin({ icor: true, saved: { showRibbon: false, ribbonBack: true }, leftRibbon: { toggle: (v) => calls.push(v) } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has('icor-hide-ribbon'), 'the class is what the theme and the fallback rule read');
  plugin.settings.showRibbon = true;
  await plugin.saveSettings();
  assert.ok(!body.classSet.has('icor-hide-ribbon'));
  assert.deepEqual(calls, [], 'workspace.leftRibbon.toggle is not in obsidian.d.ts');
});

test('turning the switch back on and unloading both bring the ribbon back', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true, saved: { showRibbon: false, ribbonBack: true } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has('icor-hide-ribbon'));
  plugin.settings.showRibbon = true;
  await plugin.saveSettings();
  assert.ok(!body.classSet.has('icor-hide-ribbon'), 'the switch did not bring the ribbon back');
  plugin.settings.showRibbon = false;
  await plugin.saveSettings();
  assert.ok(body.classSet.has('icor-hide-ribbon'));
  plugin.onunload();
  assert.ok(!body.classSet.has('icor-hide-ribbon'), 'unload left the ribbon hidden');
});

test('the fallback rule hides the ribbon only under the class, the way INKLINE does, and can be undone', () => {
  const css = readFileSync(resolve(repo, 'styles.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  // the hide rules only: the ribbon-in-sections rules (0.14.0) arrange it and are guarded by their own class
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, sel]) => /ribbon/.test(sel) && !/icor-ribbon-/.test(sel));
  assert.equal(rules.length, 2, 'the hide rule and the macOS inset');
  for (const [, sel, body] of rules) {
    for (const part of sel.split(',')) assert.match(part.trim(), /^body(\.[\w-]+|:not\([^)]*\))*\.icor-hide-ribbon\b/, `unscoped: ${part.trim()}`);
    assert.ok(!body.includes('!important'), 'a rule that outranks the switch is the 1.4.0 snippet bug again');
  }
  assert.ok(rules.some(([, sel, body]) => sel.trim() === 'body.icor-hide-ribbon .workspace-ribbon.mod-left' && /display:\s*none/.test(body)));
});

test('the ribbon hint shows when the ribbon is hidden on another theme, and only then', async () => {
  for (const [opts, shown] of [
    [{ theme: 'Minimal' }, true],
    [{ theme: '' }, true],
    [{ customTheme: 'Minimal' }, true],
    [{ theme: INKLINE }, false],
    [{ customTheme: INKLINE }, false],
    [{}, false],
    [{ theme: 42 }, false],
  ]) {
    /* A member who switched the ribbon off (0.10.2: a first run no longer does). */
    const { plugin, openSettings, ready } = loadPlugin({ icor: true, saved: { showRibbon: false, ribbonBack: true }, ...opts });
    await plugin.onload(); ready();
    const { desc } = ribbonRow(openSettings);
    assert.equal(desc.includes('INKLINE is not the active theme'), shown, JSON.stringify(opts));
    assert.ok(!/may not be applied|native/i.test(desc), 'the old guesswork text');
  }
});

test('the ribbon hint follows the switch and raises no notice', async () => {
  const { plugin, openSettings, notices, ready } = loadPlugin({ icor: true, theme: 'Minimal', saved: { showRibbon: false, ribbonBack: true } });
  await plugin.onload(); ready();
  const row = ribbonRow(openSettings);
  assert.match(row.desc, /INKLINE is not the active theme/);
  await row.toggle.cb(true);
  assert.ok(!row.desc.includes('INKLINE is not the active theme'), 'a visible ribbon needs no hint');
  await row.toggle.cb(false);
  assert.match(row.desc, /INKLINE is not the active theme/);
  assert.deepEqual(notices, []);
});

test('with Style Settings on, this plugin still leaves the ribbon class alone', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true, saved: { showRibbon: false, ribbonBack: true }, styleSettings: true, theme: 'Minimal' });
  await plugin.onload(); ready();
  assert.ok(!body.classSet.has('icor-hide-ribbon'));
});

/* -------------------------------------------------------------- outline -- */

test('outline depth puts exactly one depth class on body, or none for all levels', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  const depthClasses = () => [...body.classSet].filter((c) => c.startsWith('icor-outline-depth-'));
  assert.deepEqual(depthClasses(), [], 'a depth class is on body with depth 0 (all levels)');
  plugin.settings.outlineDepth = 2;
  await plugin.saveSettings();
  assert.deepEqual(depthClasses(), ['icor-outline-depth-2']);
  plugin.settings.outlineDepth = 4;
  await plugin.saveSettings();
  assert.deepEqual(depthClasses(), ['icor-outline-depth-4'], 'the old depth class stayed on body beside the new one');
  plugin.settings.outlineDepth = 0;
  await plugin.saveSettings();
  assert.deepEqual(depthClasses(), [], 'depth 0 left a class behind');
});

test('outline depth is applied even when Style Settings owns the five switches', async () => {
  /* Style Settings owns the theme's classes; the outline depth is this
     plugin's own and must not be silenced with them. */
  const { plugin, body, ready } = loadPlugin({ icor: false, styleSettings: true, saved: { outlineDepth: 3 } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has('icor-outline-depth-3'), 'outline depth was skipped because Style Settings is installed');
});

test('unload removes the outline depth class', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: false, saved: { outlineDepth: 3 } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has('icor-outline-depth-3'));
  plugin.onunload();
  assert.ok(![...body.classSet].some((c) => c.startsWith('icor-outline-depth-')), 'the depth class outlived the plugin');
});

/* ----------------------------------------------------------- status bar -- */

const COLLAPSED = 'icor-status-bar-collapsed';
const HOVER_REVEAL = 'icor-status-bar-hover-reveal';
const zoneOf = (body) => body.children.find((c) => c.classSet.has('icor-status-bar-zone')) || null;
const fabOf = (body) => body.querySelector('.icor-status-bar-zone .icor-status-bar-expand');
const itemOf = (bar) => bar.children.find((c) => c.classSet.has('icor-status-bar-collapse')) || null;
const toggleCommand = (commands) => commands.find((c) => c.id === 'toggle-status-bar');
const styles = readFileSync(resolve(repo, 'styles.css'), 'utf8');

/* The declarations of the FIRST rule whose selector list contains `selector`
   verbatim, as a map. Comments are stripped first so a commented-out rule
   cannot pass. */
function declarationsOf(css, selector) {
  const bare = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const re = /([^{}]+)\{([^{}]*)\}/g;
  let m;
  while ((m = re.exec(bare))) {
    const selectors = m[1].split(',').map((x) => x.trim());
    if (!selectors.includes(selector)) continue;
    const out = {};
    for (const d of m[2].split(';')) {
      const i = d.indexOf(':');
      if (i > 0) out[d.slice(0, i).trim()] = d.slice(i + 1).trim();
    }
    return out;
  }
  return null;
}

test('collapsible by default, unfolded by default: the item sits at the left edge, the bar is untouched', async () => {
  const { plugin, body, statusBar, ready } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  assert.equal(plugin.settings.statusBarCollapsible, true, 'the feature is not on by default');
  assert.equal(plugin.settings.statusBarCollapsed, false, 'a fresh vault starts folded');
  assert.ok(!body.classSet.has(COLLAPSED), 'the collapsed class is on body while unfolded');
  const item = itemOf(statusBar);
  assert.ok(item, 'no collapse item in the bar');
  assert.equal(statusBar.children[0], item, 'the collapse item is not the first thing in the bar');
  assert.equal(item.getAttribute('aria-label'), 'Fold status bar to the right');
  assert.equal(item.getAttribute('role'), 'button', 'the item is not reachable as a button');
  assert.ok(statusBar.children.some((c) => c.classSet.has('plugin-word-count')), 'a core item went missing');
  assert.ok(zoneOf(body), 'no hit zone on the body');
  assert.ok(fabOf(body), 'no expand button inside the zone');
  assert.equal(fabOf(body).getAttribute('aria-label'), 'Unfold status bar to the left');
});

test('the glyphs point the way the bar moves: the button left (it unfolds that way), the item right (it folds that way)', async () => {
  const { plugin, body, statusBar, ready } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  assert.equal(fabOf(body).getAttribute('data-icon'), 'chevron-left', 'the round button does not point left');
  assert.equal(itemOf(statusBar).getAttribute('data-icon'), 'chevron-right', 'the item does not point right');
});

test('the hover reveal is on by default, is a body class, and follows its setting', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: false, saved: { statusBarCollapsed: true } });
  await plugin.onload(); ready();
  assert.equal(plugin.settings.statusBarButtonOnHover, true, 'the reveal is not on by default');
  assert.ok(body.classSet.has(HOVER_REVEAL), 'the reveal class is missing from body');
  plugin.settings.statusBarButtonOnHover = false;
  await plugin.saveSettings();
  assert.ok(!body.classSet.has(HOVER_REVEAL), 'the reveal class outlived its setting');
  plugin.settings.statusBarButtonOnHover = true;
  await plugin.saveSettings();
  assert.ok(body.classSet.has(HOVER_REVEAL), 'the reveal class did not come back');
  plugin.onunload();
  assert.ok(!body.classSet.has(HOVER_REVEAL), 'the reveal class outlived the plugin');
});

test('styles.css: with the reveal on, the folded button rests invisible and shows on hover of the zone and on keyboard focus', () => {
  const rest = declarationsOf(styles, 'body.icor-status-bar-collapsed.icor-status-bar-hover-reveal .icor-status-bar-expand');
  assert.ok(rest, 'no rest rule for the folded button under the reveal class');
  assert.equal(rest.opacity, '0', 'the button is not invisible at rest');
  assert.match(rest.transition || '', /^opacity /, 'the reveal is not a transition on opacity');
  const hover = declarationsOf(styles, 'body.icor-status-bar-collapsed.icor-status-bar-hover-reveal .icor-status-bar-zone:hover .icor-status-bar-expand');
  assert.equal(hover && hover.opacity, '1', 'hovering the zone does not reveal the button');
  const focus = declarationsOf(styles, 'body.icor-status-bar-collapsed.icor-status-bar-hover-reveal .icor-status-bar-expand:focus-visible');
  assert.equal(focus && focus.opacity, '1', 'keyboard focus does not reveal the button; a keyboard user would tab onto nothing');
  const zone = declarationsOf(styles, 'body.icor-status-bar-collapsed .icor-status-bar-zone');
  assert.equal(zone && zone.width, 'var(--size-4-16, 64px)', 'the hit zone is not the 64px square');
  assert.equal(zone && zone.height, 'var(--size-4-16, 64px)', 'the hit zone is not the 64px square');
});

test('the item folds the bar, the round button unfolds it, and the fold is saved', async () => {
  const { plugin, body, statusBar, ready, savedData } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  itemOf(statusBar).click();
  await new Promise((r) => setTimeout(r, 0));
  assert.ok(body.classSet.has(COLLAPSED), 'clicking the item did not fold the bar');
  assert.equal(savedData.value.statusBarCollapsed, true, 'the fold was not saved');
  fabOf(body).click();
  await new Promise((r) => setTimeout(r, 0));
  assert.ok(!body.classSet.has(COLLAPSED), 'clicking the round button did not unfold the bar');
  assert.equal(savedData.value.statusBarCollapsed, false, 'the unfold was not saved');
});

test('a saved fold survives a reload', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: false, saved: { statusBarCollapsed: true } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has(COLLAPSED), 'the bar came back unfolded after a reload');
});

test('the command "Toggle status bar" flips the fold, and is offered only while the feature is on', async () => {
  const { plugin, body, commands, ready } = loadPlugin({ icor: false });
  await plugin.onload(); ready();
  const cmd = toggleCommand(commands);
  assert.ok(cmd, 'no toggle-status-bar command registered');
  assert.equal(cmd.name, 'Toggle status bar');
  assert.equal(cmd.checkCallback(true), true, 'the command is not offered while the feature is on');
  cmd.checkCallback(false);
  await new Promise((r) => setTimeout(r, 0));
  assert.ok(body.classSet.has(COLLAPSED), 'the command did not fold the bar');
  plugin.settings.statusBarCollapsible = false;
  await plugin.saveSettings();
  assert.equal(cmd.checkCallback(true), false, 'the command is offered while the feature is off; a hotkey to it would do nothing');
});

test('off leaves core untouched: no class, no item, no button, even with a saved fold', async () => {
  const { plugin, body, statusBar, ready } = loadPlugin({ icor: false, saved: { statusBarCollapsible: false, statusBarCollapsed: true } });
  await plugin.onload(); ready();
  assert.ok(!body.classSet.has(COLLAPSED), 'a saved fold was applied while the feature is off');
  assert.equal(itemOf(statusBar), null, 'an item was put in the bar while the feature is off');
  assert.equal(zoneOf(body), null, 'a hit zone was put on the body while the feature is off');
  assert.equal(fabOf(body), null, 'a round button was put on the body while the feature is off');
  assert.equal(statusBar.children.length, 1, 'the bar is not exactly as the host built it');
});

test('switching the feature off takes everything down, switching it on brings it back once', async () => {
  const { plugin, body, statusBar, ready } = loadPlugin({ icor: false, saved: { statusBarCollapsed: true } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has(COLLAPSED));
  plugin.settings.statusBarCollapsible = false;
  await plugin.saveSettings();
  assert.ok(!body.classSet.has(COLLAPSED), 'the class outlived the switch');
  assert.equal(itemOf(statusBar), null, 'the item outlived the switch');
  assert.equal(fabOf(body), null, 'the round button outlived the switch');
  plugin.settings.statusBarCollapsible = true;
  await plugin.saveSettings();
  await plugin.saveSettings();
  assert.equal(statusBar.children.filter((c) => c.classSet.has('icor-status-bar-collapse')).length, 1, 'more than one item after re-enabling');
  assert.equal(body.children.filter((c) => c.classSet.has('icor-status-bar-zone')).length, 1, 'more than one hit zone after re-enabling');
  assert.equal(body.querySelectorAll('.icor-status-bar-expand').length, 1, 'more than one round button after re-enabling');
  assert.ok(body.classSet.has(COLLAPSED), 'the remembered fold did not come back with the feature');
});

test('the status bar is this plugin\'s own and is applied even when Style Settings owns the five switches', async () => {
  const { plugin, body, statusBar, ready } = loadPlugin({ icor: false, styleSettings: true, saved: { statusBarCollapsed: true } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has(COLLAPSED), 'the fold was skipped because Style Settings is installed');
  assert.ok(itemOf(statusBar), 'the item was skipped because Style Settings is installed');
});

test('unload restores the bar fully and removes the round button', async () => {
  const { plugin, body, statusBar, ready } = loadPlugin({ icor: false, saved: { statusBarCollapsed: true } });
  await plugin.onload(); ready();
  assert.ok(body.classSet.has(COLLAPSED));
  plugin.onunload();
  assert.ok(!body.classSet.has(COLLAPSED), 'the collapsed class outlived the plugin; the bar would stay hidden with nothing to unhide it');
  assert.equal(itemOf(statusBar), null, 'the item outlived the plugin');
  assert.equal(zoneOf(body), null, 'the hit zone outlived the plugin');
  assert.equal(fabOf(body), null, 'the round button outlived the plugin');
  assert.ok(statusBar.children.some((c) => c.classSet.has('plugin-word-count')), 'a core item went missing on unload');
});

/* --------------------------------------------------------- auto-reveal --
 *
 * "Auto-reveal current file" is Obsidian's own switch and the host gives it
 * exactly one surface: a button on the file-explorer toolbar. It registers no
 * command for it (measured against the 1.13.7 bundle: eight `file-explorer:`
 * command ids, none of them touches autoReveal), so a suite that reduces that
 * toolbar has to carry the switch itself or the setting is gone.
 *
 * These gates measure the leaf, not the source: what was SENT to
 * `setViewState`, what came back from `getViewState`, and what the notice
 * said. A grep for `autoReveal` would stay green on a plugin that reads the
 * state and never writes it.
 */

const autoRevealCommand = (commands) =>
  commands.find((c) => c.id === 'toggle-auto-reveal') || null;

test('the command exists and is named for what it does', async () => {
  const { plugin, commands, ready } = loadPlugin({ icor: true });
  await plugin.onload(); ready();
  const cmd = autoRevealCommand(commands);
  assert.ok(cmd, 'no toggle-auto-reveal command was registered');
  assert.equal(cmd.name, 'Toggle auto-reveal current file in the file explorer',
    'the command name has to say which control it flips; the palette is the only place a user meets it');
});

test('the command withdraws when there is no file explorer to flip', async () => {
  const { plugin, commands, ready } = loadPlugin({ icor: true, explorerLeaf: null });
  await plugin.onload(); ready();
  const cmd = autoRevealCommand(commands);
  assert.equal(cmd.checkCallback(true), false,
    'the command offered itself with the core File explorer off, so its hotkey would do nothing');
  assert.equal(plugin.autoRevealState(), null,
    'the state must be null rather than false when there is no leaf; false is an answer the plugin invented');
});

test('the command flips the leaf, both ways, through setViewState', async () => {
  const { plugin, commands, leafCalls, ready } = loadPlugin({ icor: true, explorerLeaf: false });
  await plugin.onload(); ready();
  assert.equal(plugin.autoRevealState(), false, 'the starting state was not read off the leaf');

  await plugin.toggleAutoReveal();
  assert.equal(leafCalls.length, 1, 'the first toggle wrote nothing to the leaf');
  assert.equal(leafCalls[0].state.autoReveal, true, 'OFF did not become ON');
  assert.equal(plugin.autoRevealState(), true, 'the leaf did not take the new state');

  await plugin.toggleAutoReveal();
  assert.equal(leafCalls[1].state.autoReveal, false, 'ON did not become OFF');
});

test('the write keeps the view type and the rest of the state, and never steals focus', async () => {
  const { plugin, leafCalls, ready } = loadPlugin({ icor: true, explorerLeaf: false });
  await plugin.onload(); ready();
  await plugin.toggleAutoReveal();
  const sent = leafCalls[0];
  assert.equal(sent.type, 'file-explorer',
    'the view type changed, which makes the host rebuild the view and drop the tree\'s scroll and open folders');
  assert.equal(sent.state.sortOrder, 'alphabetical', 'the sort order was dropped from the state');
  assert.equal(sent.state.searchQuery, '', 'the rest of the view state was not carried over');
  assert.ok(!('active' in sent),
    'the write carries `active`, which pulls focus into the sidebar; this command is used from the note being written');
});

test('the flip is handed to the host to persist', async () => {
  const { plugin, saveLayoutCalls, ready } = loadPlugin({ icor: true, explorerLeaf: false });
  await plugin.onload(); ready();
  await plugin.toggleAutoReveal();
  assert.equal(saveLayoutCalls.n, 1,
    'requestSaveLayout was not called, so the flip is lost on the next start: a same-type setViewState '
    + 'does not trigger a layout save on its own');
});

test('the notice names the state it landed in, not the act', async () => {
  const { plugin, notices, ready } = loadPlugin({ icor: true, explorerLeaf: false });
  await plugin.onload(); ready();
  await plugin.toggleAutoReveal();
  assert.equal(notices.length, 1, 'the toggle showed no notice');
  assert.match(notices[0], /\bON\b/, 'the notice does not say the state is now ON');
  await plugin.toggleAutoReveal();
  assert.match(notices[1], /\bOFF\b/, 'the notice does not say the state is now OFF');
  for (const n of notices) {
    assert.ok(!/[–—]/.test(n), `the notice carries an em or en dash: ${n}`);
  }
});

test('the state is never copied into data.json', async () => {
  const { plugin, savedData, ready } = loadPlugin({ icor: false, explorerLeaf: false });
  await plugin.onload(); ready();
  await plugin.toggleAutoReveal();
  const written = JSON.stringify(savedData.value || {});
  assert.ok(!written.includes('autoReveal'),
    'the plugin kept its own copy of a setting Obsidian already owns; two writers on one setting is the '
    + 'fight applyChrome steps out of when Style Settings is installed');
});

test('the settings toggle mirrors the live leaf and writes back to it', async () => {
  const { plugin, openSettings, leafCalls, ready } = loadPlugin({ icor: true, explorerLeaf: true });
  await plugin.onload(); ready();

  const shown = openSettings().find((s) => s.name === 'Auto-reveal current file');
  assert.ok(shown, 'the settings tab has no auto-reveal row');
  assert.equal(shown.toggle.value, true,
    'the toggle did not read the live leaf, so it can show OFF while the file explorer is ON');

  await shown.toggle.cb(false);
  assert.equal(leafCalls.length, 1, 'the settings toggle wrote nothing to the leaf');
  assert.equal(leafCalls[0].state.autoReveal, false, 'the settings toggle did not turn it off');
  assert.equal(plugin.autoRevealState(), false, 'the leaf did not take the settings toggle\'s value');
});

test('with the file explorer off the settings row explains rather than offering a dead switch', async () => {
  const { plugin, openSettings, ready } = loadPlugin({ icor: true, explorerLeaf: null });
  await plugin.onload(); ready();
  const shown = openSettings().find((s) => s.name === 'Auto-reveal current file');
  assert.ok(shown, 'the auto-reveal row disappeared entirely; the user is left with no explanation');
  assert.equal(shown.toggle, null, 'a toggle was offered with no leaf behind it');
  assert.match(shown.desc, /File explorer is off/,
    'the row does not say why there is nothing to switch');
});

/* THE CAPABILITY PROBE (Flint I-1, review of 0.7.0, 2026-09-17).
 *
 * The manifest floors at Obsidian 1.5.0 and the setting arrived in 1.8.3, so
 * this plugin will load on hosts whose file explorer has never heard of
 * `autoReveal`. Those hosts emit no key and ignore one on write. Reading the
 * absence as `false` is the dead switch this release says it refuses to ship:
 * the command would offer itself, the write would go nowhere, and the notice
 * would report ON. The key's PRESENCE is the probe, so the gate feeds a leaf
 * whose state simply does not carry it.
 */
test('a host older than the setting is told apart from the setting being off', async () => {
  const { plugin, commands, leafCalls, openSettings, ready } = loadPlugin({ icor: true, explorerLeaf: 'legacy' });
  await plugin.onload(); ready();

  assert.equal(plugin.autoRevealState(), null,
    'a file explorer that emits no autoReveal key was read as OFF; that is a host without the setting, '
    + 'not a setting turned off, and false here is an answer the plugin invented');

  const cmd = autoRevealCommand(commands);
  assert.equal(cmd.checkCallback(true), false,
    'the command offered itself on an Obsidian older than 1.8.3, where its write goes nowhere');

  assert.equal(await plugin.toggleAutoReveal(), null, 'the toggle claimed to have done something');
  assert.equal(leafCalls.length, 0, 'the plugin wrote a key the host does not know');

  const shown = openSettings().find((s) => s.name === 'Auto-reveal current file');
  assert.equal(shown.toggle, null, 'a live toggle was offered on a host without the setting');
  assert.match(shown.desc, /older than 1\.8\.3/,
    'the row does not tell the member their Obsidian is too old, so the missing switch reads as a bug');
});

/* CARDINALITY. Without this the block above goes green on a harness that
   stopped handing the plugin a leaf at all. */
test('the auto-reveal gates are measuring a real leaf', async () => {
  const { plugin, ready } = loadPlugin({ icor: true, explorerLeaf: true });
  await plugin.onload(); ready();
  assert.equal(plugin.autoRevealState(), true,
    'the fixture leaf reports nothing, so every assertion above is about a plugin talking to no one');
});

/* ------------------------------------------------- look, _System, properties -- */

test('by default the Look is gradient, _System is hidden and the properties stay on top', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true });
  await plugin.onload(); ready();
  assert.ok(body.classList.contains('inkline-gradient'), 'the gradient Look class is missing');
  assert.ok(!body.classList.contains('inkline-flat'), 'both Look classes are on');
  assert.ok(body.classList.contains('icor-hide-system'), '_System is not hidden by default');
  assert.ok(!body.classList.contains('icor-props-bottom') && !body.classList.contains('icor-props-folding'), 'the properties moved without being asked');
});

test('properties under the note put one class on body, and unload takes it off', async () => {
  const { plugin, body, ready } = loadPlugin({ saved: { properties: 'bottom', look: 'flat', showSystem: true } });
  await plugin.onload(); ready();
  assert.ok(body.classList.contains('icor-props-bottom'));
  assert.ok(body.classList.contains('inkline-flat') && !body.classList.contains('inkline-gradient'));
  assert.ok(!body.classList.contains('icor-hide-system'), '_System is hidden although the member shows it');
  plugin.onunload();
  for (const c of ['icor-props-bottom', 'inkline-flat', 'icor-hide-system']) assert.ok(!body.classList.contains(c), `${c} stayed after unload`);
});

test('an ICOR for Life 3.0 vault keeps the ribbon and the file controls on first run', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true });
  plugin.app.vault.getAbstractFileByPath = (p) => (p === '_System/schema.json' ? {} : null);
  await plugin.onload(); ready();
  assert.equal(plugin.settings.showRibbon, true, 'the 3.0 README sends members to the ribbon, and it was hidden');
  assert.equal(plugin.settings.showControls, true);
  assert.ok(!body.classList.contains('icor-hide-ribbon'));
});

test('the Look, _System and the properties come over once from Objects, where they lived before 0.9.0', async () => {
  const { plugin, body, ready, savedData } = loadPlugin({ icor: true });
  plugin.app.vault.configDir = '.obsidian';
  plugin.app.vault.adapter = {
    exists: async (p) => p === '.obsidian/plugins/icor-for-life-objects/data.json',
    read: async () => JSON.stringify({ look: 'flat', showSystem: true, properties: 'collapsed', mentions: true }),
  };
  await plugin.onload(); ready();
  assert.equal(plugin.settings.look, 'flat');
  assert.equal(plugin.settings.showSystem, true);
  assert.equal(plugin.settings.properties, 'collapsed');
  assert.ok(body.classList.contains('inkline-flat'));
  assert.equal(savedData.value.properties, 'collapsed', 'the import was not saved, so it would run again');
  assert.ok(!('mentions' in savedData.value), 'a setting that is still Objects\' came along');
});

test('hidden in notes is Obsidian\'s own switch: set to Hidden, and back to Visible when the member picks another place', async () => {
  const { plugin, ready } = loadPlugin({ saved: { properties: 'sidebar' } });
  const config = { propertiesInDocument: 'visible' };
  plugin.app.vault.getConfig = (k) => config[k];
  plugin.app.vault.setConfig = (k, v) => { config[k] = v; };
  await plugin.onload(); ready();
  assert.equal(config.propertiesInDocument, 'hidden');
  plugin.settings.properties = 'top';
  await plugin.saveSettings();
  assert.equal(config.propertiesInDocument, 'visible');
});

test('when Obsidian\'s own switch says Hidden, the setting here says so too', async () => {
  const { plugin, ready } = loadPlugin({ saved: { properties: 'top' } });
  plugin.app.vault.getConfig = (k) => (k === 'propertiesInDocument' ? 'hidden' : undefined);
  plugin.app.vault.setConfig = () => {};
  await plugin.onload(); ready();
  assert.equal(plugin.settings.properties, 'sidebar');
});

/* Tom, 2026-11-23: every ICOR for Life plugin keeps its launcher in Obsidian's ribbon now, so the ribbon is never hidden
   for them, and a ribbon an earlier first run hid comes back, once. */
test('a 2.x ICOR vault keeps the ribbon and the file controls on first run too', async () => {
  const { plugin, body, ready } = loadPlugin({ icor: true });
  await plugin.onload(); ready();
  assert.equal(plugin.settings.showRibbon, true, 'the launchers live in the ribbon, and it was hidden');
  assert.equal(plugin.settings.showControls, true);
  assert.ok(!body.classList.contains('icor-hide-ribbon'));
});

test('a ribbon an earlier version hid comes back once, and stays as the member sets it after', async () => {
  const first = loadPlugin({ icor: true, saved: { showRibbon: false, showControls: false } });
  await first.plugin.onload(); first.ready();
  assert.equal(first.plugin.settings.showRibbon, true, 'the hidden ribbon did not come back');
  assert.equal(first.savedData.value.ribbonBack, true, 'the return was not saved, so it would run again');
  const later = loadPlugin({ icor: true, saved: { showRibbon: false, ribbonBack: true } });
  await later.plugin.onload(); later.ready();
  assert.equal(later.plugin.settings.showRibbon, false, 'a ribbon the member hid afterwards came back again');
});

test('the switches no longer say the actions moved to the file-tree toolbar', () => {
  assert.doesNotMatch(source, /routes every action it carried to the file-tree toolbar|reroutes all four and ships this off/);
});

/* ------------------------------------------ the file explorer's buttons --
 * 0.11.0 (Tom, 2026-11-23): the explorer's button row hidden by default, one
 * body class, CSS in styles.css; Collapse all and reveal-the-open-note in the
 * left ribbon; a setting brings the row back. */
const EXPLORER_CLASS = 'icor-hide-explorer-buttons';
const explorerRow = (open) => open().find((s) => s.name === "Show Obsidian's file explorer buttons");

test('the explorer\'s button row is hidden by default, in any vault', async () => {
  for (const icor of [true, false]) {
    const { plugin, body, ready } = loadPlugin({ icor });
    await plugin.onload(); ready();
    assert.ok(body.classSet.has(EXPLORER_CLASS), `icor=${icor}: the row was not hidden`);
  }
});

test('the setting brings Obsidian\'s row back and hides it again; unload gives it back', async () => {
  const { plugin, body, ready, openSettings, savedData } = loadPlugin({ saved: { ribbonBack: true } });
  await plugin.onload(); ready();
  const row = explorerRow(openSettings);
  assert.ok(row && row.toggle, 'no setting for the row');
  assert.equal(row.toggle.value, false, 'the setting is off by default');
  assert.match(row.desc, /left ribbon/);
  await row.toggle.cb(true);
  assert.ok(!body.classSet.has(EXPLORER_CLASS), 'turning it on did not bring the row back');
  assert.equal(savedData.value.showExplorerButtons, true);
  await explorerRow(openSettings).toggle.cb(false);
  assert.ok(body.classSet.has(EXPLORER_CLASS));
  plugin.onunload();
  assert.ok(!body.classSet.has(EXPLORER_CLASS), 'unload left the row hidden');
});

test('a saved choice to show the row is kept, and Style Settings does not take the class over', async () => {
  const shown = loadPlugin({ saved: { ribbonBack: true, showExplorerButtons: true } });
  await shown.plugin.onload(); shown.ready();
  assert.ok(!shown.body.classSet.has(EXPLORER_CLASS));
  const ss = loadPlugin({ styleSettings: true });
  await ss.plugin.onload(); ss.ready();
  assert.ok(ss.body.classSet.has(EXPLORER_CLASS), 'the class is this plugin\'s, not one of the five theme switches');
});

test('two ribbon icons, each with a tooltip that says what it does', async () => {
  const { plugin, ribbons, ready } = loadPlugin();
  await plugin.onload(); ready();
  const titles = ribbons.map((r) => r.title);
  assert.deepEqual(titles, ['Collapse all folders', 'Show the open note in the file tree']);
  for (const r of ribbons) assert.match(r.title, /^[A-Z][a-z]/);
});

test('Collapse all presses the host\'s own button, and the icon then offers to expand', async () => {
  const { plugin, ribbons, hostCollapse, ready } = loadPlugin();
  await plugin.onload(); ready();
  const [collapse] = ribbons;
  await collapse.cb();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(hostCollapse.clicks, 1);
  assert.equal(hostCollapse.folded, true);
  assert.equal(collapse.el.getAttribute('aria-label'), 'Expand all folders');
  assert.equal(collapse.el.attrs['data-icon'], 'chevrons-up-down');
  await collapse.cb();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(hostCollapse.clicks, 2);
  assert.equal(hostCollapse.folded, false);
  assert.equal(collapse.el.getAttribute('aria-label'), 'Collapse all folders');
  assert.equal(collapse.el.attrs['data-icon'], 'chevrons-down-up');
});

test('a tree that starts folded shows Expand on load', async () => {
  const { plugin, ribbons, ready } = loadPlugin({ allCollapsed: true });
  await plugin.onload(); ready();
  assert.equal(ribbons[0].el.getAttribute('aria-label'), 'Expand all folders');
});

test('the collapse command withdraws without a file tree, and a tree that cannot fold says what to do', async () => {
  const off = loadPlugin({ explorerLeaf: null });
  await off.plugin.onload(); off.ready();
  const cmd = off.commands.find((c) => c.id === 'collapse-all-folders');
  assert.ok(cmd, 'no collapse command');
  assert.equal(cmd.checkCallback(true), false);
  await off.ribbons[0].cb();
  await new Promise((r) => setTimeout(r, 0));
  assert.match(off.notices.join(' '), /file explorer core plugin/);
  const old = loadPlugin({ noTree: true });
  await old.plugin.onload(); old.ready();
  await old.ribbons[0].cb();
  await new Promise((r) => setTimeout(r, 0));
  assert.match(old.notices.join(' '), /no collapse button/);
});

test('Show the open note runs Obsidian\'s own reveal command, and says why when it cannot', async () => {
  const ok = loadPlugin();
  await ok.plugin.onload(); ok.ready();
  ok.ribbons[1].cb();
  assert.deepEqual(ok.ran, ['file-explorer:reveal-active-file']);
  assert.deepEqual(ok.notices, []);
  const none = loadPlugin({ activeFile: null });
  await none.plugin.onload(); none.ready();
  none.ribbons[1].cb();
  assert.match(none.notices.join(' '), /Open a note first/);
  assert.deepEqual(none.ran, [], 'nothing runs without an open note (the host would answer true anyway)');
  const off = loadPlugin({ revealWorks: false });
  await off.plugin.onload(); off.ready();
  off.ribbons[1].cb();
  assert.match(off.notices.join(' '), /file explorer core plugin/);
  assert.deepEqual(off.ran, []);
});

test('the row is only hidden: under the class, in the file explorer, the header (and the banner) stays', () => {
  const css = readFileSync(resolve(repo, 'styles.css'), 'utf8');
  const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].filter(([, sel]) => /nav-buttons-container|nav-header/.test(sel));
  assert.equal(rules.length, 1, 'one rule, no more');
  const [, sel, decl] = rules[0];
  assert.equal(sel.trim().split('\n').pop().trim(), 'body.icor-hide-explorer-buttons .workspace-leaf-content[data-type="file-explorer"] .nav-header > .nav-buttons-container');
  assert.match(decl, /^\s*display:\s*none;\s*$/);
});

test('nothing is written into the explorer\'s button row: it is only read and its own button pressed', async () => {
  /* The source: the row is named once, as a selector, and used only by document.querySelector. */
  assert.equal((source.match(/nav-buttons-container/g) || []).length, 1, 'the row is named in one place');
  assert.match(source, /const EXPLORER_ROW = '\.nav-buttons-container';/);
  assert.equal((source.match(/EXPLORER_ROW/g) || []).length, 2, 'declared, and read in one place');
  assert.match(source, /root\.querySelector\(EXPLORER_ROW\)/);
  assert.doesNotMatch(source, /nav-action-button|addNavButton/);
  /* The behaviour: load, both icons, the setting both ways, unload; the row has the same classes, attributes and
     children (the host's own glyph swap aside) as the host built it. */
  const { plugin, explorer, ribbons, ready, openSettings } = loadPlugin();
  const row = explorer.querySelector('.nav-buttons-container');
  const snap = () => JSON.stringify({ cls: [...row.classSet].sort(), attrs: row.attrs, kids: row.children.map((c) => [[...c.classSet].sort(), c.attrs]) });
  const before = snap();
  await plugin.onload(); ready();
  await ribbons[0].cb(); await ribbons[0].cb(); ribbons[1].cb();
  await new Promise((r) => setTimeout(r, 0));
  await explorerRow(openSettings).toggle.cb(true);
  await explorerRow(openSettings).toggle.cb(false);
  plugin.onunload();
  assert.equal(snap(), before, 'the row was changed');
});

test('a file tree Obsidian had not loaded yet is never unfolded by a press that offered Collapse', async () => {
  /* Measured in the demo vault, 2026-11-23: the tab was deferred, the icon said Collapse, the tree loaded all folded,
     and the press expanded. Now the tree stays folded and the icon catches up. */
  const { plugin, ribbons, hostCollapse, ready, commands } = loadPlugin({ deferred: true, allCollapsed: true });
  await plugin.onload(); ready();
  assert.equal(ribbons[0].el.getAttribute('aria-label'), 'Collapse all folders', 'nothing to read yet: the icon offers Collapse');
  await ribbons[0].cb();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(hostCollapse.clicks, 0, 'already folded, as the icon offered: nothing pressed');
  assert.equal(hostCollapse.folded, true);
  assert.equal(ribbons[0].el.getAttribute('aria-label'), 'Expand all folders');
  await commands.find((c) => c.id === 'collapse-all-folders').checkCallback(false);
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(hostCollapse.folded, false, 'from then on the host\'s button decides');
});

test('a deferred tree that is not folded yet is folded by the press that loads it', async () => {
  const { plugin, ribbons, hostCollapse, ready } = loadPlugin({ deferred: true, allCollapsed: false });
  await plugin.onload(); ready();
  await ribbons[0].cb();
  await new Promise((r) => setTimeout(r, 0));
  assert.equal(hostCollapse.clicks, 1);
  assert.equal(hostCollapse.folded, true);
});

/* THE RIBBON IN SECTIONS (0.14.0, Tom 2026-11-29): pinned icons on top in the pinned order, every other icon under
   More in Obsidian's order, the file-tree tools at the bottom, hidden icons untouched. */
test('the ribbon plan: pinned on top in their order, the rest under More, the file-tree tools at the bottom', () => {
  const stub = new Proxy({}, { get: () => class {} });
  const sandbox = { require: (n) => (n === 'obsidian' ? stub : nodeRequire(n)), module: { exports: {} }, window: {}, document: {} };
  sandbox.exports = sandbox.module.exports;
  vm.runInNewContext(source, sandbox);
  const { ribbonPlan } = sandbox.module.exports;
  const items = [
    { title: 'Open dashboards' }, { title: 'Create new canvas' }, { title: "Open today's daily note" }, { title: 'Insert template', hidden: true },
    { title: 'AI chat' }, { title: 'Show the open note in the file tree' }, { title: 'Collapse all folders' }, { title: 'Open the Planner' },
  ];
  const plan = ribbonPlan(items, ["Open today's daily note", 'Open the Planner', 'AI chat', 'Create new canvas'], ['Collapse all folders', 'Show the open note in the file tree']);
  const by = Object.fromEntries(items.map((it, i) => [it.title, plan[i]]));
  assert.equal(by["Open today's daily note"].group, 'pinned');
  assert.ok(by["Open today's daily note"].order < by['Open the Planner'].order && by['Open the Planner'].order < by['AI chat'].order, 'pinned keep the pinned order');
  assert.equal(by['Open dashboards'].group, 'more');
  assert.equal(by['Insert template'], null, 'a hidden icon gets no group');
  assert.equal(by['Collapse all folders'].group, 'bottom');
  assert.ok(by['Collapse all folders'].firstBottom && !by['Show the open note in the file tree'].firstBottom, 'the first bottom tool carries the push');
  assert.ok(by['Show the open note in the file tree'].order > by['Collapse all folders'].order);
  assert.ok(by['Open dashboards'].order > 100 && by['Open dashboards'].order < 1000, 'More sits between the pinned and the bottom');
});
