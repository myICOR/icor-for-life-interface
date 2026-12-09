/* ICOR Interface
 *
 * The vault's chrome, in one place: which parts of Obsidian's own interface
 * are shown, and which folders carry a colour, an icon and a label.
 *
 * The INKLINE theme owns the look of the chrome. This plugin owns two kinds
 * of DATA the theme reads:
 *
 *   1. Five classes on <body>, one per switch. INKLINE guards the ribbon, the
 *      reduced chrome, the banner, the folder icons and the handwritten layer
 *      on exactly these names, so the switches here are the same switches
 *      Style Settings would show - in plain words, with no second plugin.
 *
 *   2. Per-folder properties on file-explorer rows. INKLINE's room mechanism
 *      draws whatever `--room-color`, `--room-color-paper`, `--room-icon` and
 *      `--room-label` say, and applies its own ICOR defaults only to rows
 *      with no `data-icor-kind`. So a row this plugin claims is this plugin's
 *      outright, by the ordinary cascade: inline beats stylesheet, and
 *      nothing here needs `!important` or a copy of the theme's rules.
 *
 * THE ICOR STAGES (0.10.0, the ICOR stages contract, 2026-11-23). The
 * top folders are grouped by ICOR stage, and each stage has one colour:
 * Input 00 Inbox, 01 Daily Notes, 02 Journal; Control 03 My Life, 04 Notes,
 * 05 Contacts, 06 Sources, 10 Files, 11 Databases; Output 07 Planner,
 * 08 Workbench; Refine 09 AI (the Workbench layout, 2026-11-28; the Journal
 * moved to Input and the first four folders took this order on 2026-12-02;
 * a vault with the earlier names keeps its colours). Which
 * folder is in which stage, and the stage's colour, come from the vault's
 * schema (`stages`), read through the ICOR kit (1.2.1, below: IcorKit, the
 * suite's one reader of the schema, its folders, their earlier names and the
 * colours), which reads it again when the file changes. A vault without a
 * schema, or one whose schema has no `stages` (an older vault's, which still
 * says `rooms`), gets the stages of the schema the kit was built with, the
 * same map. Nothing here is
 * written per folder: a folder's colour is its stage's, its paper colour is
 * derived from that (paperTone), its label is its name minus the number, and
 * only its icon is looked up by name. Folders match by FULL NAME, never by
 * the number in front: a migrated 2.x vault may still hold "06 AI Team",
 * which is not the Control stage's "06 Sources".
 *
 * COLOURS PER TYPE (1.2.0, 2026-12-02). The schema's `palette` names
 * the colours (the four stages and teams, the ICOR for Teams purple), and
 * each type names its own (`types.<t>.color`, a palette key or a hex). A
 * type's own folder (`types.<t>.folder`, e.g. 03 My Life/Goals) and what is
 * inside it wear the type's colour; every other folder its stage's. Goals
 * and Projects are purple, Habits pink. A schema without type colours (an
 * older vault) leaves every folder in its stage's colour.
 *
 * The theme still colours the same folders on its own when this plugin is
 * not installed (its fallback, rows with no data-icor-kind). With the plugin,
 * the stage folders are claimed here, so the schema decides. What the member
 * CHANGED is the only thing stored, and it wins over the stage colour.
 *
 * Icons come from Obsidian itself: `getIconIds()` lists the ~1,700 Lucide
 * glyphs the app already ships, `getIcon()` hands over the SVG, and this
 * plugin serialises it into the `url("data:image/svg+xml,...")` the theme
 * masks with. No icon set is bundled.
 *
 * Five things carry their own small stylesheet because they must work on
 * any theme: the Outline depth rules, the diagram viewer, the collapsible
 * status bar (one body class, one item in the bar, one round button at the
 * bottom right of the main window, where the bar itself lives), the file
 * explorer's button row (0.11.0: hidden under one body class, its two useful
 * buttons in the left ribbon instead), and the left ribbon. The ribbon's is a fallback and nothing more: the two rules INKLINE
 * already has, under the same `icor-hide-ribbon` class, so the switch still
 * does what it says on another theme. No other switch has CSS here.
 *
 * The source is src/ (ES modules, one per section of what was one hand-written main.js up to 1.13.0); esbuild.config.mjs
 * bundles it into main.js (CommonJS), with the ICOR kit (src/icor-kit.js) first. Edit src/, then npm run build.
 */

