/* ICOR Interface: Pickers: an icon; and whether Enter in a dialog closes it.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { FuzzySuggestModal, getIconIds, setIcon } from './obsidian.js';

/* ------------------------------------------------------------- pickers -- */

class IconPicker extends FuzzySuggestModal {
  constructor(app, onPick) {
    super(app);
    this.onPick = onPick;
    this.setPlaceholder('Type to search icons');
  }
  getItems() { return getIconIds(); }
  getItemText(id) { return id.replace(/^lucide-/, ''); }
  renderSuggestion(match, el) {
    el.addClass('icor-if-icon-suggestion');
    const glyph = el.createSpan({ cls: 'icor-if-icon-suggestion-glyph' });
    setIcon(glyph, match.item);
    el.createSpan({ text: this.getItemText(match.item) });
  }
  onChooseItem(id) { this.onPick(id); }
}

/* Whether Enter in the folder dialog means Done: not on a control that does
 * something with Enter itself. Takes the key's target, so it is a plain
 * function of one element. */
function enterCloses(el) {
  if (!el || typeof el.tagName !== 'string') return true;
  const tag = el.tagName.toUpperCase();
  if (tag === 'BUTTON' || tag === 'SELECT' || tag === 'TEXTAREA' || tag === 'A') return false;
  if (tag === 'INPUT') {
    const type = String((el.getAttribute && el.getAttribute('type')) || el.type || 'text').toLowerCase();
    return type === 'text' || type === 'search' || type === '';
  }
  const role = el.getAttribute ? el.getAttribute('role') : null;
  if (role === 'button') return false;
  if (el.classList && typeof el.classList.contains === 'function' && el.classList.contains('clickable-icon')) return false;
  return true;
}

export { IconPicker, enterCloses };
