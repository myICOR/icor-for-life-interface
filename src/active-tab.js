/* ICOR Interface: The active tab in view (1.5.1): the tab row scrolls just far enough to show the active tab.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

/* ------------------------------------------------------------ the active tab in view --
   1.5.1 (2026-12-03). INKLINE 2.3.6 gives workspace tabs a minimum width so their titles stay readable, so a row of
   many tabs scrolls sideways; Obsidian never scrolls the active tab into that row, so the tab you switch to (Ctrl+Tab,
   the tab list, a link, a command) can sit outside it. When the active leaf's tab header is outside its row, the row,
   and only the row (never the page or the workspace: no scrollIntoView), scrolls just far enough to show it. Stacked
   tabs are left alone. Everything is read from the header's own document and window, so a pop-out window works too. */
const TAB_ROW = '.workspace-tab-header-container-inner';
const TAB_STACKED = '.mod-stacked';
/* Less than a pixel out is in view: sub-pixel widths never make the row twitch. */
const TAB_SLACK = 1;

/* How far the row scrolls (negative: towards the start) so the header's [left, right] fits the row's [left, right];
   0 when it is in view already. A header wider than the row shows its start. Pure, for the tests. */
function tabScrollDelta(head, row) {
  if (!head || !row) return 0;
  if (head.left < row.left - TAB_SLACK) return head.left - row.left;
  if (head.right > row.right + TAB_SLACK) return Math.min(head.right - row.right, head.left - row.left);
  return 0;
}

/* Scroll the header's row so the header is fully visible: smooth, or at once when the member prefers reduced motion.
   Nothing happens in stacked tabs, outside a row, or when the header is in view. True when the row was scrolled. */
function keepTabInView(header) {
  if (!header || typeof header.closest !== 'function') return false;
  const row = header.closest(TAB_ROW);
  if (!row || header.closest(TAB_STACKED)) return false;
  const delta = tabScrollDelta(header.getBoundingClientRect(), row.getBoundingClientRect());
  if (!delta) return false;
  const win = header.ownerDocument && header.ownerDocument.defaultView;
  const still = !!(win && typeof win.matchMedia === 'function' && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const left = Math.max(0, (Number(row.scrollLeft) || 0) + delta);
  if (typeof row.scrollTo === 'function') row.scrollTo({ left, behavior: still ? 'auto' : 'smooth' });
  else row.scrollLeft = left;
  return true;
}

export { tabScrollDelta, keepTabInView };