import './obsidian.js';
import './switches.js';
import { buildStageMap } from './stages.js';
import './defaults.js';
import './explorer.js';
import {
  START_HERE, OLD_DEFAULT_PINS, CHAT_KEY, CHAT_KEY_OLD, sameIcon, pinsAlike, migratePins, resolvePins, ribbonFamily, ribbonPlan, obsidianIconsPlan, homeLabel
} from './ribbon.js';
import './status-bar.js';
import './theme-bridge.js';
import { tabScrollDelta, keepTabInView } from './active-tab.js';
import {
  VIEW_HTML, HTML_EXTENSIONS, HTML_SANDBOX, htmlReloadsOn, htmlAssetPath, htmlMimeOf, cssWithDataUrls,
  inlinePageAssets, fileUrlOf, htmlViewClass
} from './web-pages.js';
import {
  MYICOR_MARK, drawMyIcorMark, groupGaps, indentStale, folderWord, groupHeads, recentLeads, hotkeyCaps, menuKeyFor
} from './inklinerl.js';
import { IcorInterfacePlugin } from './plugin.js';
import {
  APP_NAV_VIEW, NAV_EVENT, navPlaceOf, navTools, navHidesRibbon, appNavFirstRun, navDayMeta, navToday, navLinkTarget,
  navMove, navLetter, navMarkers, navHasMarker, navSignature, navRowsByKey, navFrames, navGenerationOf, navItemKeeper
} from './app-nav.js';
import {
  navInboxCount, navCount, navApplyCounts, navTotal, navTypeStore, navTypeTotal, navFilesIn, navFocusCount, COUNT_METHODS
} from './counts.js';
import { workFolderName, workBriefText, navWorkFolders, WORKBENCH_METHODS } from './workbench.js';
import {
  NAV_PLACE_VIEWS, navViewTypes, navPlaceOfType, navBotKey, navPlaceOfPath, FOLDER_PLACE_VIEW, placeName,
  folderPlaceItems, folderPlaceViewClass, PLACE_METHODS
} from './places.js';
import { narrowPlan, NARROW_METHODS } from './narrow.js';
import { appNavViewClass } from './app-nav-view.js';
import { APP_NAV_METHODS } from './app-nav-methods.js';
import { chapterHeadings, chapterAt, chapterPitch, chapterFits, CHAPTER_METHODS } from './chapters.js';
import {
  writeBody, writeIsEmpty, writeTypeOf, writeIsTemporary, writeFallbackName, writeTitleOf, writeUniqueName,
  writeLeavePlan, writeMachine, writeChromeSnapshot, writeChromeRestore, writeHint, writeBrowserWindow, WRITE_METHODS
} from './write.js';
import { markTokens, hiddenRanges, visibleRuns, hopFrom, emptyPair, MARKS_COMMAND, MARKS_METHODS } from './marks.js';
import { installDiagramMethods } from './diagrams.js';
import { resolveIcorFolders } from './folders.js';
import { enterCloses } from './pickers.js';
import './folder-look.js';
import {
  INTERFACE_COPY, treeButtonsValue, treeButtonsPatch, ribbonValue, ribbonPatch, colourWord, searchRows
} from './settings.js';

/* The App navigation's methods (1.8.0) with the narrow window's, the places', the Workbench's and the counts' (one
   object up to 1.13.0), the chapter rail's, and Write's (1.12.0), each in its own module; then the diagrams' methods.
   In this order, after every module has run, as the single file did. */
Object.assign(IcorInterfacePlugin.prototype, APP_NAV_METHODS, NARROW_METHODS, PLACE_METHODS, WORKBENCH_METHODS, COUNT_METHODS, CHAPTER_METHODS, WRITE_METHODS, MARKS_METHODS);
installDiagramMethods(IcorInterfacePlugin);

/* Reachable for the gates; not a supported surface for other plugins. */
IcorInterfacePlugin.resolveIcorFolders = resolveIcorFolders;
IcorInterfacePlugin.buildStageMap = buildStageMap;

