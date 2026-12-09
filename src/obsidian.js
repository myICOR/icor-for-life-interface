/* ICOR Interface: What ICOR Interface takes from Obsidian: the one require('obsidian') every module imports from.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

const {
  Plugin, PluginSettingTab, Setting, FuzzySuggestModal, AbstractInputSuggest, Modal, ButtonComponent,
  getIcon, getIconIds, setIcon, setTooltip, Notice, TFolder, Platform, Menu, FileView, ItemView, MarkdownView,
  editorLivePreviewField, editorInfoField,
} = require('obsidian');

/* The editor's own CodeMirror 6, as Obsidian ships it (2.1.0, hidden formatting marks), asked for when the plugin
   loads: a dynamic import, which the directory's rules accept and esbuild turns into Obsidian's own module. Resolves
   to null where it is not there (the gates have no editor), so main.js loads as before. */
async function codemirror() {
  try {
    const [view, state, language] = await Promise.all([import('@codemirror/view'), import('@codemirror/state'), import('@codemirror/language')]);
    return view && view.ViewPlugin && state && state.StateEffect && language && language.syntaxTree ? { view, state, language } : null;
  } catch {
    return null;
  }
}

export {
  Plugin, PluginSettingTab, Setting, FuzzySuggestModal, AbstractInputSuggest, Modal, ButtonComponent, getIcon,
  getIconIds, setIcon, setTooltip, Notice, TFolder, Platform, Menu, FileView, ItemView, MarkdownView,
  editorLivePreviewField, editorInfoField, codemirror
};
