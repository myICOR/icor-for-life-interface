/* ICOR Interface: A folder's look: its colour, icon and label (the modal).
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { Setting, Modal, ButtonComponent, setTooltip } from './obsidian.js';
import { paperTone, hexColor, LOOKS } from './stages.js';
import { IconPicker, enterCloses } from './pickers.js';

/* --------------------------------------------------------- folder look --
 * The dialog behind "Colour, icon and label…": colour swatches (the stage
 * colours first, then INKLINE's place lights and calmed hues) and a picker for
 * any other colour, an icon, a label, the look, and Reset to default. Every
 * change shows in the file tree at once; Done only closes. */
class FolderLookModal extends Modal {
  constructor(app, plugin, path) {
    super(app);
    this.plugin = plugin;
    this.path = path;
  }

  onOpen() {
    if (this.modalEl && typeof this.modalEl.addClass === 'function') this.modalEl.addClass('icor-if-look-modal');
    if (this.scope && typeof this.scope.register === 'function') this.scope.register([], 'Enter', (evt) => this.onEnter(evt));
    if (this.titleEl && typeof this.titleEl.setText === 'function') this.titleEl.setText('Colour, icon and label');
    this.render();
    /* The label field takes the focus, so a keyboard member types straight
       away; left on the first swatch, its keyboard ring read as "chosen". */
    window.setTimeout(() => { if (this.labelInput && typeof this.labelInput.focus === 'function') this.labelInput.focus(); }, 0);
  }

  onClose() { if (this.contentEl) this.contentEl.empty(); }

  async change(patch) {
    await this.plugin.setFolderLook(this.path, patch);
    this.render();
  }

  render() {
    const c = this.contentEl;
    if (!c) return;
    c.empty();
    const { cfg, words } = this.plugin.folderLook(this.path);
    const kind = cfg ? cfg.kind : 'none';
    const name = this.path.split('/').pop();
    c.createDiv({
      cls: 'icor-if-look-intro',
      text: `${this.path}${words ? ` · ${words}` : ''}. Changes show in the file tree right away.`,
    });

    /* Colour: one round swatch per colour, then any colour you like. */
    /* the swatches sit inside the Colour row, so INKLINE draws the dialog as one card */
    const colour = new Setting(c).setName('Colour').setDesc('Pick one. The light theme gets a darker shade of it, so it stays readable.');
    const row = (colour.infoEl || c).createDiv({ cls: 'icor-if-swatches', attr: { role: 'group', 'aria-label': 'Colours' } });
    const current = cfg && kind !== 'none' ? cfg.color : null;
    for (const p of this.plugin.palette()) {
      const on = !!current && current.toLowerCase() === p.ink.toLowerCase();
      const b = row.createEl('button', {
        cls: `icor-if-swatch${on ? ' is-selected' : ''}`,
        attr: { type: 'button', 'aria-label': p.name, 'aria-pressed': on ? 'true' : 'false', 'data-swatch': p.key },
      });
      b.style.setProperty('--icor-swatch', p.ink);
      b.style.setProperty('--icor-swatch-paper', p.paper);
      if (typeof setTooltip === 'function' && b.addEventListener) setTooltip(b, p.name);
      b.addEventListener('click', () => { void this.change({ color: p.ink, colorPaper: p.paper }); });
    }
    new Setting(c)
      .setName('Another colour')
      .setDesc('Any colour at all.')
      .addColorPicker((cp) => cp.setValue(current || '#888888')
        .onChange((v) => { const hex = hexColor(v); if (hex) void this.change({ color: hex, colorPaper: paperTone(hex) }); }));

    /* Icon: Obsidian's own icons, searched by name. */
    const icon = (cfg && cfg.icon) || 'folder';
    new Setting(c)
      .setName('Icon')
      .setDesc(`Now: ${icon.replace(/^lucide-/, '')}.`)
      .addExtraButton((b) => b.setIcon(icon).setTooltip('The icon now'))
      .addButton((b) => b.setButtonText('Choose icon')
        .onClick(() => new IconPicker(this.app, (id) => { void this.change({ icon: id.replace(/^lucide-/, '') }); }).open()));

    /* Label: shown in place of the name, on a block. */
    new Setting(c)
      .setName('Label')
      .setDesc('Shown in the file tree instead of the folder\'s name. A label makes the folder a block.')
      .addText((t) => {
        t.setPlaceholder(this.plugin.defaultLabel(this.path) || name).setValue((cfg && cfg.label) || '');
        this.labelInput = t.inputEl;
        /* saved as you type; the dialog redraws only when the look changes, so the field keeps its focus */
        t.onChange(async (v) => { await this.plugin.setFolderLook(this.path, { label: v }); this.sync(); });
      });

    new Setting(c)
      .setName('Look')
      .addDropdown((d) => {
        for (const [k, label] of LOOKS) d.addOption(k, label);
        d.setValue(kind || 'none').onChange((v) => { void this.change({ kind: v }); });
        this.lookDropdown = d;
      });

    /* The buttons (1.3.0, INKLINER run 3 #13/#14): under the rows, not in a row of their own, after the one
       divider, right-aligned; Done shows its key, and Enter does it. The cap is INKLINE's button key (ICOR-33):
       the primary action's one key inside it, not a hint row; Reset to default shows none. */
    const footer = c.createDiv({ cls: 'modal-button-container icor-if-look-footer' });
    this.resetButton = new ButtonComponent(footer)
      .setButtonText('Reset to default')
      .onClick(async () => { await this.plugin.resetFolder(this.path); this.render(); });
    this.doneButton = new ButtonComponent(footer).setButtonText('Done').setCta().onClick(() => this.close());
    if (this.doneButton.buttonEl && typeof this.doneButton.buttonEl.createSpan === 'function') {
      this.doneButton.buttonEl.createSpan({ cls: 'ik-key', text: '↵', attr: { 'aria-hidden': 'true' } });
      this.doneButton.buttonEl.setAttribute('aria-keyshortcuts', 'Enter');
    }
    this.sync();
  }

  /* Enter is Done, wherever it is pressed but on a control that answers Enter itself (a button, a swatch, the
     Look list, the colour well): there it does what that control says. The label is saved as it is typed, so
     Enter in the label field keeps it and closes. */
  onEnter(evt) {
    if (!enterCloses(evt && evt.target)) return true;
    this.close();
    return false;
  }

  /* After a label is typed: the look and the reset button follow without a
     redraw, so the field keeps its focus. */
  sync() {
    const { cfg, changed } = this.plugin.folderLook(this.path);
    if (this.lookDropdown) this.lookDropdown.setValue(cfg ? cfg.kind : 'none');
    if (this.resetButton && typeof this.resetButton.setDisabled === 'function') this.resetButton.setDisabled(!changed);
  }
}

export { FolderLookModal };