module.exports = IcorInterfacePlugin;
module.exports.ribbonPlan = ribbonPlan;
module.exports.groupGaps = groupGaps;
module.exports.indentStale = indentStale;
module.exports.folderWord = folderWord;
module.exports.groupHeads = groupHeads;
module.exports.recentLeads = recentLeads;
module.exports.hotkeyCaps = hotkeyCaps;
module.exports.menuKeyFor = menuKeyFor;
module.exports.resolvePins = resolvePins;
module.exports.migratePins = migratePins;
module.exports.ribbonFamily = ribbonFamily;
module.exports.obsidianIconsPlan = obsidianIconsPlan;
module.exports.homeLabel = homeLabel;
module.exports.START_HERE = START_HERE;
module.exports.OLD_DEFAULT_PINS = OLD_DEFAULT_PINS;
module.exports.CHAT_KEY = CHAT_KEY;
module.exports.CHAT_KEY_OLD = CHAT_KEY_OLD;
module.exports.sameIcon = sameIcon;
module.exports.pinsAlike = pinsAlike;
module.exports.enterCloses = enterCloses;
/* The settings page's words and its pure parts, for the gates. */
module.exports.INTERFACE_COPY = INTERFACE_COPY;
module.exports.treeButtonsValue = treeButtonsValue;
module.exports.treeButtonsPatch = treeButtonsPatch;
module.exports.ribbonValue = ribbonValue;
module.exports.ribbonPatch = ribbonPatch;
module.exports.colourWord = colourWord;
module.exports.searchRows = searchRows;
module.exports.tabScrollDelta = tabScrollDelta;
module.exports.keepTabInView = keepTabInView;
/* Web pages (1.6.0), the pure parts and the view's constants. */
module.exports.VIEW_HTML = VIEW_HTML;
module.exports.HTML_EXTENSIONS = HTML_EXTENSIONS;
module.exports.HTML_SANDBOX = HTML_SANDBOX;
module.exports.htmlReloadsOn = htmlReloadsOn;
module.exports.htmlAssetPath = htmlAssetPath;
module.exports.htmlMimeOf = htmlMimeOf;
module.exports.cssWithDataUrls = cssWithDataUrls;
module.exports.inlinePageAssets = inlinePageAssets;
module.exports.fileUrlOf = fileUrlOf;
module.exports.htmlViewClass = htmlViewClass;
module.exports.IcorKit = IcorKit;
/* The myICOR mark in the navigation head (1.7.2). */
module.exports.MYICOR_MARK = MYICOR_MARK;
module.exports.drawMyIcorMark = drawMyIcorMark;
/* The App navigation (1.8.0, ICOR-67) and the chapter rail (ICOR-65), the pure parts, for the gates. */
module.exports.APP_NAV_VIEW = APP_NAV_VIEW;
module.exports.NAV_EVENT = NAV_EVENT;
module.exports.navPlaceOf = navPlaceOf;
module.exports.navTools = navTools;
module.exports.navHidesRibbon = navHidesRibbon;
module.exports.appNavFirstRun = appNavFirstRun;
module.exports.navDayMeta = navDayMeta;
module.exports.navInboxCount = navInboxCount;
module.exports.navCount = navCount;
module.exports.navTotal = navTotal;
module.exports.navToday = navToday;
module.exports.workFolderName = workFolderName;
module.exports.workBriefText = workBriefText;
module.exports.navApplyCounts = navApplyCounts;
module.exports.navTypeStore = navTypeStore;
module.exports.navTypeTotal = navTypeTotal;
module.exports.navFilesIn = navFilesIn;
module.exports.navWorkFolders = navWorkFolders;
module.exports.navLinkTarget = navLinkTarget;
module.exports.navMove = navMove;
module.exports.navLetter = navLetter;
module.exports.navMarkers = navMarkers;
module.exports.navSignature = navSignature;
module.exports.navFrames = navFrames;
module.exports.navGenerationOf = navGenerationOf;
module.exports.navItemKeeper = navItemKeeper;
module.exports.navRowsByKey = navRowsByKey;
module.exports.NAV_PLACE_VIEWS = NAV_PLACE_VIEWS;
module.exports.navViewTypes = navViewTypes;
module.exports.navPlaceOfType = navPlaceOfType;
module.exports.navBotKey = navBotKey;
module.exports.navHasMarker = navHasMarker;
module.exports.navPlaceOfPath = navPlaceOfPath;
module.exports.navFocusCount = navFocusCount;
module.exports.appNavViewClass = appNavViewClass;
module.exports.chapterHeadings = chapterHeadings;
module.exports.chapterAt = chapterAt;
module.exports.chapterPitch = chapterPitch;
module.exports.chapterFits = chapterFits;
module.exports.folderPlaceItems = folderPlaceItems;
module.exports.folderPlaceViewClass = folderPlaceViewClass;
module.exports.FOLDER_PLACE_VIEW = FOLDER_PLACE_VIEW;
module.exports.narrowPlan = narrowPlan;
module.exports.placeName = placeName;
module.exports.writeBody = writeBody;
module.exports.writeIsEmpty = writeIsEmpty;
module.exports.writeTypeOf = writeTypeOf;
module.exports.writeIsTemporary = writeIsTemporary;
module.exports.writeFallbackName = writeFallbackName;
module.exports.writeTitleOf = writeTitleOf;
module.exports.writeUniqueName = writeUniqueName;
module.exports.writeLeavePlan = writeLeavePlan;
module.exports.writeMachine = writeMachine;
module.exports.writeChromeSnapshot = writeChromeSnapshot;
module.exports.writeChromeRestore = writeChromeRestore;
module.exports.writeHint = writeHint;
module.exports.writeBrowserWindow = writeBrowserWindow;
module.exports.WRITE_METHODS = WRITE_METHODS;
/* Hidden formatting marks (2.1.0), the pure parts. */
module.exports.markTokens = markTokens;
module.exports.hiddenRanges = hiddenRanges;
module.exports.visibleRuns = visibleRuns;
module.exports.hopFrom = hopFrom;
module.exports.emptyPair = emptyPair;
module.exports.MARKS_COMMAND = MARKS_COMMAND;
module.exports.MARKS_METHODS = MARKS_METHODS;
