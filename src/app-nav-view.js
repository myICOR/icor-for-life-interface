/* ICOR Interface: The App navigation's view (ItemView) in the left sidebar.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

import { getIcon, setIcon, setTooltip, Menu } from './obsidian.js';
import { drawMyIcorMark } from './inklinerl.js';
import { APP_NAV_VIEW, navMove, navLetter, navSignature, navRowsByKey } from './app-nav.js';

function appNavViewClass(ItemViewBase) {
  return class IcorAppNavView extends ItemViewBase {
    constructor(leaf, plugin) {
      super(leaf);
      this.plugin = plugin;
      this.focusKey = null;
      this.rows = [];
    }
    getViewType() { return APP_NAV_VIEW; }
    getDisplayText() { return 'App navigation'; }
    getIcon() { return 'compass'; }
    async onOpen() {
      const el = this.contentEl;
      el.empty();
      el.addClass('icor-an');
      el.setAttribute('role', 'navigation');
      el.setAttribute('aria-label', 'App navigation');
      el.setAttribute('data-ink-plugin', 'icor-for-life-interface');
      this.registerDomEvent(el, 'keydown', (e) => this.onKey(e));
      /* a press in the navigation holds its redraws until the release (and the click it makes) is through */
      this.registerDomEvent(el, 'pointerdown', (e) => {
        if (e.button !== 0 && e.button !== 1) return;
        this.plugin.navPress(true);
        /* the release, in this window (the navigation may be in a pop-out); the click it makes runs in the same task,
           so the held redraw comes after it */
        const w = (el.ownerDocument && el.ownerDocument.defaultView) || window;
        const up = () => { w.removeEventListener('pointerup', up, true); w.removeEventListener('pointercancel', up, true); w.setTimeout(() => this.plugin.navPress(false), 0); };
        w.addEventListener('pointerup', up, true);
        w.addEventListener('pointercancel', up, true);
      });
      this.render(true);
      this.plugin.navOpened(this);
    }
    async onClose() {
      this.contentEl.empty();
      this.plugin.navClosed(this);
    }
    /* From the plugin's model: nothing when the tree is the same (the soft fill moves to the place you are in), the whole
       tree when it changed, never while a pointer is down in the navigation (the row you press stays the row you
       release on). `force` draws in any case (a fold the person asked for). The focused row keeps its focus.
       1.14.0 (ICOR-83): a tree with the same rows in the same places is changed row by row (patch): a count that moved
       changes that one number, a row that says something else is drawn again in its place, every other row stays the
       element it was. `draws` counts whole draws, `patches` the rows changed in place. */
    render(force) {
      const el = this.contentEl;
      if (!el || typeof el.empty !== 'function') return;
      if (!force && this.plugin.navPressing) { this.plugin.navSoon(0); return; }
      const m = this.plugin.navModel();
      const sig = navSignature(m);
      this.byKey = navRowsByKey(m);
      if (!force && this.sig && el.firstChild) {
        const same = this.sig.struct === sig.struct;
        if (same || this.patch(sig)) {
          if (this.sig.active !== sig.active) this.markActive(sig.active);
          for (const x of this.rows) { const r = this.byKey.get(x.key); if (r) x.r = r; }
          this.sig = sig;
          return;
        }
      }
      this.sig = sig;
      this.draws = (this.draws || 0) + 1;
      const hadFocus = el.contains(document.activeElement);
      const scroll = this.bodyEl ? this.bodyEl.scrollTop : 0;
      el.empty();
      this.rows = [];
      /* top: Search (the quick switcher, with the vault's own key) and + (New object) */
      const top = el.createDiv({ cls: 'icor-an__top' });
      const search = top.createEl('button', { cls: 'icor-an__search', attr: { type: 'button', 'aria-label': 'Search: open the quick switcher' } });
      setIcon(search.createSpan({ cls: 'icor-an__search-icon' }), 'search');
      search.createSpan({ cls: 'icor-an__search-text', text: 'Search' });
      if (m.searchKeys) {
        const keys = search.createSpan({ cls: 'icor-an__search-keys' });
        keys.setText(m.searchKeys.join(''));
      }
      search.addEventListener('click', () => this.plugin.navSearch());
      if (m.canNew) {
        const plus = top.createEl('button', { cls: 'icor-an__new clickable-icon', attr: { type: 'button', 'aria-label': 'New object' } });
        setIcon(plus, 'plus');
        plus.addEventListener('click', (e) => this.plugin.navNew(e, plus));
      }
      const body = this.bodyEl = el.createDiv({ cls: 'icor-an__body' });
      if (m.offer) this.drawOffer(body);
      for (const g of m.groups) {
        if (!g.rows.length && !g.label) continue;
        const ge = body.createDiv({ cls: 'icor-an__grp' });
        if (g.label) this.drawRow(ge, g.label, 0);
        for (const r of g.rows) this.drawTree(ge, r, 0);
      }
      el.createDiv({ cls: 'icor-an__keys', attr: { 'aria-hidden': 'true' } }, (k) => {
        for (const [caps, word] of [[['↑', '↓'], 'move'], [['↵'], 'open'], [[this.plugin.isMac() ? '⌘↵' : 'Ctrl ↵'], 'new tab'], [['→'], 'unfold'], [['esc'], 'back']]) {
          const s = k.createSpan();
          for (const c of caps) s.createSpan({ cls: 'ik-key', text: c });
          s.appendText(word);
        }
      });
      if (m.foot) {
        const foot = el.createDiv({ cls: 'icor-an__foot' });
        this.drawTree(foot, m.foot, 0, true);
      }
      body.scrollTop = scroll;
      this.syncTabIndex(hadFocus);
    }
    drawOffer(body) {
      const card = body.createDiv({ cls: 'icor-an__offer', attr: { role: 'group', 'aria-label': 'Your ribbon is in here now' } });
      card.createDiv({ cls: 'icor-an__offer-title', text: 'Your ribbon is in here now' });
      card.createDiv({ cls: 'icor-an__offer-text', text: 'Every icon of the ribbon is a row below, and the ICOR places come first. Files are one tab to the right.' });
      const acts = card.createDiv({ cls: 'icor-an__offer-acts' });
      const hide = acts.createEl('button', { cls: 'ik-btn ik-btn--sm', text: 'Hide the ribbon', attr: { type: 'button' } });
      const keep = acts.createEl('button', { cls: 'ik-btn ik-btn--sm ik-btn--ghost', text: 'Keep it', attr: { type: 'button' } });
      hide.addEventListener('click', () => { void this.plugin.answerNavOffer(true); });
      keep.addEventListener('click', () => { void this.plugin.answerNavOffer(false); });
    }
    /* A row, then (unfolded) its children; myICOR's pages go ABOVE it (they unfold upward, at the foot). */
    drawTree(parent, r, level, childrenAbove) {
      const kids = r.children && r.open ? r.children : [];
      if (childrenAbove && kids.length) {
        const nest = parent.createDiv({ cls: 'icor-an__nest icor-an__pages' });
        for (const c of kids) this.drawTree(nest, c, level + 1);
      }
      this.drawRow(parent, r, level);
      if (!childrenAbove && kids.length) {
        const nest = parent.createDiv({ cls: 'icor-an__nest' });
        for (const c of kids) this.drawTree(nest, Object.assign({ parent: r.key }, c), level + 1);
      }
    }
    drawRow(parent, r, level) {
      const row = parent.createDiv({ cls: 'icor-an__row' });
      row.setAttribute('data-key', r.key);
      row.setAttribute('role', r.kind === 'label' ? 'button' : 'link');
      row.setAttribute('tabindex', '-1');
      if (r.kind === 'label') row.addClass('icor-an__label');
      if (r.kind === 'more') row.addClass('icor-an__more');
      if (r.active) { row.addClass('is-active'); row.setAttribute('aria-current', 'page'); }
      if (r.children !== undefined && r.children !== null) row.setAttribute('aria-expanded', String(!!r.open));
      const fold = r.children !== undefined && r.children !== null && (r.children.length > 0 || r.kind === 'label');
      if (r.kind === 'label' && fold) setIcon(row.createSpan({ cls: 'icor-an__caret' }), r.open ? 'chevron-down' : 'chevron-right');
      if (r.kind === 'session') row.addClass('icor-an__session');
      if (r.kind === 'room') row.addClass('icor-an__room');
      if (r.mark) { const m = row.createSpan({ cls: 'icor-an__icon icor-an__mark' }); drawMyIcorMark(m); }
      /* 1.8.4: a session's state by shape in the place an icon takes (no face: the bot's row above has it) */
      /* "N more" under a bot keeps the slot too, so its words start on the sessions' edge */
      else if (r.slotted) row.createSpan({ cls: 'icor-an__slot', attr: { 'aria-hidden': 'true' } });
      else if (r.kind === 'session') {
        const slot = row.createSpan({ cls: 'icor-an__slot' });
        if (r.slot) {
          const st = slot.createSpan({ cls: `icor-an__state is-${r.slot === 'needs-you' ? 'needs' : r.slot}${r.slot === 'needs-you' && r.marker ? ' is-marker' : ''}`, attr: { 'aria-label': r.stateLabel || '' } });
          if (r.slot === 'stopped') st.setText('×');
        }
      }
      /* 1.8.4: the bot's own face (an icon ICOR Agents registered, still, its own colours), else its picture, else letters */
      else if (r.faceIcon && (typeof getIcon !== 'function' || getIcon(r.faceIcon))) setIcon(row.createSpan({ cls: 'icor-an__face icor-an__face--own', attr: { 'aria-hidden': 'true' } }), r.faceIcon);
      else if (r.faceSrc) row.createSpan({ cls: 'icor-an__face icor-an__face--own', attr: { 'aria-hidden': 'true' } }).createEl('img', { attr: { src: r.faceSrc, alt: '', width: 18, height: 18 } });
      else if (r.face) row.createSpan({ cls: 'icor-an__face', text: r.face });
      else if (r.icon) setIcon(row.createSpan({ cls: 'icor-an__icon' }), r.icon);
      row.createSpan({ cls: 'icor-an__name', text: r.label });
      const metaShown = r.meta && !(r.metaFolded && r.open);
      let metaEl = null;
      if (metaShown) {
        metaEl = row.createSpan({ cls: 'icor-an__meta', text: r.meta });
        if (r.metaLabel) metaEl.setAttribute('aria-label', r.metaLabel);
      }
      if (r.state === 'working') row.createSpan({ cls: 'icor-an__state is-working', attr: { 'aria-label': 'Working' } });
      else if (r.state === 'needs-you') row.createSpan({ cls: `icor-an__state is-needs${r.marker ? ' is-marker' : ''}`, attr: { 'aria-label': 'Needs you' } });
      else if (r.state === 'stopped') row.createSpan({ cls: 'icor-an__state is-stopped', text: '×', attr: { 'aria-label': 'Stopped' } });
      if (r.dot) row.createSpan({ cls: `icor-an__dot is-${r.dot}`, attr: { 'aria-hidden': 'true' } });
      /* 1.8.3: a quiet action on hover (Handwriting's +): no tab stop of its own (the row is the one, roving focus);
         by keyboard it is in the row's menu (⇧F10) */
      if (r.action) {
        const act = row.createSpan({ cls: 'icor-an__act', attr: { 'aria-hidden': 'true' } });
        setIcon(act, r.action.icon || 'plus');
        setTooltip(act, r.action.label, { placement: 'right' });
        act.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); const x = (this.byKey && this.byKey.get(r.key)) || r; if (x.action) x.action.run(); });
      }
      if (fold && r.kind !== 'label') {
        const caret = row.createSpan({ cls: 'icor-an__fold', attr: { 'aria-label': r.open ? 'Fold' : 'Unfold' } });
        setIcon(caret, r.open ? 'chevron-down' : 'chevron-right');
        caret.addEventListener('click', (e) => { e.stopPropagation(); this.plugin.navToggle(r.key); });
      }
      if (r.title) setTooltip(row, r.title, { placement: 'right' });
      const now = () => (this.byKey && this.byKey.get(r.key)) || r;
      row.addEventListener('click', (e) => { this.focusKey = r.key; this.activate(now(), e, row); });
      row.addEventListener('auxclick', (e) => { const x = now(); if (e.button === 1 && x.newTab && x.go) { e.preventDefault(); this.plugin.navGo(x, e, row, true); } });
      row.addEventListener('contextmenu', (e) => { e.preventDefault(); this.menu(now(), e, row); });
      const rec = { key: r.key, label: r.label, level, el: row, metaEl, r, parent: r.parent || null };
      this.rows.push(rec);
      return rec;
    }
    /* 1.14.0 (ICOR-83): the same rows in the same places (the signature's layout): each row that differs is changed in
       place. Only its count: the number's text and its words. Anything else it shows: the row drawn again where it
       was (its focus and its place in the tab order kept). false when the layout is another (a row came or went, a
       fold): the whole tree is drawn. */
    patch(sig) {
      const was = this.sig;
      if (!was || was.layout !== sig.layout || !Array.isArray(was.rows) || was.rows.length !== sig.rows.length || this.rows.length !== sig.rows.length) return false;
      /* by key: the rows are kept in the order they were drawn, and myICOR's pages are drawn above their row */
      const mine = new Map();
      for (const x of this.rows) mine.set(x.key, x);
      if (mine.size !== this.rows.length) return false;
      const todo = [];
      for (let i = 0; i < sig.rows.length; i++) {
        const a = was.rows[i], b = sig.rows[i];
        const x = mine.get(b.key);
        if (a.key !== b.key || !x) return false;
        if (a.shape === b.shape && a.meta === b.meta && a.metaLabel === b.metaLabel) continue;
        const r = this.byKey.get(b.key);
        if (!r) return false;
        const shown = !!(r.meta && !(r.metaFolded && r.open));
        const metaOnly = a.shape === b.shape && shown && !!x.metaEl;
        if (!metaOnly && (!x.el.parentElement || typeof x.el.parentElement.insertBefore !== 'function')) return false;
        todo.push([x, r, metaOnly]);
      }
      for (const [x, r, metaOnly] of todo) {
        if (metaOnly) {
          x.metaEl.setText(r.meta);
          if (r.metaLabel) x.metaEl.setAttribute('aria-label', r.metaLabel); else x.metaEl.removeAttribute('aria-label');
          x.r = r;
        } else {
          const parent = x.el.parentElement;
          const focused = x.el === document.activeElement;
          const tab = x.el.getAttribute('tabindex');
          const at = this.rows.length;
          const rec = this.drawRow(parent, Object.assign({ parent: x.parent || undefined }, r), x.level);
          this.rows.length = at;
          parent.insertBefore(rec.el, x.el);
          x.el.remove();
          if (tab !== null && tab !== undefined) rec.el.setAttribute('tabindex', tab);
          this.rows[this.rows.indexOf(x)] = rec;
          if (focused) rec.el.focus({ preventScroll: true });
        }
        this.patches = (this.patches || 0) + 1;
      }
      return true;
    }
    activate(r, e, row) {
      const mod = !!(e && (e.metaKey || e.ctrlKey));
      if (r.kind === 'label' || (r.toggle && !r.go)) { this.plugin.navToggle(r.key); return; }
      if (r.go) this.plugin.navGo(r, e, row, !!(mod && r.newTab));
    }
    /* 1.8.3: the place in front changed (a tab made active, a file opened): the soft fill moves at once, with no wait and
       no redraw, when its row is drawn; a row not drawn (inside a folded group) asks for the redraw that unfolds it. */
    followActive(key) {
      if (!this.sig || !this.rows.length) return false;
      if (this.sig.active === key) return true;
      if (key && !this.rows.some((x) => x.key === key)) { this.plugin.navSoon(0); return false; }
      this.markActive(key);
      this.sig = Object.assign({}, this.sig, { active: key });
      return true;
    }
    /* The place you are in moved: the soft fill follows, nothing is drawn again. */
    markActive(key) {
      for (const x of this.rows) {
        const on = x.key === key;
        if (x.el.classList.contains('is-active') !== on) x.el.classList.toggle('is-active', on);
        if (on) x.el.setAttribute('aria-current', 'page'); else x.el.removeAttribute('aria-current');
      }
    }
    menu(r, e, row) {
      const items = this.plugin.navMenuItems(r);
      if (!items.length) return;
      const menu = new Menu();
      for (const it of items) menu.addItem((mi) => mi.setTitle(it.title).setIcon(it.icon).onClick(() => it.run(e, row)));
      if (e && typeof e.clientX === 'number' && e.clientX) menu.showAtMouseEvent(e);
      else { const b = row.getBoundingClientRect(); menu.showAtPosition({ x: b.right, y: b.top }); }
    }
    /* Roving focus: one row in the tab order. */
    syncTabIndex(refocus) {
      let at = this.rows.findIndex((x) => x.key === this.focusKey);
      if (at < 0) at = Math.max(0, this.rows.findIndex((x) => x.key === (this.sig && this.sig.active)));
      this.rows.forEach((x, i) => x.el.setAttribute('tabindex', i === at ? '0' : '-1'));
      if (refocus && this.rows[at]) this.rows[at].el.focus({ preventScroll: false });
    }
    focusRow(key) {
      let at = this.rows.findIndex((x) => x.key === key);
      if (at < 0) at = Math.max(0, this.rows.findIndex((x) => x.key === (this.sig && this.sig.active)));
      const x = this.rows[at];
      if (!x) return;
      this.focusKey = x.key;
      this.rows.forEach((y, i) => y.el.setAttribute('tabindex', i === at ? '0' : '-1'));
      x.el.focus();
    }
    onKey(e) {
      if (e.target && e.target.closest && !e.target.closest('.icor-an__row')) return;
      const at = this.rows.findIndex((x) => x.el === document.activeElement || x.el.contains(document.activeElement));
      if (at < 0) return;
      const cur = this.rows[at];
      const k = e.key;
      const stop = () => { e.preventDefault(); e.stopPropagation(); };
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(k) && !e.altKey && !e.metaKey && !e.ctrlKey) {
        stop(); const to = navMove(this.rows, at, k); if (to >= 0) this.focusRow(this.rows[to].key); return;
      }
      if (k === 'ArrowRight') {
        stop();
        if (cur.r.children && !cur.r.open) this.plugin.navToggle(cur.key, true);
        else if (cur.r.children && cur.r.open && this.rows[at + 1] && this.rows[at + 1].level > cur.level) this.focusRow(this.rows[at + 1].key);
        return;
      }
      if (k === 'ArrowLeft') {
        stop();
        if (cur.r.children && cur.r.open) this.plugin.navToggle(cur.key, false);
        else if (cur.parent) this.focusRow(cur.parent);
        return;
      }
      if (k === 'Enter' || k === ' ') {
        stop();
        const mod = e.metaKey || e.ctrlKey;
        if (cur.r.kind === 'label' || (cur.r.toggle && !cur.r.go)) this.plugin.navToggle(cur.key);
        else if (cur.r.go) this.plugin.navGo(cur.r, null, cur.el, !!(mod && cur.r.newTab));
        return;
      }
      if (k === 'ContextMenu' || (k === 'F10' && e.shiftKey)) { stop(); this.menu(cur.r, null, cur.el); return; }
      if (k === 'Escape') { stop(); this.plugin.navBack(); return; }
      if (k.length === 1 && /\S/.test(k) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const to = navLetter(this.rows, at, k);
        if (to >= 0) { stop(); this.focusRow(this.rows[to].key); }
      }
    }
  };
}

export { appNavViewClass };
