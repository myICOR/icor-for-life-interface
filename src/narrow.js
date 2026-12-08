/* ICOR Interface: A narrow window (1.10.0): the sidebars fold so the note keeps its room. The plan (pure), then the
   plugin's methods that follow the window (NARROW_METHODS).
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { Platform } from './obsidian.js';
/* 1.10.0 (flow qualification X2): the note's room in a narrow window. */
const NARROW_NOTE_MIN = 520;
const NARROW_FULL = 700;
const NARROW_KEY = 'icor-interface-narrow-folded';
/* What to do with each sidebar: 'fold', 'open' (one this folded, back now it fits), 'forget' (the person opened it
   again: not ours to fold back), or nothing. `o`: { width, ribbon, left/right: { open, size, folded }, shrinking }. Pure. */
function narrowPlan(o) {
  const out = { left: null, right: null, keep: { left: !!(o.left && o.left.keep), right: !!(o.right && o.right.keep) } };
  const L = Object.assign({}, o.left), R = Object.assign({}, o.right);
  const noteAt = (w) => w - o.ribbon - (L.open ? L.size : 0) - (R.open ? R.size : 0);
  /* a sidebar this folded that the person opened again is theirs: never folded again until the window has room */
  for (const [k, s] of [['left', L], ['right', R]]) if (s.folded && s.open) { out[k] = 'forget'; s.folded = false; out.keep[k] = true; }
  if (o.shrinking) {
    /* only a resize folds (never a launch); the right one first, both under 700 px */
    for (const [k, s] of [['right', R], ['left', L]]) {
      if (!s.open) continue;
      /* under 700 px both fold whatever path got the window there; above it a sidebar the person opened again stays */
      if (o.width < NARROW_FULL || (!out.keep[k] && noteAt(o.width) < NARROW_NOTE_MIN)) { out[k] = 'fold'; s.open = false; }
    }
    return out;
  }
  if (o.width >= NARROW_FULL) {
    for (const [k, s] of [['left', L], ['right', R]]) {
      if (!s.folded || s.open) continue;
      if (noteAt(o.width) - s.size >= NARROW_NOTE_MIN) { out[k] = 'open'; s.open = true; }
    }
    if (noteAt(o.width) >= NARROW_NOTE_MIN) out.keep = { left: false, right: false };
  }
  return out;
}


/* The plugin's side of a narrow window (1.10.0): the fold on resize, and the sidebars floating over the note under
   NARROW_FULL px. Mixed into IcorInterfacePlugin.prototype by main.js, after the App navigation's methods. */
const NARROW_METHODS = {
  /* 1.10.0 (flow qualification X2, 5 Dec: at 760 px the daily note got 160 px, at 480 px 64 px): when the window
     narrows, the sidebars fold so the note keeps at least NARROW_NOTE_MIN px, the right one first; under NARROW_FULL px
     both fold and the note takes the window. They open again when the window widens and they fit. Only on the way
     down: a sidebar the person opens in a narrow window stays open. Desktop, the main window only. */
  startNarrowFit() {
    if ((Platform && Platform.isMobile) || typeof this.registerDomEvent !== 'function' || typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;
    /* which sidebars this folded, kept per vault so a restart in a narrow window still opens them when it widens */
    let kept = null;
    try { kept = JSON.parse((typeof this.app.loadLocalStorage === 'function' && this.app.loadLocalStorage(NARROW_KEY)) || 'null'); } catch (e) { kept = null; }
    this.narrowFolded = { left: !!(kept && kept.left), right: !!(kept && kept.right) };
    /* never on launch: the width the window opens with is where it starts from */
    this.narrowLastW = window.innerWidth;
    /* under 700 px a sidebar opened by hand floats over the note (the note keeps the window's width); a press in the
       note folds it again */
    this.narrowOverlay();
    this.registerDomEvent(document, 'pointerdown', (e) => {
      if (!document.body.classList.contains('icor-narrow-overlay')) return;
      const t = e.target;
      if (!t || typeof t.closest !== 'function' || !t.closest('.workspace-split.mod-root')) return;
      const ws = this.app.workspace;
      for (const sp of [ws.leftSplit, ws.rightSplit]) if (sp && !sp.collapsed) sp.collapse();
    }, true);
    if (typeof this.register === 'function') this.register(() => document.body.classList.remove('icor-narrow-overlay'));
    let t = 0;
    this.registerDomEvent(window, 'resize', () => { window.clearTimeout(t); t = window.setTimeout(() => this.fitSidebars(), 80); });
    if (typeof this.register === 'function') this.register(() => window.clearTimeout(t));
  },
  fitSidebars() {
    /* 1.12.0: nothing folds or opens while Write is on, nor while the window settles after it */
    if (this.narrowHold) return;
    const ws = this.app.workspace;
    if (!ws || !ws.leftSplit || !ws.rightSplit) return;
    const w = window.innerWidth;
    const prevWidth = this.narrowLastW || w;
    this.narrowLastW = w;
    this.narrowOverlay();
    if (this.settings.narrowFold === false || w === prevWidth) return;
    const shrinking = w < prevWidth;
    const doc = document;
    const ribbon = doc.querySelector('.workspace-ribbon.mod-left');
    const rib = ribbon && ribbon.offsetParent !== null ? ribbon.getBoundingClientRect().width : 0;
    const open = (sp) => !sp.collapsed;
    const size = (sp) => (sp.containerEl && !sp.collapsed ? sp.containerEl.getBoundingClientRect().width : (typeof sp.size === 'number' && sp.size > 0 ? sp.size : 300));
    const plan = narrowPlan({ width: w, ribbon: rib, left: { open: open(ws.leftSplit), size: size(ws.leftSplit), folded: this.narrowFolded.left, keep: !!(this.narrowKeep && this.narrowKeep.left) }, right: { open: open(ws.rightSplit), size: size(ws.rightSplit), folded: this.narrowFolded.right, keep: !!(this.narrowKeep && this.narrowKeep.right) }, shrinking, prevWidth });
    this.narrowKeep = plan.keep;
    for (const side of ['left', 'right']) {
      const sp = side === 'left' ? ws.leftSplit : ws.rightSplit;
      if (plan[side] === 'fold' && !sp.collapsed) { sp.collapse(); this.narrowFolded[side] = true; }
      else if (plan[side] === 'open' && sp.collapsed) { sp.expand(); this.narrowFolded[side] = false; }
      else if (plan[side] === 'forget') this.narrowFolded[side] = false;
    }
    if (typeof this.app.saveLocalStorage === 'function') this.app.saveLocalStorage(NARROW_KEY, JSON.stringify(this.narrowFolded));
  },

  /* Under NARROW_FULL px (setting on, desktop): the sidebars float over the note (styles.css, .icor-narrow-overlay),
     their left edge after the ribbon. */
  narrowOverlay() {
    const body = document.body;
    if (!body) return;
    const on = this.settings.narrowFold !== false && !(Platform && Platform.isMobile) && window.innerWidth < NARROW_FULL;
    body.classList.toggle('icor-narrow-overlay', on);
    if (on) {
      const r = document.querySelector('.workspace-ribbon.mod-left');
      const w = r && r.offsetParent !== null ? r.getBoundingClientRect().width : 0;
      body.style.setProperty('--icor-narrow-ribbon', `${Math.round(w)}px`);
    }
  },
};

export { NARROW_FULL, NARROW_KEY, narrowPlan, NARROW_METHODS };
