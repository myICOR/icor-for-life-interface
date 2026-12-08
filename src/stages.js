/* ICOR Interface: The ICOR stages: which top folder is in which stage, their colours, the folder icons, a type's own folder and colour.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { PALETTE } from './switches.js';

/* ---------------------------------------------------------------- stages --
 * Which folder is in which stage, the stages' colours, the palette, a type's
 * colour and the names the four first folders had before the folder order of
 * 2026-12-02 all come from the ICOR kit (IcorKit, at the top of this file):
 * the vault's schema, else the schema the kit was built with. Only the 2.x
 * layout below is the Interface's own. */
/* The stages of the schema the kit was built with (the ICOR stages contract):
 * a schema without `stages` gets these. */
function builtinStages() {
  return IcorKit.defaultSchema().stages || {};
}
/* A vault from the 2.x layout whose schema has no `stages`: its top folders,
 * by full name, in the stage they became. Never used when the schema has
 * `stages`. The names of early 3.0 (01 Inbox, 00 Daily Notes, 02 My Life,
 * 03 Journal) are the kit's (IcorKit.LEGACY_FOLDERS). Not here, on purpose:
 * "06 AI Team" (a myPKA team) and "03 WiP", which are in no stage. */
const LEGACY_STAGE_FOLDERS = {
  '02 Planner': 'output',
  '04 Inner World': 'control',
  '05 Assets': 'control',
  '06 Outer World': 'control',
  '07 Databases': 'control',
  '02 Inner World': 'control',
  '03 Outer World': 'control',
  '04 Assets': 'control',
  '05 Databases': 'control',
  '06 Planner': 'output',
};
/* The one thing looked up per folder: its icon, by full name (Lucide ids, as
 * Obsidian ships them), under the name the folder has now or, through the kit,
 * had before (topIcon). A stage folder not listed here gets a plain folder. */
const FOLDER_ICONS = {
  '00 Inbox': 'inbox',
  '01 Daily Notes': 'pencil',
  '02 Journal': 'notebook-pen',
  '03 My Life': 'heart',
  '04 Notes': 'sprout',
  '05 Contacts': 'users',
  '06 Sources': 'globe',
  '07 Planner': 'calendar-range',
  '08 Workbench': 'hammer',
  '09 AI': 'sparkles',
  '10 Files': 'package',
  '11 Databases': 'database',
  '02 Inner World': 'sprout',
  '03 Outer World': 'globe',
  '04 Assets': 'package',
  '05 Databases': 'database',
  '06 Planner': 'calendar-range',
  '02 Planner': 'calendar-range',
  '04 Inner World': 'sprout',
  '05 Assets': 'package',
  '06 Outer World': 'globe',
  '07 Databases': 'database',
};
/* Named subfolders, at any depth inside a stage folder, keep their own icon;
 * their colour is the stage's like every other folder in it. The 3.0 rooms,
 * in the order the settings tab lists them under their top folder (a name
 * found under several top folders, Videos, sits where both orders agree). */
const SUBFOLDER_ICONS = {
  'Scanner Inbox': 'scan-line',           /* 01 Inbox */
  'Key Elements': 'landmark',             /* 02 My Life */
  'Goals': 'target',
  'Projects': 'folder-kanban',
  'Topics': 'library',
  'Habits': 'repeat',
  'Meetings': 'messages-square',          /* 04 Notes */
  'Highlights': 'highlighter',
  'ICOR Journey Notes': 'route',
  'Artifacts': 'app-window',
  'Images': 'image',                      /* 10 Files; Videos also under 04 Notes */
  'Videos': 'video',
  'Audio': 'music',
  'Documents': 'file-text',
  'People': 'user',                       /* 05 Contacts */
  'Companies': 'building-2',
  'Done': 'archive',                      /* 08 Workbench */
  'Bots': 'bot',                          /* 09 AI */
  'Skills': 'book-open-check',
  'Routines': 'calendar-clock',
  'Log': 'scroll-text',
  'Conversations': 'message-circle',
  'Reviews': 'refresh-cw',
};
/* Subfolders of the layout before 3.0 (04 Inner World/Journal and the like).
 * Only for a vault whose schema has no `stages`: a 3.0 vault never shows them. */
const LEGACY_SUBFOLDER_ICONS = {
  'Outer World': 'globe',
  'Contacts': 'users',
  'Journal': 'notebook-pen',
  'My Life': 'heart',
};
function topIcon(name) {
  for (const n of IcorKit.folderVariants(name)) if (FOLDER_ICONS[n]) return FOLDER_ICONS[n];
  return 'folder';
}
function subfolderIcons(stageMap) {
  return stageMap && stageMap.fromSchema ? SUBFOLDER_ICONS : Object.assign({}, SUBFOLDER_ICONS, LEGACY_SUBFOLDER_ICONS);
}

