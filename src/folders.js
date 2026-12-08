/* ICOR Interface: The ICOR folders that exist in this vault, for the settings tab.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { TFolder } from './obsidian.js';
import { subfolderIcons, buildStageMap, stageLook, lookWords } from './stages.js';

/* ---------------------------------------------------- the ICOR folders -- */

/* The stage folders that exist in this vault, for the settings tab: each top
 * folder of a stage (by full name), then the named subfolders found anywhere
 * under it. Folders that do not exist are left out - a settings row for a
 * folder that is not there is a row that does nothing. */
function isFolder(node) { return node instanceof TFolder || Array.isArray(node.children); }

function resolveIcorFolders(app, stageMap) {
  const map = stageMap || buildStageMap(null);
  const root = app.vault.getRoot && app.vault.getRoot();
  if (!root || !root.children) return [];
  const findSub = (folder, name) => {
    for (const child of folder.children || []) {
      if (!isFolder(child)) continue;
      if (child.name === name) return child;
      const deeper = findSub(child, name);
      if (deeper) return deeper;
    }
    return null;
  };
  const tops = root.children.filter((c) => isFolder(c) && map.byFolder.has(c.name))
    .sort((a, b) => a.name.localeCompare(b.name));
  const out = [];
  for (const top of tops) {
    const look = stageLook(map, top.path);
    if (!look) continue;
    out.push({ path: top.path, stage: look.stage, type: look.type, words: lookWords(look), description: map.descriptions[top.name] || '', defaults: look.defaults });
    for (const name of Object.keys(subfolderIcons(map))) {
      const sub = findSub(top, name);
      if (!sub) continue;
      const subLook = stageLook(map, sub.path);
      if (subLook) out.push({ path: sub.path, stage: subLook.stage, type: subLook.type, words: lookWords(subLook), description: '', defaults: subLook.defaults });
    }
  }
  return out;
}

export { isFolder, resolveIcorFolders };
