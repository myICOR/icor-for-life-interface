/* ICOR Interface: The collapsible status bar: its body classes, element classes, glyphs and labels.
   Part of src/, bundled into main.js by esbuild.config.mjs. */

/* The collapsible status bar. The two body classes are what styles.css
   guards on: the fold, and the hover reveal of the round button. The three
   element classes name the item at the bar's left edge, the round button
   that stands in for the bar while it is folded, and the zone around that
   button: a larger, transparent hit area anchored to the corner, so the
   button shows before the pointer is on it. The zone is the hit area only;
   the click lives on the button. */
const STATUS_COLLAPSED_CLASS = 'icor-status-bar-collapsed';
const STATUS_HOVER_CLASS = 'icor-status-bar-hover-reveal';
const STATUS_ITEM_CLASS = 'icor-status-bar-collapse';
const STATUS_FAB_CLASS = 'icor-status-bar-expand';
const STATUS_ZONE_CLASS = 'icor-status-bar-zone';

/* The bar sits at the bottom RIGHT and unfolds toward the LEFT, so the
   glyphs point the way the bar moves: folded, the round button points left
   (unfold that way); unfolded, the item points right (fold back that way).
   Lucide's `panel-right-open` / `panel-right-close` exist and their inner
   chevrons point the same ways, but the glyph is a side panel, the same
   picture Obsidian uses for its sidebars, and at 14px inside a 22px button
   its chevron is three units wide. The plain chevrons say one thing. */
const STATUS_FAB_ICON = 'chevron-left';
const STATUS_ITEM_ICON = 'chevron-right';
const STATUS_FAB_LABEL = 'Unfold status bar to the left';
const STATUS_ITEM_LABEL = 'Fold status bar to the right';

export {
  STATUS_COLLAPSED_CLASS, STATUS_HOVER_CLASS, STATUS_ITEM_CLASS, STATUS_FAB_CLASS, STATUS_ZONE_CLASS, STATUS_FAB_ICON,
  STATUS_ITEM_ICON, STATUS_FAB_LABEL, STATUS_ITEM_LABEL
};