/* The colour a stage colour becomes in the paper room: the same hue, darkened
 * just enough to read at 4.5:1 on INKLINE's paper (#f6f3ec). The stage
 * colours are made for ink; #52F49A on paper is 1.3:1. */
const PAPER_GROUND = [0xf6, 0xf3, 0xec];
function luminance(rgb) {
  const lin = (c) => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
}
function paperTone(hex) {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const ground = luminance(PAPER_GROUND);
  for (let k = 100; k >= 0; k--) {
    const m = rgb.map((c) => Math.round((c * k) / 100));
    if ((ground + 0.05) / (luminance(m) + 0.05) >= 4.5) return `#${m.map((c) => c.toString(16).padStart(2, '0')).join('')}`;
  }
  return '#090a0c';   /* ink, never pure black */
}

/* A colour from the schema goes into an inline style, so only a plain hex
 * colour passes; anything else is no colour. */
function hexColor(v) {
  if (typeof v !== 'string') return null;
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split('').map((c) => c + c).join('') : m[1];
  return `#${h.toLowerCase()}`;
}

/* The stage map, from the vault's schema as the kit reads it (or null: the
 * vault has none, so the kit's stages and no type colours): every stage with a colour and folders, and for each folder name
 * its stage, under the name the folder has now and the names it had
 * (IcorKit.folderVariants). `descriptions` is the schema's one line per
 * folder, `folders` or, in an older schema, `rooms`. */
function buildStageMap(schema) {
  const s = schema && typeof schema === 'object' ? schema : {};
  const own = s.stages && typeof s.stages === 'object' && !Array.isArray(s.stages) ? s.stages : null;
  const builtin = builtinStages();
  const source = own || builtin;
  const stages = [];
  const byFolder = new Map();
  for (const [key, raw] of Object.entries(source)) {
    if (!/^[a-z][a-z0-9-]*$/.test(key) || !raw || !Array.isArray(raw.folders) || !raw.folders.length) continue;
    const color = hexColor(raw.color) || hexColor(builtin[key] && builtin[key].color);
    if (!color) continue;
    const fallbackLabel = builtin[key] && builtin[key].label ? builtin[key].label : key.charAt(0).toUpperCase() + key.slice(1);
    const stage = {
      key,
      label: typeof raw.label === 'string' && raw.label.trim() ? raw.label.trim() : fallbackLabel,
      color,
      colorPaper: paperTone(color),
      folders: raw.folders.filter((f) => typeof f === 'string' && f && !f.includes('/')),
    };
    stages.push(stage);
  }
  /* a folder's own name first, across every stage; then the names it had */
  for (const st of stages) for (const f of st.folders) if (!byFolder.has(f)) byFolder.set(f, st);
  for (const st of stages) for (const f of st.folders) for (const v of IcorKit.folderVariants(f)) if (!byFolder.has(v)) byFolder.set(v, st);
  if (!own) {
    for (const [name, key] of Object.entries(LEGACY_STAGE_FOLDERS)) {
      const stage = stages.find((x) => x.key === key);
      if (stage && !byFolder.has(name)) byFolder.set(name, stage);
    }
  }
  const d = s.folders && typeof s.folders === 'object' ? s.folders : (s.rooms && typeof s.rooms === 'object' ? s.rooms : {});
  const descriptions = {};
  for (const [k, v] of Object.entries(d)) if (typeof v === 'string') descriptions[k] = v;
  for (const [k, v] of Object.entries(Object.assign({}, descriptions))) for (const n of IcorKit.folderVariants(k)) if (!(n in descriptions)) descriptions[n] = v;
  const palette = buildPalette(s, stages);
  return { stages, byFolder, descriptions, fromSchema: !!own, palette, typeFolders: buildTypeFolders(s, palette) };
}

/* The schema's `palette` (1.2.0), as the kit reads it (IcorKit.paletteIn):
 * key -> { key, name, ink, paper }. A stage's key keeps the stage's colours;
 * another key's paper shade is its swatch's in PALETTE when the ink is the
 * same (Teams: #5b3ac0, as INKLINE has it), else derived (paperTone). A
 * schema without one has the stages only. */
function buildPalette(s, stages) {
  const out = new Map();
  for (const st of stages) out.set(st.key, { key: st.key, name: st.label, ink: st.color, paper: st.colorPaper });
  for (const [key, raw] of Object.entries(IcorKit.paletteIn(s))) {
    if (out.has(key) || !/^[a-z][a-z0-9-]*$/.test(key)) continue;
    const ink = hexColor(raw);
    if (!ink) continue;
    const known = PALETTE.find((p) => p.ink === ink);
    out.set(key, { key, name: known ? known.name : key.charAt(0).toUpperCase() + key.slice(1), ink, paper: known ? known.paper : paperTone(ink) });
  }
  return out;
}

