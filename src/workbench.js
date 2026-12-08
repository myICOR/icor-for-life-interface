/* ICOR Interface: The Workbench: a work folder's name and brief, the work folders listed in the navigation (pure), and
   the plugin's method that makes a new work folder (WORKBENCH_METHODS).
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { navToday } from './app-nav.js';
/* A work folder's name from what was typed: no characters a file name cannot have, no dot first, spaces once; '' when
   nothing is left. Pure. */
function workFolderName(typed) {
  return String(typed || '').replace(/[\\/:*?"<>|#^[\]]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^\.+/, '').trim().slice(0, 120);
}
/* The brief a new work folder starts with (the Workbench README's three lines). Pure. */
function workBriefText(name) {
  return [`- **What**: ${name}.`, '- **For**: ', '- **Next**: ', ''].join('\n');
}
/* A Workbench's work folders: its folders, without Done and anything whose name starts with a dot. Pure. */
function navWorkFolders(children) {
  return (Array.isArray(children) ? children : []).filter((c) => c && Array.isArray(c.children) && c.name && !c.name.startsWith('.') && c.name !== 'Done');
}


/* The plugin's side of the Workbench (1.11.0): a new work folder with its brief. Mixed into
   IcorInterfacePlugin.prototype by main.js. */
const WORKBENCH_METHODS = {
  /* 1.11.0 (the quick look, 6 Dec, point 7): a new work folder, "<Workbench>/<date> <name>/", with its brief
     "brief - <name>.md", the brief opened. { error } when the name is empty or taken. */
  async makeWorkFolder(typed, date) {
    const bench = this.navFolders().workbench;
    const name = workFolderName(typed);
    if (!bench) return { error: 'There is no Workbench folder in this vault.' };
    if (!name) return { error: 'Give the work a name first.' };
    const folder = `${bench}/${date || navToday()} ${name}`;
    if (this.app.vault.getAbstractFileByPath(folder)) return { error: 'A work folder with that name is there already.' };
    try {
      await this.app.vault.createFolder(folder);
      const brief = await this.app.vault.create(`${folder}/brief - ${name}.md`, workBriefText(name));
      await this.app.workspace.getLeaf(false).openFile(brief, { active: true });
      return { folder, brief: brief.path };
    } catch (e) {
      console.error('ICOR Interface: could not make the work folder', folder, e);
      return { error: 'The work folder could not be made. Try another name.' };
    }
  },
};

export { workFolderName, workBriefText, navWorkFolders, WORKBENCH_METHODS };