/* A type's colour, as the kit gives it (IcorKit.typeColorIn: its `color`, a
 * palette key or a hex of the person's own), with its name and paper shade;
 * none for a type that names no colour (an older schema), so its folder keeps
 * its stage's. */
function typeColour(s, palette, id, raw) {
  if (typeof raw !== 'string' || !raw.trim()) return null;
  const c = IcorKit.typeColorIn(s, id);
  const ink = c && hexColor(c.hex);
  if (!ink) return null;
  const p = c.key ? palette.get(c.key) : null;
  if (p) return { key: p.key, name: p.name, ink: p.ink, paper: p.paper };
  const known = PALETTE.find((x) => x.ink === ink);
  if (c.key) return { key: c.key, name: known ? known.name : c.key.charAt(0).toUpperCase() + c.key.slice(1), ink, paper: known ? known.paper : paperTone(ink) };
  return { key: null, name: ink, ink, paper: paperTone(ink) };
}

/* Folder -> the type that lives there, with its colour, under the folder's
 * name now and the names it had. Two types that share a folder and disagree
 * on the colour (neither is "the" type of it) leave the folder to its stage. */
function buildTypeFolders(s, palette) {
  const out = new Map();
  const clash = new Set();
  const types = s.types && typeof s.types === 'object' && !Array.isArray(s.types) ? s.types : {};
  for (const [id, spec] of Object.entries(types)) {
    if (!spec || typeof spec !== 'object' || typeof spec.folder !== 'string') continue;
    const folder = IcorKit.folderIn(s, id);
    const colour = folder && typeColour(s, palette, id, spec.color);
    if (!colour) continue;
    const label = typeof spec.label === 'string' && spec.label.trim() ? spec.label.trim() : id;
    const had = out.get(folder);
    if (had && had.ink !== colour.ink) clash.add(folder);
    else if (!had) out.set(folder, Object.assign({ type: id, label }, colour));
  }
  for (const f of clash) out.delete(f);
  for (const [folder, t] of [...out]) for (const v of IcorKit.folderVariants(folder)) if (!out.has(v)) out.set(v, t);
  return out;
}

/* The type folder a path is in: itself or its nearest ancestor that is one. */
function typeFolderOf(stageMap, path) {
  const tf = stageMap && stageMap.typeFolders;
  if (!tf || !tf.size) return null;
  const parts = path.split('/');
  for (let i = parts.length; i > 0; i--) {
    const hit = tf.get(parts.slice(0, i).join('/'));
    if (hit) return hit;
  }
  return null;
}

/* What a folder looks like because of its stage, or null when it is in none:
 * the top folder itself is drawn as a block with its label; every folder
 * inside it, at any depth, takes the stage's colour. Until 0.12.0 date folders
 * (/2026/08) and ICOR Agents sessions stayed plain on a `/20` test, which also
 * caught every dated Workbench folder ("08 Workbench/2026-11-28 ..."); since
 * 0.13.0 (2026-11-28) nothing inside a stage folder is left out. */
function stageLook(stageMap, path) {
  if (!stageMap || typeof path !== 'string' || !path) return null;
  const parts = path.split('/');
  const stage = stageMap.byFolder.get(parts[0]);
  if (!stage) return null;
  /* a type's own folder, and what is inside it, wear the type's colour (1.2.0) */
  const type = typeFolderOf(stageMap, path);
  const color = type ? type.ink : stage.color;
  const colorPaper = type ? type.paper : stage.colorPaper;
  if (parts.length === 1) {
    return { stage, type, defaults: { path, kind: 'room', color, colorPaper, icon: topIcon(path), label: path.replace(/^\d{2}\s+/, '') } };
  }
  const name = parts[parts.length - 1];
  return { stage, type, defaults: { path, kind: 'family', color, colorPaper, icon: subfolderIcons(stageMap)[name] || 'folder', label: '' } };
}

/* In words, where a folder's colour comes from: "Control stage" or "Control
 * stage, in the colour of goals (Teams)". */
function lookWords(look) {
  if (!look) return '';
  const own = look.type && (look.type.ink !== look.stage.color);
  return own ? `${look.stage.label} stage, in the colour of ${typeNoun(look.type.label)} (${look.type.name})` : `${look.stage.label} stage`;
}
function typeNoun(label) {
  const l = label.toLowerCase();
  return /(s|x|ch|sh)$/.test(l) ? `${l}es` : /[^aeiou]y$/.test(l) ? `${l.slice(0, -1)}ies` : `${l}s`;
}

/* The same three looks, in the words the folder dialog uses. */
const LOOKS = [
  ['family', 'Coloured name and icon'],
  ['room', 'Block with a label'],
  ['none', "Obsidian's own look"],
];
const FOLDER_LOOK_TITLE = 'Colour, icon and label…';

export { subfolderIcons, paperTone, hexColor, buildStageMap, stageLook, lookWords, LOOKS, FOLDER_LOOK_TITLE };
