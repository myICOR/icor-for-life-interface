/* ICOR Interface. Built from src/ by esbuild.config.mjs: edit src/, then run `npm run build`. Not hand-edited. */
'use strict';

/* ICOR kit: BEGIN. Written by node kit/sync.mjs from ICOR Objects; never edit between BEGIN and END: change kit/ in ICOR Objects, then sync. */
/* ICOR kit 1.15.0, copied from icor-for-life-objects/kit by kit/sync.mjs. Do not edit this copy: change kit/ in ICOR Objects, then sync. */
/* ICOR kit 1.15.0, plain JavaScript (ES2022), built from kit/index.ts by kit/build.mjs. Defines `var IcorKit` and nothing else. */
"use strict";
var IcorKit = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // kit/index.ts
  var index_exports = {};
  __export(index_exports, {
    AUTO_OPEN_KEY: () => AUTO_OPEN_KEY,
    AVATAR_EXTENSIONS: () => AVATAR_EXTENSIONS,
    AVATAR_SHAPES: () => AVATAR_SHAPES,
    BACKUP_ROOT: () => BACKUP_ROOT,
    BADGE_EDGE: () => BADGE_EDGE,
    BADGE_FALLBACK_ICON: () => BADGE_FALLBACK_ICON,
    BADGE_FILL: () => BADGE_FILL,
    BADGE_SIZES: () => BADGE_SIZES,
    BADGE_STATES: () => BADGE_STATES,
    CLAIM_ORDER: () => CLAIM_ORDER,
    CLICKABLE: () => CLICKABLE,
    CLICK_CARRY_MS: () => CLICK_CARRY_MS,
    CONNECT_FIELDS: () => CONNECT_FIELDS,
    CONNECT_STATES: () => CONNECT_STATES,
    CONTEXT_API: () => CONTEXT_API,
    CONTEXT_CLAIM_ORDER: () => CONTEXT_CLAIM_ORDER,
    CONTEXT_DAY_PART: () => CONTEXT_DAY_PART,
    CONTEXT_ICON: () => CONTEXT_ICON,
    CONTEXT_VIEW_TYPE: () => CONTEXT_VIEW_TYPE,
    DAILY_TYPE: () => DAILY_TYPE,
    DAY_PART: () => DAY_PART,
    DEFAULT_ENV_FILE: () => DEFAULT_ENV_FILE,
    DEFAULT_PALETTE: () => DEFAULT_PALETTE,
    EMPTY_WORDS: () => EMPTY_WORDS,
    FRESH_MAX_AGE: () => FRESH_MAX_AGE,
    FollowGate: () => FollowGate,
    GUARD_KEY: () => GUARD_KEY,
    GUARD_OWN_KEY: () => GUARD_OWN_KEY,
    HINTS_MAX: () => HINTS_MAX,
    IMAGE_FIELD: () => IMAGE_FIELD,
    KEYCHAIN_NAME: () => KEYCHAIN_NAME,
    KEYS_EVENT: () => KEYS_EVENT,
    KEYS_INFO: () => KEYS_INFO,
    LEGACY_FOLDERS: () => LEGACY_FOLDERS,
    MOST_USED_FALLBACK: () => MOST_USED_FALLBACK,
    MUST_CONNECT: () => MUST_CONNECT,
    NAV_CHANGED: () => NAV_CHANGED,
    NAV_KIND: () => NAV_KIND,
    NAV_SESSIONS_SHOWN: () => NAV_SESSIONS_SHOWN,
    NAV_VIEW_TYPE: () => NAV_VIEW_TYPE,
    PAPER_PALETTE: () => PAPER_PALETTE,
    PART_TITLES: () => PART_TITLES,
    PRESS_HOLD_MS: () => PRESS_HOLD_MS,
    PressHold: () => PressHold,
    RefreshQueue: () => RefreshQueue,
    SCHEMA_PATH: () => SCHEMA_PATH,
    SEARCH_TAB_CLASS: () => SEARCH_TAB_CLASS,
    SETTINGS_JARGON: () => SETTINGS_JARGON,
    SIDE_PARTS: () => SIDE_PARTS,
    STATUS_LABELS: () => STATUS_LABELS,
    STATUS_SHAPES: () => STATUS_SHAPES,
    SUITE_FILE: () => SUITE_FILE,
    WORK_STATES: () => WORK_STATES,
    advanced: () => advanced,
    advancedKey: () => advancedKey,
    appNavOpen: () => appNavOpen,
    autoOpenFrom: () => autoOpenFrom,
    avatarFile: () => avatarFile,
    avatarRadius: () => avatarRadius,
    avatarShapeIn: () => avatarShapeIn,
    avatarSrc: () => avatarSrc,
    backupPathFor: () => backupPathFor,
    banner: () => banner,
    barFor: () => barFor,
    chordCaps: () => chordCaps,
    chordOf: () => chordOf,
    claimWinner: () => claimWinner,
    clickKeyOf: () => clickKeyOf,
    closedDefaults: () => closedDefaults,
    compareVersions: () => compareVersions,
    confirmInPlace: () => confirmInPlace,
    connectBlock: () => connectBlock,
    contextApiOk: () => contextApiOk,
    contextAutoOpen: () => contextAutoOpen,
    contextEnter: () => contextEnter,
    contextHost: () => contextHost,
    contextHostWith: () => contextHostWith,
    contextPart: () => contextPart,
    contextPartWith: () => contextPartWith,
    contextRegistry: () => contextRegistry,
    contextSettingRow: () => contextSettingRow,
    coreDailyFolder: () => coreDailyFolder,
    coreDailyFormat: () => coreDailyFormat,
    crc32: () => crc32,
    dailyDateOfWith: () => dailyDateOfWith,
    dailyFolder: () => dailyFolder,
    dailyFolderIn: () => dailyFolderIn,
    dailySide: () => dailySide,
    dailySideWith: () => dailySideWith,
    datedName: () => datedName,
    dayPicker: () => dayPicker,
    defaultKeyStore: () => defaultKeyStore,
    defaultSchema: () => defaultSchema,
    docOf: () => docOf,
    drawIcon: () => drawIcon,
    duplicateSettingKeys: () => duplicateSettingKeys,
    empty: () => empty,
    emptyWords: () => emptyWords,
    foldOpen: () => foldOpen,
    folderChips: () => folderChips,
    folderIn: () => folderIn,
    folderOf: () => folderOf,
    folderPicker: () => folderPicker,
    folderVariants: () => folderVariants,
    freshHints: () => freshHints,
    freshNotes: () => freshNotes,
    freshPrune: () => freshPrune,
    frontPart: () => frontPart,
    group: () => group,
    guardDecision: () => guardDecision,
    guardHeading: () => guardHeading,
    hashText: () => hashText,
    header: () => header,
    hintsFor: () => hintsFor,
    hintsOf: () => hintsOf,
    hotkeyField: () => hotkeyField,
    iconIn: () => iconIn,
    imageLinkOf: () => imageLinkOf,
    info: () => info,
    isDailyName: () => isDailyName,
    isTemplatePath: () => isTemplatePath,
    isTemporaryName: () => isTemporaryName,
    isUntouched: () => isUntouched,
    jargonIn: () => jargonIn,
    keyHints: () => keyHints,
    keyStoreFrom: () => keyStoreFrom,
    keyStoreText: () => keyStoreText,
    keyTable: () => keyTable,
    keychainUsable: () => keychainUsable,
    keysRow: () => keysRow,
    kitDebug: () => kitDebug,
    kitFor: () => kitFor,
    kitGroup: () => kitGroup,
    kitHome: () => kitHome,
    kitMenu: () => kitMenu,
    kitNote: () => kitNote,
    kitObsidian: () => kitObsidian,
    kitQuiet: () => kitQuiet,
    kitRow: () => kitRow,
    kitSkeleton: () => kitSkeleton,
    kitStatus: () => kitStatus,
    kitToast: () => kitToast,
    kitUndo: () => kitUndo,
    kitVersion: () => kitVersion,
    landingRow: () => landingRow,
    link: () => link,
    list: () => list,
    loadSchema: () => loadSchema,
    localDay: () => localDay,
    madeEventsAfter: () => madeEventsAfter,
    mainWin: () => mainWin,
    matchClickKey: () => matchClickKey,
    mostUsedTypes: () => mostUsedTypes,
    nameSleepingTabs: () => nameSleepingTabs,
    navChanged: () => navChanged,
    navChildOk: () => navChildOk,
    navItemOf: () => navItemOf,
    navItemOk: () => navItemOk,
    navMarkerSession: () => navMarkerSession,
    navSessionMatches: () => navSessionMatches,
    navSessionOf: () => navSessionOf,
    navSessionOk: () => navSessionOk,
    navSessionsOrdered: () => navSessionsOrdered,
    navSessionsShown: () => navSessionsShown,
    navStateOfAll: () => navStateOfAll,
    newEl: () => newEl,
    newerKit: () => newerKit,
    nounOfTemporary: () => nounOfTemporary,
    nudgeOf: () => nudgeOf,
    numberField: () => numberField,
    numberIn: () => numberIn,
    objectAvatar: () => objectAvatar,
    obsidianTabButton: () => obsidianTabButton,
    onKeyStoreChange: () => onKeyStoreChange,
    onSchemaChange: () => onSchemaChange,
    openDecision: () => openDecision,
    openObsidianTab: () => openObsidianTab,
    openSettings: () => openSettings,
    optionalNow: () => optionalNow,
    outranks: () => outranks,
    ownBackupPath: () => ownBackupPath,
    ownData: () => ownData,
    paletteIn: () => paletteIn,
    parseSchema: () => parseSchema,
    parseTime: () => parseTime,
    partsFor: () => partsFor,
    pendingChanges: () => pendingChanges,
    pickFolder: () => pickFolder,
    quickFieldsOf: () => quickFieldsOf,
    rangeText: () => rangeText,
    readKeyStore: () => readKeyStore,
    readState: () => readState,
    registerHeaderHook: () => registerHeaderHook,
    releaseNotesUrl: () => releaseNotesUrl,
    safeName: () => safeName,
    safeVaultPath: () => safeVaultPath,
    sameFollow: () => sameFollow,
    schemaOf: () => schemaOf,
    schemaSource: () => schemaSource,
    searchDefinition: () => searchDefinition,
    searchRowsOnce: () => searchRowsOnce,
    searchableSettings: () => searchableSettings,
    secretField: () => secretField,
    segFits: () => segFits,
    segKeyTip: () => segKeyTip,
    segStep: () => segStep,
    segmentStep: () => segmentStep,
    segmented: () => segmented,
    segmentedControl: () => segmentedControl,
    select: () => select,
    setContextAutoOpen: () => setContextAutoOpen,
    setHints: () => setHints,
    setRow: () => setRow,
    settingKey: () => settingKey,
    settingsPage: () => settingsPage,
    sideGroup: () => sideGroup,
    sideMenu: () => sideMenu,
    sideNote: () => sideNote,
    sideRow: () => sideRow,
    sideSkeleton: () => sideSkeleton,
    sideToast: () => sideToast,
    sideUndo: () => sideUndo,
    slugify: () => slugify,
    stageIn: () => stageIn,
    stageOfFolder: () => stageOfFolder,
    statusGlyph: () => statusGlyph,
    stepIndex: () => stepIndex,
    subjectName: () => subjectName,
    takenName: () => takenName,
    timeRange: () => timeRange,
    tip: () => tip,
    tipPlace: () => tipPlace,
    todayKey: () => todayKey,
    toggleRow: () => toggleRow,
    typeBadge: () => typeBadge,
    typeBadgeLook: () => typeBadgeLook,
    typeColor: () => typeColor,
    typeColorIn: () => typeColorIn,
    typeOf: () => typeOf,
    untitledDated: () => untitledDated,
    untitledName: () => untitledName,
    unzipStore: () => unzipStore,
    updateGuard: () => updateGuard,
    useObsidian: () => useObsidian,
    vaultFolders: () => vaultFolders,
    versionKey: () => versionKey,
    viewKindOf: () => viewKindOf,
    watchSchema: () => watchSchema,
    winOf: () => winOf,
    withRecord: () => withRecord,
    workStateOf: () => workStateOf,
    writeKeyStore: () => writeKeyStore,
    zipStore: () => zipStore
  });

  // kit/default-schema.ts
  var DEFAULT_SCHEMA = {
    "$comment": "The structure of an ICOR for Life folder: every type of note, where it lives, its fields, the values a field allows and which types its links point to. Plugins, scripts, skills and any AI read this one file. Change the structure here first. Colours: a type's `color` names a key of `palette`; a folder wears its stage's colour, and a type's own folder (its `folder`) wears its type's colour. A type's `labels` gives the words shown for a field's values (a project's `status: active` reads Started); `optional_when` names a required field a note may leave empty while another field has one of the listed values (a draft project may have no goal yet). A type's `quick` lists the fields shown while writing, two or three at most: the properties ICOR Objects offers on an object made inline in a note, the rest stay in the Properties panel. `shared` names the fields any type may carry without listing them: `from` links to the note an object was made in (a line of a daily note turned into an object), written by ICOR Objects, never required. A person's or company's `image` links to a picture in 10 Files/Images (their photo, a logo): ICOR Objects and the other plugins show it as the note's avatar wherever its type's icon would be (round for a person, a rounded square for a company); without one they show the type's icon.",
    "schema": 1,
    "common": [
      "type",
      "created",
      "tags"
    ],
    "shared": [
      "from"
    ],
    "folders": {
      "00 Inbox": "scans (Scanner Inbox/) and anything not yet sorted",
      "01 Daily Notes": "your raw writing: one note a day and quick scratch notes; never edited by an AI",
      "02 Journal": "your journal entries, by date",
      "03 My Life": "the map of your life: Key Elements, Goals, Projects, Topics, Habits",
      "04 Notes": "your knowledge: ideas, outlines, drafts, documents, meetings, highlights",
      "05 Contacts": "people and companies",
      "06 Sources": "what others made: one source note per book, article, video, podcast, post or paper, with your highlights",
      "07 Planner": "tasks synced from your task apps by the Planner plugin",
      "08 Workbench": "work in progress: one dated folder per piece of work, anything goes inside; finished work moves to Done/",
      "09 AI": "your AI's own folder: how it works here (Skills/), what it learned (Memory.md), what it did (Log/), the weekly reviews (Reviews/), your bots (Bots/) and every conversation (Conversations/)",
      "10 Files": "files only (Images/, Videos/, Audio/, Documents/, by extension as `files` says), embedded from notes",
      "11 Databases": "Objects.base (every object, a view per type), and data too large or row-shaped for notes; no notes"
    },
    "files": {
      "$comment": "Where a file goes inside 10 Files, by its extension. An AI, the guard (_System/Tools/guard-paths.py) and the ICOR Objects plugin all follow this map; a file whose extension is not here goes to 00 Inbox.",
      "Images": {
        "what": "pictures, screenshots, photos, drawings",
        "extensions": [
          "png",
          "jpg",
          "jpeg",
          "gif",
          "webp",
          "heic",
          "heif",
          "avif",
          "svg",
          "bmp",
          "tif",
          "tiff"
        ]
      },
      "Videos": {
        "what": "screen recordings, clips you filmed, recordings of calls and talks",
        "extensions": [
          "mp4",
          "mov",
          "m4v",
          "webm",
          "mkv",
          "avi"
        ]
      },
      "Audio": {
        "what": "voice memos, recordings, sounds",
        "extensions": [
          "mp3",
          "m4a",
          "wav",
          "aac",
          "flac",
          "ogg",
          "opus",
          "aif",
          "aiff",
          "caf"
        ]
      },
      "Documents": {
        "what": "PDFs, office files, e-books, spreadsheets you keep",
        "extensions": [
          "pdf",
          "doc",
          "docx",
          "xls",
          "xlsx",
          "ppt",
          "pptx",
          "odt",
          "ods",
          "odp",
          "rtf",
          "pages",
          "numbers",
          "key",
          "epub",
          "txt",
          "csv"
        ]
      }
    },
    "stages": {
      "input": {
        "label": "Input",
        "color": "#5271FC",
        "folders": [
          "00 Inbox",
          "01 Daily Notes",
          "02 Journal"
        ]
      },
      "control": {
        "label": "Control",
        "color": "#52F49A",
        "folders": [
          "03 My Life",
          "04 Notes",
          "05 Contacts",
          "06 Sources",
          "10 Files",
          "11 Databases"
        ]
      },
      "output": {
        "label": "Output",
        "color": "#FD63FF",
        "folders": [
          "07 Planner",
          "08 Workbench"
        ]
      },
      "refine": {
        "label": "Refine",
        "color": "#F8A73E",
        "folders": [
          "09 AI"
        ],
        "about": "09 AI: what your AI did (Log), what it learned (Memory.md) and the weekly reviews (Reviews); the plugins (ICOR Agents, Connect, Focus) refine too"
      }
    },
    "palette": {
      "input": "#5271FC",
      "control": "#52F49A",
      "output": "#FD63FF",
      "refine": "#F8A73E",
      "teams": "#8863F3"
    },
    "my_life": [
      "key-element",
      "goal",
      "project",
      "topic",
      "habit"
    ],
    "worlds": {
      "inner": "04 Notes",
      "outer": "06 Sources"
    },
    "types": {
      "capture": {
        "label": "Capture",
        "description": "Older clips from the Outer World inbox, before sources had their own room.",
        "folder": "00 Inbox/Outer World",
        "template": null,
        "icon": "inbox",
        "color": "input",
        "owner": "you",
        "required": [
          "captured",
          "source_url"
        ],
        "fields": [
          "author",
          "captured",
          "created",
          "my_thought",
          "processed",
          "processed_into",
          "processed_summary",
          "published",
          "source_url",
          "tags"
        ],
        "values": {},
        "links": {}
      },
      "company": {
        "label": "Company",
        "description": "One company or organisation.",
        "folder": "05 Contacts/Companies",
        "template": "company.md",
        "icon": "building-2",
        "color": "control",
        "owner": "you",
        "required": [
          "name"
        ],
        "fields": [
          "created",
          "industry",
          "name",
          "image",
          "people",
          "tags",
          "website",
          "location"
        ],
        "quick": [
          "people",
          "industry"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          }
        }
      },
      "document": {
        "label": "Document",
        "description": "A note with a file attached (a contract, an invoice, an ID); the file lives in 10 Files/Documents.",
        "folder": "04 Notes",
        "template": "document.md",
        "icon": "file-badge",
        "color": "control",
        "owner": "you",
        "required": [
          "doc_type",
          "source_file"
        ],
        "fields": [
          "amount",
          "companies",
          "created",
          "currency",
          "doc_type",
          "expiry_date",
          "issued_on",
          "key_elements",
          "people",
          "preview_image",
          "processed",
          "processed_into",
          "processed_summary",
          "projects",
          "source_file",
          "tags",
          "topics"
        ],
        "quick": [
          "doc_type",
          "people",
          "projects"
        ],
        "values": {
          "doc_type": [
            "contract",
            "invoice",
            "receipt",
            "id",
            "certificate",
            "statement",
            "letter",
            "manual",
            "other",
            "report"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "video": {
        "label": "Video",
        "description": "A video you keep: a screen recording, a clip you filmed, a recording of a call or a talk. The file lives in 10 Files/Videos; this note says what it is, when it was recorded and who and what it is about, and links to the file in source_file. A video someone else published (a YouTube video, a course lesson) is a source in 06 Sources instead.",
        "folder": "04 Notes/Videos",
        "template": "video.md",
        "icon": "film",
        "color": "control",
        "owner": "you",
        "required": [
          "video_type",
          "source_file"
        ],
        "fields": [
          "created",
          "video_type",
          "source_file",
          "recorded_on",
          "duration",
          "preview_image",
          "people",
          "companies",
          "projects",
          "key_elements",
          "topics",
          "tags"
        ],
        "quick": [
          "video_type",
          "people",
          "projects"
        ],
        "values": {
          "video_type": [
            "screen-recording",
            "clip",
            "call",
            "talk",
            "tutorial",
            "other"
          ]
        },
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        }
      },
      "artifact": {
        "label": "Artifact",
        "description": "A page a bot made on request: a dashboard, a small website, a mockup, an explainer or a chart. One self-contained page (CSS and JavaScript inline, nothing from the web) in a folder with its note; the note says what it is for and links to what it serves. It opens in the system browser. Only the pieces worth keeping are filed here; a throwaway mockup stays in the Workbench.",
        "folder": "04 Notes/Artifacts",
        "template": "artifact.md",
        "icon": "app-window",
        "color": "control",
        "owner": "ai",
        "required": [
          "artifact_type",
          "entry"
        ],
        "fields": [
          "created",
          "artifact_type",
          "entry",
          "made_by",
          "version",
          "status",
          "projects",
          "key_elements",
          "topics",
          "preview_image",
          "tags"
        ],
        "values": {
          "artifact_type": [
            "dashboard",
            "website",
            "mockup",
            "explainer",
            "chart",
            "other"
          ],
          "status": [
            "draft",
            "final",
            "retired"
          ]
        },
        "links": {
          "made_by": {
            "to": "bot",
            "many": false
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        },
        "path": "<Title>/<Title>.md"
      },
      "handwriting": {
        "label": "Handwritten note",
        "description": "Something you wrote or drew by hand in ICOR Handwriting: a notebook page or a canvas. It lands in 00 Inbox and waits to be processed, by hand or by your AI (the text goes under ## AI Expansion, your strokes stay as they are), then it is linked as context or archived here. The strokes are an SVG in 10 Files/Images/Handwriting.",
        "folder": "04 Notes/Handwriting",
        "template": "handwriting.md",
        "icon": "pen-line",
        "color": "input",
        "owner": "you",
        "required": [
          "ink_file",
          "ink_mode"
        ],
        "fields": [
          "created",
          "ink_file",
          "ink_mode",
          "key_elements",
          "paper",
          "paper_size",
          "people",
          "processed",
          "processed_into",
          "processed_summary",
          "projects",
          "tags",
          "topics"
        ],
        "quick": [
          "projects",
          "topics"
        ],
        "values": {
          "ink_mode": [
            "notebook",
            "canvas"
          ],
          "paper": [
            "blank",
            "lines",
            "grid",
            "dots",
            "margin",
            "cornell",
            "isometric",
            "music"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          }
        }
      },
      "goal": {
        "label": "Goal",
        "description": "An outcome you want, anchored in one of your Key Elements and carried by Projects and Habits.",
        "folder": "03 My Life/Goals",
        "template": "goal.md",
        "icon": "target",
        "color": "refine",
        "owner": "you",
        "required": [
          "status"
        ],
        "fields": [
          "created",
          "key_elements",
          "status",
          "tags",
          "target_date"
        ],
        "quick": [
          "key_elements",
          "target_date"
        ],
        "values": {
          "status": [
            "not-achieved",
            "achieved"
          ]
        },
        "links": {
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "habit": {
        "label": "Habit",
        "description": "A recurring rhythm with a cadence that carries your Goals. What you know about it lives here: why it matters, what counts as done, how it is going. Its check-ins are in the note too: the Check-ins table at its end, a row a day, newest first, which the Planner adds to.",
        "folder": "03 My Life/Habits",
        "template": "habit.md",
        "icon": "repeat",
        "color": "output",
        "owner": "you",
        "required": [],
        "fields": [
          "cadence",
          "cadence_days",
          "created",
          "goals",
          "key_elements",
          "month_day",
          "name",
          "started_on",
          "status",
          "tags"
        ],
        "quick": [
          "cadence",
          "goals"
        ],
        "values": {
          "status": [
            "active",
            "paused",
            "abandoned"
          ],
          "cadence": [
            "daily",
            "weekdays",
            "weekly",
            "monthly"
          ],
          "cadence_days": [
            "mon",
            "tue",
            "wed",
            "thu",
            "fri",
            "sat",
            "sun"
          ]
        },
        "links": {
          "goals": {
            "to": "goal",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "icor-reflection": {
        "label": "Icor reflection",
        "description": "",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "control",
        "owner": "plugin",
        "required": [
          "category",
          "myicor_id",
          "reflected_at"
        ],
        "fields": [
          "category",
          "created",
          "myicor_id",
          "pinned",
          "quality_score",
          "reflected_at",
          "synced_at",
          "tags"
        ],
        "values": {},
        "links": {}
      },
      "journal": {
        "label": "Journal",
        "description": "Something that happened or was thought, written on purpose, with a date: interaction, note, thought or milestone.",
        "folder": "02 Journal",
        "template": "journal.md",
        "icon": "book-heart",
        "color": "input",
        "owner": "you",
        "required": [
          "date",
          "journal_type"
        ],
        "fields": [
          "title",
          "created",
          "date",
          "journal_type",
          "key_element",
          "linked_people",
          "linked_projects",
          "linked_topics",
          "mood",
          "pinned",
          "source",
          "tags"
        ],
        "quick": [
          "key_element",
          "linked_people",
          "journal_type"
        ],
        "values": {
          "journal_type": [
            "interaction",
            "note",
            "thought",
            "milestone"
          ],
          "mood": [
            "Great",
            "Good",
            "Okay",
            "Low",
            "Rough"
          ]
        },
        "links": {
          "linked_people": {
            "to": "person",
            "many": true
          },
          "linked_topics": {
            "to": "topic",
            "many": true
          },
          "linked_projects": {
            "to": "project",
            "many": true
          },
          "key_element": {
            "to": "key-element",
            "many": false
          }
        },
        "path": "YYYY/MM/YYYY-MM-DD_<slug>.md",
        "sections": [
          "## Original Text",
          "## AI Expansion"
        ]
      },
      "key-element": {
        "label": "Key Element",
        "description": "A big area of your life (Health, Family, Work, Finances).",
        "folder": "03 My Life/Key Elements",
        "template": "key-element.md",
        "icon": "gem",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "goals",
          "people",
          "tags"
        ],
        "quick": [
          "goals",
          "people"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "goals": {
            "to": "goal",
            "many": true
          }
        }
      },
      "note": {
        "label": "Note",
        "description": "Your knowledge about one subject: an idea, an outline, meeting notes, a draft. What someone else made is a source in 06 Sources.",
        "folder": "04 Notes",
        "template": "note.md",
        "icon": "file-text",
        "color": "control",
        "owner": "you",
        "required": [
          "note_type"
        ],
        "fields": [
          "ai_summary",
          "audio_retained",
          "companies",
          "created",
          "idea_status",
          "key_elements",
          "note_type",
          "people",
          "projects",
          "source_url",
          "tags",
          "topics",
          "transcribed_by",
          "transcript"
        ],
        "quick": [
          "projects",
          "topics"
        ],
        "values": {
          "note_type": [
            "idea",
            "outline",
            "meeting",
            "draft",
            "other"
          ],
          "idea_status": [
            "open",
            "promoted",
            "parked",
            "dropped"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "pdf-highlight": {
        "label": "Pdf highlight",
        "description": "A passage you highlighted in a PDF, written by ICOR PDF Annotation into 04 Notes/Highlights. source_file links to the PDF; document links to the note that holds that PDF: a document in 04 Notes or a source in 06 Sources, whichever has the PDF in its source_file.",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "control",
        "owner": "plugin",
        "required": [
          "anchor",
          "color",
          "created",
          "cssclasses",
          "highlight_id",
          "page",
          "rects",
          "source_file"
        ],
        "fields": [
          "anchor",
          "canvases",
          "color",
          "created",
          "cssclasses",
          "document",
          "highlight_id",
          "image",
          "linked_notes",
          "page",
          "quote",
          "rects",
          "selection",
          "source_file",
          "tags"
        ],
        "values": {
          "anchor": [
            "selection",
            "rect"
          ]
        },
        "links": {}
      },
      "person": {
        "label": "Person",
        "description": "One person you know: their properties (role, relation, email). The story lives in journal entries that link to them.",
        "folder": "05 Contacts/People",
        "template": "person.md",
        "icon": "user",
        "color": "control",
        "owner": "you",
        "required": [
          "name"
        ],
        "fields": [
          "aliases",
          "birthday",
          "companies",
          "created",
          "email",
          "last_contact",
          "name",
          "image",
          "next_action",
          "relation",
          "role",
          "tags",
          "phone",
          "location"
        ],
        "quick": [
          "companies",
          "relation"
        ],
        "values": {
          "relation": [
            "family",
            "partner",
            "friend",
            "colleague",
            "client",
            "member",
            "service-provider",
            "other"
          ]
        },
        "links": {
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "planner-item": {
        "label": "Task",
        "description": "One thing to do, as a note: your own tasks and the ones from your task apps. The Planner plans them on your week, shows each as a task page, and keeps the ones from other apps in step.",
        "folder": null,
        "template": null,
        "icon": "square-check",
        "color": "output",
        "owner": "plugin",
        "required": [
          "external_id",
          "priority",
          "source",
          "status",
          "title"
        ],
        "fields": [
          "created",
          "created_at",
          "done_at",
          "done_here",
          "done_local",
          "due",
          "due_string",
          "duration_minutes",
          "external_id",
          "kind",
          "last_completed_due",
          "linked_note",
          "occurrences",
          "parent_id",
          "planned_day",
          "planned_half",
          "planned_order",
          "priority",
          "recurring",
          "reopen_pending",
          "source",
          "source_status",
          "speedy_block",
          "status",
          "synced_at",
          "tags",
          "title",
          "url",
          "weekly_goal"
        ],
        "values": {
          "status": [
            "open",
            "done"
          ],
          "kind": [
            "task",
            "speedy"
          ]
        },
        "links": {}
      },
      "planner-routine": {
        "label": "Routine",
        "description": "A block of steps you do on set days at a set time, like a morning start. The Planner puts it on your days, ticks its steps and shows each routine as a page with a calendar of how it went.",
        "folder": null,
        "template": null,
        "icon": "list-checks",
        "color": "output",
        "owner": "plugin",
        "required": [
          "active",
          "end",
          "name",
          "routine_type",
          "start",
          "weekdays"
        ],
        "fields": [
          "active",
          "created",
          "created_at",
          "end",
          "name",
          "routine_type",
          "speedies",
          "start",
          "tags",
          "weekdays"
        ],
        "values": {
          "routine_type": [
            "morning",
            "afternoon",
            "evening"
          ],
          "active": [
            "true",
            "false"
          ],
          "speedies": [
            "true",
            "false"
          ]
        },
        "links": {}
      },
      "planner-week": {
        "label": "Planner week",
        "description": "",
        "folder": null,
        "template": null,
        "icon": null,
        "color": "output",
        "owner": "plugin",
        "required": [
          "week"
        ],
        "fields": [
          "created",
          "created_at",
          "tags",
          "week"
        ],
        "values": {},
        "links": {}
      },
      "project": {
        "label": "Project",
        "description": "Work with an end that serves a goal. Every project names its goal; a draft (an idea not started yet) may wait for one.",
        "folder": "03 My Life/Projects",
        "template": "project.md",
        "icon": "folder-kanban",
        "color": "teams",
        "owner": "you",
        "required": [
          "goal",
          "status"
        ],
        "fields": [
          "created",
          "end_date",
          "external_links",
          "focus_rank",
          "goal",
          "key_elements",
          "start_date",
          "status",
          "tags"
        ],
        "quick": [
          "goal",
          "key_elements"
        ],
        "values": {
          "status": [
            "draft",
            "active",
            "paused",
            "done",
            "dropped"
          ]
        },
        "labels": {
          "status": {
            "draft": "Draft",
            "active": "Started",
            "paused": "Paused",
            "done": "Finished",
            "dropped": "Dropped"
          }
        },
        "optional_when": {
          "goal": {
            "status": [
              "draft"
            ]
          }
        },
        "links": {
          "goal": {
            "to": "goal",
            "many": false
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          }
        }
      },
      "scratchpad": {
        "label": "Scratchpad",
        "description": "Your raw writing for one day, or a quick scratch note. Never edited or marked by an AI.",
        "folder": "01 Daily Notes",
        "template": null,
        "icon": "notebook-pen",
        "color": "input",
        "owner": "you",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date",
          "processed",
          "processed_into",
          "processed_summary",
          "session_ids",
          "source",
          "tags"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/MM/YYYY-MM-DD.md"
      },
      "topic": {
        "label": "Topic",
        "description": "A subject you follow over time. Up to three are in focus for a quarter (`in_focus`, chosen in the quarterly review).",
        "folder": "03 My Life/Topics",
        "template": "topic.md",
        "icon": "hash",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "in_focus",
          "related_topics",
          "tags"
        ],
        "quick": [
          "related_topics",
          "in_focus"
        ],
        "values": {},
        "links": {
          "related_topics": {
            "to": "topic",
            "many": true
          }
        }
      },
      "source": {
        "label": "Source",
        "description": "Something someone else made: a book, article, video, podcast, post or paper, with your highlights. Synced by the Web Clipper or Readwise, linked to what it serves. When you keep its file (a PDF in 10 Files/Documents), source_file links to it, and the highlights ICOR PDF Annotation makes in that PDF link back to this source.",
        "folder": "06 Sources",
        "template": "source.md",
        "icon": "library",
        "color": "control",
        "owner": "you",
        "required": [
          "source_type"
        ],
        "fields": [
          "author",
          "captured",
          "companies",
          "consumed",
          "created",
          "key_elements",
          "my_thought",
          "people",
          "projects",
          "published",
          "source_file",
          "source_type",
          "source_url",
          "tags",
          "topics"
        ],
        "quick": [
          "source_type",
          "author",
          "topics"
        ],
        "values": {
          "source_type": [
            "book",
            "article",
            "video",
            "podcast",
            "post",
            "paper",
            "other"
          ]
        },
        "links": {
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          },
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          }
        }
      },
      "meeting": {
        "label": "Meeting",
        "description": "A meeting: who was there, what was said, decided and left open.",
        "folder": "04 Notes/Meetings",
        "template": "meeting.md",
        "icon": "calendar-clock",
        "color": "control",
        "owner": "you",
        "required": [],
        "fields": [
          "created",
          "tags",
          "date",
          "started",
          "ended",
          "platform",
          "people",
          "companies",
          "projects",
          "key_elements",
          "topics"
        ],
        "quick": [
          "people",
          "projects"
        ],
        "values": {},
        "links": {
          "people": {
            "to": "person",
            "many": true
          },
          "companies": {
            "to": "company",
            "many": true
          },
          "projects": {
            "to": "project",
            "many": true
          },
          "key_elements": {
            "to": "key-element",
            "many": true
          },
          "topics": {
            "to": "topic",
            "many": true
          }
        },
        "ask": [
          "date",
          "platform"
        ]
      },
      "log": {
        "label": "AI log",
        "description": "What an AI did in this folder on one day: one entry per change, when, who, where and what. Written by the AI, never edited afterwards.",
        "folder": "09 AI/Log",
        "template": null,
        "icon": "scroll-text",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/MM/YYYY-MM-DD AI log.md"
      },
      "review": {
        "label": "Review",
        "description": "One review, written with the AI. Weekly (skill weekly-review, YYYY/YYYY-Www.md): what happened, what worked, what to refine, and the Weekly Goals for the coming week. Quarterly (skill quarterly-review, YYYY/YYYY-Qn.md, with `quarter` and the `week` it was held in): the goals, the three Topics in focus, and what was retired or promoted.",
        "folder": "09 AI/Reviews",
        "template": null,
        "icon": "refresh-cw",
        "color": "refine",
        "owner": "ai",
        "required": [
          "week"
        ],
        "fields": [
          "created",
          "quarter",
          "week"
        ],
        "values": {},
        "links": {},
        "path": "YYYY/YYYY-Www.md"
      },
      "bot": {
        "label": "Bot",
        "description": "One of your bots: who it is, its face, its voice and its model, with its role in plain words as the body. Its memory is the note beside it; its conversations link to it. Made by the lead bot or ICOR Agents.",
        "folder": "09 AI/Bots",
        "template": null,
        "icon": "bot",
        "color": "refine",
        "owner": "ai",
        "required": [
          "name"
        ],
        "fields": [
          "created",
          "name",
          "description",
          "face",
          "eyes",
          "color",
          "avatar",
          "section",
          "pinned",
          "order",
          "lead",
          "hidden",
          "model",
          "codex_model",
          "gemini_model",
          "tools",
          "skills",
          "voice",
          "voice_id",
          "voice_speed",
          "voice_language",
          "permission",
          "notify"
        ],
        "values": {
          "permission": [
            "ask",
            "edits",
            "plan",
            "full"
          ],
          "notify": [
            "always",
            "need",
            "never"
          ]
        },
        "links": {},
        "path": "<Name>/<Name>.md"
      },
      "conversation": {
        "label": "Conversation",
        "description": "One conversation with the AI: a bot's day (one note a day, linked to the bot) or a saved chat. The bot, the notes it was asked about and the notes it worked on are links. Written by ICOR Agents as the conversation goes.",
        "folder": "09 AI/Conversations",
        "template": null,
        "icon": "messages-square",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date"
        ],
        "fields": [
          "created",
          "date",
          "bot",
          "provider",
          "source",
          "session_ids"
        ],
        "values": {},
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        },
        "path": "YYYY/MM/YYYY-MM-DD <name>.md"
      },
      "bot-journal": {
        "label": "Bot journal",
        "description": "One bot's journal for one day: the insights it wrote down from its own area of work after a conversation went quiet, each linked to the conversation it came from. Written by ICOR Agents; the person's own journal is never written by a bot.",
        "folder": "09 AI/Bots",
        "template": null,
        "icon": "notebook-pen",
        "color": "refine",
        "owner": "ai",
        "required": [
          "date",
          "bot"
        ],
        "fields": [
          "created",
          "date",
          "bot"
        ],
        "values": {},
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        },
        "path": "<Name>/Journal/YYYY-MM-DD <Name> journal.md"
      },
      "ai-routine": {
        "label": "AI routine",
        "description": "A job your AI does again and again, scheduled in ICOR Agents: which bot does it, when, and whether it is on. The steps are the body of the note, in plain words. A routine note without these properties only describes the job and never runs on its own. Not the Planner's routine (planner-routine), which is a block of steps for your day.",
        "folder": "09 AI/Routines",
        "template": null,
        "icon": "calendar-clock",
        "color": "refine",
        "owner": "ai",
        "required": [
          "bot",
          "schedule",
          "enabled"
        ],
        "fields": [
          "created",
          "bot",
          "schedule",
          "enabled",
          "permission"
        ],
        "values": {
          "enabled": [
            "true",
            "false"
          ],
          "permission": [
            "ask",
            "accept-edits"
          ]
        },
        "links": {
          "bot": {
            "to": "bot",
            "many": false
          }
        }
      }
    }
  };

  // kit/settings.ts
  var OB = null;
  function useObsidian(o) {
    OB = o;
  }
  var kitObsidian = () => OB;
  var ob = () => {
    if (!OB) throw new Error("ICOR kit: call useObsidian({ Setting, … }) before drawing a settings page");
    return OB;
  };
  var docOf = (el) => el.doc ?? el.ownerDocument;
  var winOf = (el) => el.win ?? docOf(el).defaultView;
  function newEl(near, tag) {
    const doc = typeof near.createElement === "function" ? near : docOf(near);
    const win = doc.win ?? doc.defaultView;
    return typeof win?.createEl === "function" ? win.createEl(tag) : doc.createElement(tag);
  }
  var QUIET_DEBUG = false;
  function kitDebug(on) {
    QUIET_DEBUG = on;
  }
  function kitQuiet(e) {
    if (QUIET_DEBUG) console.debug("ICOR kit: passed over", e);
  }
  var seq = 0;
  var uid = (what) => `ik-set-${what}-${++seq}`;
  function mk(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var icon = (el, id) => {
    OB?.setIcon?.(el, id);
    return el;
  };
  var drawIcon = icon;
  var btn = (parent, label, kind = "") => {
    const b = mk(parent, "button", ["ik-btn", ...kind.split(" ").filter(Boolean).map((k) => `ik-btn--${k}`)].join(" "), label);
    b.type = "button";
    return b;
  };
  var isSetting = (h) => !!h.controlEl && !!h.settingEl;
  var mountOf = (host) => isSetting(host) ? host.controlEl : host;
  var hide = (el, hidden) => {
    el.hidden = hidden;
  };
  function settingsPage(containerEl, pluginId) {
    containerEl.classList.add("ik-set-tab");
    containerEl.setAttribute("data-ink-plugin", pluginId);
    const page = mk(containerEl, "div", "ik-set");
    page.setAttribute("data-ink-plugin", pluginId);
    return page;
  }
  var HEADER_HOOKS = [];
  function registerHeaderHook(hook) {
    if (!HEADER_HOOKS.includes(hook)) HEADER_HOOKS.push(hook);
  }
  function header(page, o) {
    const head = mk(page, "div", "ik-set-head");
    if (o.icon) {
      const i = icon(mk(head, "div", "ik-set-head__icon"), o.icon);
      i.setAttribute("aria-hidden", "true");
      if (o.place) i.style.setProperty("--place", o.place);
    }
    const main = mk(head, "div", "ik-set-head__main");
    const title = mk(main, "div", "ik-set-head__title", o.title);
    title.setAttribute("role", "heading");
    title.setAttribute("aria-level", "2");
    mk(main, "div", "ik-set-head__lede", o.lede);
    const meta = mk(main, "div", "ik-set-head__meta");
    if (o.version) mk(meta, "span", "ik-set-head__version", o.version);
    for (const l of o.links ?? []) link(meta, { text: l.label, href: l.href });
    if (o.deps?.length) {
      const deps = mk(main, "div", "ik-set-head__deps");
      for (const d of o.deps) {
        const chip = mk(deps, "span", `ik-chip ik-set-dep ${d.on ? "is-on" : "is-off"}`);
        mk(chip, "span", "ik-dot");
        mk(chip, "span", "", `${d.name} · ${d.on ? "on" : "off"}`);
        if (!d.on && d.turnOn) {
          const turn = btn(deps, "Turn on", "ghost sm");
          turn.addEventListener("click", () => {
            void d.turnOn?.();
          });
        }
      }
    }
    const id = page.getAttribute("data-ink-plugin") ?? "";
    for (const hook of HEADER_HOOKS) {
      try {
        hook(page, id);
      } catch (e) {
        console.error(e);
      }
    }
    return head;
  }
  function banner(page, o) {
    const b = mk(page, "div", "ik-set-banner");
    b.setAttribute("role", "status");
    icon(mk(b, "span", "ik-set-banner__icon"), o.icon ?? "alert-triangle").setAttribute("aria-hidden", "true");
    mk(b, "span", "ik-set-banner__text", o.text);
    if (o.action) {
      const a = o.action;
      btn(b, a.label, "sm").addEventListener("click", () => {
        void a.run();
      });
    }
    return b;
  }
  function group(page, o) {
    const el = mk(page, "section", "ik-set-group");
    if (o.id) el.id = o.id;
    const head = mk(el, "div", "ik-set-group__head");
    const title = mk(head, "span", "ik-set-group__title", o.name);
    title.setAttribute("role", "heading");
    title.setAttribute("aria-level", "3");
    if (o.lede) mk(el, "div", "ik-set-group__lede", o.lede);
    const body = mk(el, "div", "ik-set-group__body");
    if (o.info) info(head, { label: o.name, ...typeof o.info === "string" ? { text: o.info } : o.info }, el);
    return { el, head, body };
  }
  function setRow(container, o) {
    const s = new (ob()).Setting(container);
    s.setName(o.name);
    if (o.sub) s.setDesc(o.sub);
    s.settingEl.classList.add("ik-set-row");
    if (!o.sub) s.settingEl.classList.add("ik-set-row--bare");
    if (o.stack) s.settingEl.classList.add("ik-set-row--stack");
    if (o.cls) for (const c of o.cls.split(/\s+/).filter(Boolean)) s.settingEl.classList.add(c);
    if (o.id) s.settingEl.id = o.id;
    s.nameEl.classList.add("ik-set-row__label");
    s.descEl.classList.add("ik-set-row__sub");
    s.controlEl.classList.add("ik-set-row__control");
    if (o.info) {
      const io = typeof o.info === "string" ? { text: o.info } : { ...o.info };
      if (o.link && !io.link) io.link = o.link;
      info(s.nameEl, { label: o.name, ...io }, s.settingEl, s.infoEl);
    }
    return s;
  }
  function toggleRow(container, o) {
    const s = setRow(container, o);
    s.addToggle((t) => {
      t.setValue(o.value);
      t.onChange(o.onChange);
      t.toggleEl.classList.add("ik-toggle");
      t.toggleEl.setAttribute("aria-label", o.name);
      s.nameEl.classList.add("is-toggle-label");
      s.nameEl.addEventListener("click", (ev) => {
        if (!ev.target.closest?.(".ik-set-info, .ik-tip")) t.toggleEl.click();
      });
    });
    return s;
  }
  function tipPlace(o) {
    const gap = o.gap ?? 6;
    const above = o.btn.top - o.tip.height - gap >= o.boundTop;
    const top = above ? o.btn.top - o.host.top - o.tip.height - gap : o.btn.bottom - o.host.top + gap;
    const centre = o.btn.left + o.btn.width / 2 - o.host.left - o.tip.width / 2;
    const left = Math.max(0, Math.min(centre, Math.max(0, o.host.width - o.tip.width)));
    return { side: above ? "above" : "below", top: Math.round(top), left: Math.round(left) };
  }
  var fillTip = (box, o) => {
    const m = /^(.+?[.!?])(\s+[\s\S]*)?$/.exec(o.text.trim());
    mk(box, "span", "ik-tip__lead", m ? m[1] : o.text);
    if (m?.[2]) mk(box, "span", "ik-tip__rest", m[2]);
    if (o.link) {
      const l = link(box, { text: o.linkText ?? "How it works", href: o.link });
      l.classList.add("ik-tip__link");
    }
  };
  function info(after, o, host = after, moreIn) {
    const win = winOf(after);
    const button = mk(after, "button", "ik-set-info");
    button.type = "button";
    icon(button, "info");
    button.setAttribute("aria-label", `About ${o.label.toLowerCase().startsWith("about ") ? o.label.slice(6) : o.label}`);
    const tipId = uid("tip");
    button.setAttribute("aria-describedby", tipId);
    host.classList.add("ik-set-tiphost");
    const tip2 = mk(host, "div", "ik-tip");
    tip2.id = tipId;
    tip2.setAttribute("role", "tooltip");
    fillTip(tip2, o);
    hide(tip2, true);
    let more = null;
    if (moreIn) {
      more = mk(moreIn, "div", "ik-set-row__more");
      more.id = uid("more");
      fillTip(more, o);
      hide(more, true);
      button.setAttribute("aria-controls", more.id);
      button.setAttribute("aria-expanded", "false");
    }
    let openT = null, closeT = null, touch = false;
    const clear = () => {
      if (openT !== null) {
        win.clearTimeout(openT);
        openT = null;
      }
      if (closeT !== null) {
        win.clearTimeout(closeT);
        closeT = null;
      }
    };
    const place = () => {
      const b = button.getBoundingClientRect?.(), h = host.getBoundingClientRect?.(), t = tip2.getBoundingClientRect?.();
      if (!b || !h || !t) return;
      const pane = host.closest?.(".vertical-tab-content, .ik-set");
      const p = tipPlace({ btn: b, host: h, tip: { width: t.width, height: t.height }, boundTop: pane?.getBoundingClientRect?.().top ?? 0 });
      tip2.style.setProperty("--ik-tip-x", `${p.left}px`);
      tip2.style.setProperty("--ik-tip-y", `${p.top}px`);
      tip2.classList.toggle("is-below", p.side === "below");
    };
    const api = {
      button,
      tip: tip2,
      more,
      open() {
        clear();
        if (!tip2.hidden) return;
        hide(tip2, false);
        place();
        tip2.classList.add("is-open");
      },
      close() {
        clear();
        tip2.classList.remove("is-open");
        hide(tip2, true);
      },
      isOpen: () => !tip2.hidden
    };
    const later = (fn, ms) => win.setTimeout(fn, ms);
    const leave = () => {
      if (openT !== null) {
        win.clearTimeout(openT);
        openT = null;
      }
      if (closeT === null && !tip2.hidden) closeT = later(() => api.close(), 120);
    };
    const stay = () => {
      if (closeT !== null) {
        win.clearTimeout(closeT);
        closeT = null;
      }
    };
    button.addEventListener("pointerdown", (ev) => {
      touch = ev.pointerType === "touch" || ev.pointerType === "pen";
    });
    button.addEventListener("pointerenter", (ev) => {
      if (ev.pointerType && ev.pointerType !== "mouse") return;
      stay();
      if (tip2.hidden && openT === null) openT = later(() => {
        openT = null;
        api.open();
      }, 300);
    });
    button.addEventListener("pointerleave", leave);
    tip2.addEventListener("pointerenter", stay);
    tip2.addEventListener("pointerleave", leave);
    button.addEventListener("focus", () => {
      if (!touch && !OB?.Platform?.isMobile) api.open();
    });
    button.addEventListener("blur", (ev) => {
      const to = ev.relatedTarget;
      if (!to || !tip2.contains(to)) api.close();
    });
    tip2.addEventListener("focusout", (ev) => {
      const to = ev.relatedTarget;
      if (to !== button && (!to || !tip2.contains(to))) api.close();
    });
    const esc = (ev) => {
      const k = ev;
      if (k.key !== "Escape") return;
      const wasOpen = !tip2.hidden || (more ? !more.hidden : false);
      api.close();
      if (more && !more.hidden) {
        hide(more, true);
        button.setAttribute("aria-expanded", "false");
      }
      if (wasOpen) {
        k.preventDefault();
        k.stopPropagation();
      }
    };
    button.addEventListener("keydown", esc);
    tip2.addEventListener("keydown", esc);
    button.addEventListener("click", (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      if ((touch || OB?.Platform?.isMobile) && more) {
        const open = more.hidden;
        hide(more, !open);
        button.setAttribute("aria-expanded", String(open));
        api.close();
      } else if (tip2.hidden) api.open();
      touch = false;
    });
    return api;
  }
  var tip = (after, o) => info(after, o, after);
  var outside = (href) => /^(https?:|mailto:)/i.test(href);
  function link(host, o) {
    const a = mk(host, "a", "ik-set-link", o.text);
    a.href = o.href;
    if (outside(o.href)) {
      a.target = "_blank";
      a.rel = "noopener";
      mk(a, "span", "ik-set-link__out", "↗").setAttribute("aria-hidden", "true");
    }
    return a;
  }
  var sapp = (app) => app;
  function openObsidianTab(app, tabId, filter) {
    const s = sapp(app).setting;
    s?.open?.();
    s?.openTabById?.(tabId);
    if (filter) {
      const t = s?.activeTab;
      t?.searchComponent?.setValue?.(filter);
      t?.updateHotkeyVisibility?.();
    }
  }
  function obsidianTabButton(host, o) {
    const b = btn(mountOf(host), o.label, "ghost sm");
    b.addEventListener("click", () => openObsidianTab(o.app, o.tab, o.filter));
    return b;
  }
  var FIELDS = "input:not([type=hidden]):not([disabled]), select:not([disabled]), textarea:not([disabled])";
  var FOCUSABLE = `${FIELDS}, button:not([disabled]), [tabindex]:not([tabindex="-1"])`;
  var shown = (el) => {
    for (let x = el; x; x = x.parentElement) if (x.hidden) return false;
    return true;
  };
  function firstField(el) {
    for (const sel of [FIELDS, FOCUSABLE]) {
      if (el.matches?.(sel) && shown(el)) return el;
      const f = Array.from(el.querySelectorAll?.(sel) ?? []).find(shown);
      if (f) return f;
    }
    return null;
  }
  function findIn(root, id) {
    if (root.id === id) return root;
    for (const c of Array.from(root.children)) {
      const f = findIn(c, id);
      if (f) return f;
    }
    return null;
  }
  function openSettings(app, pluginId, anchor) {
    const s = sapp(app).setting;
    s?.open?.();
    s?.openTabById?.(pluginId);
    if (!anchor) return Promise.resolve(!!s?.openTabById);
    const root = s?.activeTab?.containerEl;
    if (!root) return Promise.resolve(false);
    const win = winOf(root);
    const go = () => {
      const el = findIn(root, anchor);
      if (!el) return false;
      const det = el.closest?.("details") ?? null;
      if (det && !det.open) det.open = true;
      el.scrollIntoView?.({ block: "start", behavior: "smooth" });
      firstField(el)?.focus?.();
      return true;
    };
    return new Promise((done) => win.setTimeout(() => go() ? done(true) : win.setTimeout(() => done(go()), 120), 0));
  }
  function confirmInPlace(button, o) {
    button.addEventListener("click", () => {
      const parent = button.parentElement;
      if (!parent) return;
      const box = newEl(button, "span");
      box.className = "ik-set-confirm";
      box.setAttribute("role", "group");
      parent.insertBefore(box, button);
      hide(button, true);
      mk(box, "span", "ik-set-confirm__ask", o.ask);
      const yes = btn(box, o.confirm, "sm");
      yes.classList.add("ik-set-confirm__yes");
      const no = btn(box, "Cancel", "ghost sm");
      const back = () => {
        box.remove();
        hide(button, false);
        button.focus?.();
      };
      yes.addEventListener("click", () => {
        back();
        void o.run();
      });
      no.addEventListener("click", back);
      box.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
          ev.preventDefault();
          ev.stopPropagation();
          back();
        }
      });
      no.focus?.();
    });
  }
  function empty(host, o) {
    const e = mk(host, "div", "ik-empty ik-empty--compact");
    mk(e, "div", "ik-empty__title", o.title);
    if (o.text) mk(e, "div", "ik-empty__text", o.text);
    if (o.action) {
      const a = o.action;
      btn(e, a.label, "sm").addEventListener("click", () => {
        void a.run();
      });
    }
    return e;
  }
  var CONNECT_STATES = ["off", "checking", "on", "error", "partial"];
  function secretField(host, o) {
    const el = mk(mountOf(host), "div", "ik-set-secret");
    let input = null;
    const api = {
      el,
      get input() {
        return input;
      },
      setSaved(saved) {
        draw(saved);
      },
      submit() {
        const v = input?.value.trim() ?? "";
        if (!v) return;
        if (input) input.value = "";
        o.onInput?.(false);
        void o.onSave(v);
      },
      value: () => input?.value.trim() ?? ""
    };
    const draw = (saved) => {
      el.textContent = "";
      input = null;
      el.classList.toggle("is-saved", saved);
      if (saved) {
        const s = mk(el, "span", "ik-set-secret__saved");
        mk(s, "span", "ik-set-secret__dots", "••••").setAttribute("aria-hidden", "true");
        mk(s, "span", "", o.savedText ?? "saved on this device");
        btn(el, "Replace", "ghost sm").addEventListener("click", () => {
          draw(false);
          input?.focus?.();
        });
        return;
      }
      const field = mk(el, "div", "ik-field ik-set-secret__field");
      input = mk(field, "input");
      input.type = "password";
      input.autocomplete = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", o.label);
      if (o.placeholder) input.placeholder = o.placeholder;
      const inp = input;
      inp.addEventListener("input", () => o.onInput?.(!!inp.value.trim()));
      inp.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter" && o.submit !== null) {
          ev.preventDefault();
          api.submit();
        }
      });
      const paste = btn(field, "Paste", "ghost sm");
      paste.addEventListener("click", () => {
        const clip = winOf(el).navigator?.clipboard;
        void clip?.readText?.().then((t) => {
          inp.value = t.trim();
          o.onInput?.(!!inp.value);
          inp.focus?.();
        }, () => inp.focus?.());
      });
      if (o.submit !== null) btn(el, o.submit ?? "Save", "sm").addEventListener("click", () => api.submit());
    };
    draw(o.saved);
    return api;
  }
  var statusClass = (s) => `is-${s}`;
  function connectBlock(page, o) {
    const el = mk(page, "section", "ik-set-group ik-set-connect");
    el.id = `connect-${o.service}`;
    const card = mk(el, "div", "ik-set-group__body");
    const head = mk(card, "div", "ik-set-connect__head");
    icon(mk(head, "span", "ik-set-connect__logo"), o.logo ?? "plug").setAttribute("aria-hidden", "true");
    const who = mk(head, "div", "ik-set-connect__who");
    const name = mk(who, "div", "ik-set-connect__name", o.name);
    name.setAttribute("role", "heading");
    name.setAttribute("aria-level", "3");
    const status = mk(who, "div", "ik-set-status ik-set-connect__sub");
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    mk(status, "span", "ik-dot");
    const statusText = mk(status, "span", "ik-set-status__text");
    const button = btn(head, "", "");
    button.classList.add("ik-set-connect__btn");
    const label = mk(button, "span", "ik-set-connect__label");
    mk(button, "span", "ik-key ik-set-connect__key", "↵").setAttribute("aria-hidden", "true");
    let steps = null, secret = null, pasted = false;
    if (o.token) {
      const t = o.token;
      steps = mk(card, "ol", "ik-set-steps");
      t.steps.forEach((st) => {
        const li = mk(steps, "li", "ik-set-steps__step");
        const s = typeof st === "string" ? { text: st } : st;
        if (s.href) link(li, { text: s.text, href: s.href });
        else li.textContent = s.text;
      });
      const last = steps.lastElementChild ?? steps;
      secret = secretField(last, { saved: false, label: t.label, placeholder: t.placeholder, submit: null, onSave: (v) => t.connect(v), onInput: (has) => {
        pasted = has;
        draw();
      } });
      secret.input?.addEventListener("keydown", (ev) => {
        if (ev.key === "Enter") {
          ev.preventDefault();
          if (pasted) button.click();
        }
      });
    }
    const body = mk(card, "div", "ik-set-connect__body");
    let foot = null;
    if (o.foot) {
      foot = mk(card, "div", "ik-set-connect__foot");
      if (o.foot.disconnect) {
        const d = o.foot.disconnect;
        const off = btn(foot, "Disconnect", "ghost sm");
        off.classList.add("ik-set-connect__off");
        confirmInPlace(off, { ask: d.ask, confirm: "Disconnect", run: d.run });
      }
      if (o.foot.manage) link(foot, { text: o.foot.manage.label, href: o.foot.manage.href }).classList.add("ik-set-connect__manage");
    }
    let view = { state: o.state, status: o.status, action: o.action ?? null };
    const draw = () => {
      for (const s of CONNECT_STATES) el.classList.remove(statusClass(s));
      el.classList.add(statusClass(view.state));
      el.setAttribute("data-state", view.state);
      statusText.textContent = view.status;
      const off = view.state === "off";
      const tokenWaits = off && !!o.token;
      const action = tokenWaits ? pasted ? { label: "Connect", run: () => secret?.submit() } : null : view.action ?? null;
      label.textContent = action?.label ?? "";
      hide(button, !action);
      button.disabled = view.state === "checking";
      if (steps) hide(steps, !off);
      hide(body, !(view.state === "on" || view.state === "partial"));
      if (foot) hide(foot, off || view.state === "checking");
    };
    button.addEventListener("click", () => {
      if (button.disabled) return;
      if (view.state === "off" && o.token) {
        if (pasted) secret?.submit();
        return;
      }
      void view.action?.run();
    });
    draw();
    return { el, body, button, secret, view: () => ({ ...view }), setState(v) {
      view = { ...v, action: v.action ?? null };
      draw();
    } };
  }
  function keyTable(host, o) {
    const el = mk(host, "div", "ik-set-keys");
    const mac = isMac();
    const row = (into, r) => {
      const line = mk(into, "div", "ik-set-keys__row");
      mk(line, "span", "ik-set-keys__name", r.name);
      mk(line, "span", "ik-key", chordCaps(r.keys, mac));
    };
    const fold = o.fold ?? 8;
    o.rows.slice(0, fold).forEach((r) => row(el, r));
    if (o.rows.length > fold) {
      const more = mk(el, "details", "ik-set-keys__more");
      mk(more, "summary", "ik-set-keys__all", `All keys (${o.rows.length})`);
      o.rows.slice(fold).forEach((r) => row(more, r));
    }
    return el;
  }
  var HINTS_MAX = 3;
  function hintsOf(hints, mac) {
    return hints.map((h) => Array.isArray(h) ? { keys: h[0], label: h[1] } : h).filter((h) => h && h.keys && h.label).slice(0, HINTS_MAX).map((h) => ({ keys: /[A-Za-z]\+./.test(h.keys) ? chordCaps(h.keys, mac) : h.keys, label: h.label }));
  }
  function keyHints(host, o) {
    const el = mk(host, "div", `ik-hints${o.bar ? " ik-hints--bar" : ""}${o.cls ? ` ${o.cls}` : ""}`);
    setHints(el, o.hints);
    return el;
  }
  function setHints(el, hints) {
    el.textContent = "";
    for (const h of hintsOf(hints, isMac())) {
      const hint = mk(el, "span", "ik-hint");
      mk(hint, "kbd", "ik-key ik-key--quiet", h.keys);
      mk(hint, "span", "ik-hint__label", h.label);
    }
  }
  var advancedKey = (pluginId) => `icor-kit:settings-advanced:${pluginId}`;
  function advanced(page, o) {
    const el = mk(page, "details", "ik-set-advanced");
    const sum = mk(el, "summary", "ik-set-advanced__summary");
    const words = mk(sum, "span", "ik-set-advanced__words");
    mk(words, "span", "ik-set-advanced__title", o.title ?? "Advanced");
    mk(words, "span", "ik-set-advanced__sub", o.sub ?? "Folders, keys, programs and logs");
    icon(mk(sum, "span", "ik-set-advanced__chev"), "chevron-right").setAttribute("aria-hidden", "true");
    const body = mk(el, "div", "ik-set-advanced__body");
    const store = (() => {
      try {
        return winOf(page).localStorage ?? null;
      } catch {
        return null;
      }
    })();
    const key = advancedKey(o.pluginId);
    try {
      el.open = o.open ?? store?.getItem(key) === "open";
    } catch {
      el.open = !!o.open;
    }
    el.addEventListener("toggle", () => {
      try {
        store?.setItem(key, el.open ? "open" : "closed");
      } catch (e) {
        kitQuiet(e);
      }
    });
    return { el, body };
  }
  function select(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-field ik-select");
    const sel = mk(wrap, "select");
    for (const [v, l] of o.options) {
      const op = mk(sel, "option", "", l);
      op.value = v;
    }
    sel.value = o.value;
    if (o.label) sel.setAttribute("aria-label", o.label);
    icon(mk(wrap, "span", "ik-select__chev"), "chevron-down").setAttribute("aria-hidden", "true");
    sel.addEventListener("change", () => {
      void o.onChange(sel.value);
    });
    return sel;
  }
  function segFits(labels, column = 240) {
    if (labels.length > 3) return false;
    const width = 6 + labels.reduce((w, l) => w + 24 + l.length * 6.6, 0) + (labels.length - 1) * 2;
    return width <= column;
  }
  var rangeText = (min, max, unit) => `Between ${min} and ${max}${unit ? ` ${unit}` : ""}`;
  function numberIn(text, min = -Infinity, max = Infinity) {
    const t = text.trim().replace(",", ".");
    if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
    const n = Number(t);
    return n >= min && n <= max ? n : null;
  }
  function numberField(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-field ik-set-number");
    const input = mk(wrap, "input");
    input.type = "text";
    input.inputMode = "decimal";
    input.value = String(o.value);
    if (o.label) input.setAttribute("aria-label", o.label);
    if (o.unit) mk(wrap, "span", "ik-field__unit", o.unit);
    const desc = isSetting(host) ? host.descEl : null;
    const said = desc?.textContent ?? "";
    input.addEventListener("input", () => {
      const n = numberIn(input.value, o.min, o.max);
      wrap.classList.toggle("is-bad", n === null);
      input.setAttribute("aria-invalid", String(n === null));
      if (desc) {
        desc.textContent = n === null && o.min !== void 0 && o.max !== void 0 ? rangeText(o.min, o.max, o.unit) : said;
        desc.classList.toggle("is-bad", n === null);
      }
      if (n !== null) void o.onChange(n);
    });
    return input;
  }
  function parseTime(text) {
    const m = /^(\d{1,2})(?:[:.]?(\d{2}))?(am|pm|a\.m\.|p\.m\.)?$/.exec(text.trim().toLowerCase().replace(/\s+/g, ""));
    if (!m?.[1]) return null;
    let h = Number(m[1]);
    const min = Number(m[2] ?? 0);
    const ap = m[3]?.charAt(0);
    if (min > 59) return null;
    if (ap) {
      if (h < 1 || h > 12) return null;
      h = h % 12 + (ap === "p" ? 12 : 0);
    }
    if (h > 23) return null;
    return `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
  }
  function timeRange(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-time");
    let from = o.from, to = o.to;
    const field = (value, which, set) => {
      const f = mk(wrap, "div", "ik-field ik-set-time__field");
      const i = mk(f, "input");
      i.type = "text";
      i.value = value;
      i.setAttribute("aria-label", `${o.label ?? "Time"}, ${which}`);
      i.addEventListener("change", () => {
        const v = parseTime(i.value);
        f.classList.toggle("is-bad", v === null);
        if (v === null) return;
        i.value = v;
        set(v);
        void o.onChange(from, to);
      });
      return i;
    };
    field(from, "from", (v) => {
      from = v;
    });
    mk(wrap, "span", "ik-set-time__dash", "–").setAttribute("aria-hidden", "true");
    field(to, "to", (v) => {
      to = v;
    });
    return wrap;
  }
  function vaultFolders(app) {
    const v = sapp(app).vault;
    const all = v?.getAllFolders?.(false)?.map((f) => f.path) ?? (v?.getAllLoadedFiles?.() ?? []).filter((f) => Array.isArray(f.children)).map((f) => f.path);
    return all.filter((p) => p && p !== "/").sort((a, b) => a.localeCompare(b));
  }
  function pickFolder(app, chosen, placeholder = "Pick a folder") {
    const Modal = OB?.FuzzySuggestModal;
    if (!Modal) return;
    const folders = vaultFolders(app);
    const m = new Modal(app);
    m.getItems = () => folders;
    m.getItemText = (f) => f;
    m.onChooseItem = (f) => {
      void chosen(f);
    };
    m.setPlaceholder(placeholder);
    m.open();
  }
  var lastPart = (p) => p.split("/").filter(Boolean).pop() ?? p;
  function folderPicker(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-folder-wrap");
    const b = mk(wrap, "button", "ik-set-folder");
    b.type = "button";
    icon(mk(b, "span", "ik-set-folder__icon"), "folder").setAttribute("aria-hidden", "true");
    const name = mk(b, "span", "ik-set-folder__name");
    const reset = btn(wrap, "↺ Default", "ghost sm");
    reset.classList.add("ik-set-folder__reset");
    let value = o.value;
    const draw = () => {
      name.textContent = value ? lastPart(value) : o.emptyText ?? "Pick a folder";
      b.classList.toggle("is-empty", !value);
      b.setAttribute("aria-label", value ? `Folder: ${value}. Change` : o.emptyText ?? "Pick a folder");
      if (OB?.setTooltip) OB.setTooltip(b, value || (o.emptyText ?? ""));
      else b.title = value;
      hide(reset, o.defaultValue === void 0 || value === o.defaultValue);
    };
    const set = (p) => {
      value = p;
      draw();
      void o.onChange(p);
    };
    b.addEventListener("click", () => pickFolder(o.app, set));
    reset.addEventListener("click", () => set(o.defaultValue ?? ""));
    draw();
    return wrap;
  }
  function folderChips(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-chips");
    let values = [...o.values];
    const draw = () => {
      wrap.textContent = "";
      for (const p of values) {
        const c = mk(wrap, "span", "ik-chip ik-set-chip");
        mk(c, "span", "", lastPart(p));
        if (OB?.setTooltip) OB.setTooltip(c, p);
        else c.title = p;
        const x = mk(c, "button", "ik-set-chip__x");
        x.type = "button";
        x.setAttribute("aria-label", `Remove ${p}`);
        icon(x, "x");
        x.addEventListener("click", () => {
          values = values.filter((v) => v !== p);
          draw();
          void o.onChange(values);
        });
      }
      btn(wrap, "Add folder", "ghost sm").addEventListener("click", () => pickFolder(o.app, (p) => {
        if (!values.includes(p)) {
          values = [...values, p];
          draw();
          void o.onChange(values);
        }
      }));
    };
    draw();
    return wrap;
  }
  var MOD_KEYS = /* @__PURE__ */ new Set(["Shift", "Control", "Alt", "Meta", "OS", "AltGraph", "CapsLock"]);
  var KEY_NAMES = { " ": "Space", ArrowUp: "Up", ArrowDown: "Down", ArrowLeft: "Left", ArrowRight: "Right", Enter: "Enter", Tab: "Tab", Backspace: "Backspace", Delete: "Delete", Escape: "Escape" };
  function chordOf(e, mac) {
    if (MOD_KEYS.has(e.key)) return null;
    const code = e.code ?? "";
    let key = /^Key([A-Z])$/.exec(code)?.[1] ?? /^Digit(\d)$/.exec(code)?.[1] ?? KEY_NAMES[e.key] ?? (e.key.length === 1 ? e.key.toUpperCase() : e.key);
    if (!key) return null;
    if (key === "Dead") key = code || key;
    const mods = [];
    if (mac ? e.metaKey : e.ctrlKey) mods.push("Mod");
    if (mac && e.ctrlKey) mods.push("Ctrl");
    if (!mac && e.metaKey) mods.push("Meta");
    if (e.altKey) mods.push("Alt");
    if (e.shiftKey) mods.push("Shift");
    return [...mods, key].join("+");
  }
  var MAC_SIGNS = { Ctrl: "⌃", Alt: "⌥", Shift: "⇧", Mod: "⌘", Meta: "⌘", Up: "↑", Down: "↓", Left: "←", Right: "→", Enter: "↵", Backspace: "⌫", Delete: "⌦", Escape: "esc", Tab: "⇥", Space: "Space" };
  var MAC_ORDER = ["Ctrl", "Alt", "Shift", "Mod", "Meta"];
  function chordCaps(chord, mac) {
    const parts = chord.split("+").filter(Boolean);
    const key = parts.pop() ?? "";
    if (mac) {
      const mods = [...parts].sort((a, b) => MAC_ORDER.indexOf(a) - MAC_ORDER.indexOf(b));
      return mods.map((m) => MAC_SIGNS[m] ?? m).join("") + (MAC_SIGNS[key] ?? key);
    }
    const names = { Mod: "Ctrl", Meta: "Win" };
    const order = ["Mod", "Ctrl", "Meta", "Alt", "Shift"];
    return [...parts].sort((a, b) => order.indexOf(a) - order.indexOf(b)).map((m) => names[m] ?? m).concat(key).join("+");
  }
  var isMac = () => OB?.Platform?.isMacOS ?? false;
  function hotkeyField(host, o) {
    const root = mk(mountOf(host), "div", "ik-set-hotkey-wrap");
    const field = mk(root, "div", "ik-field ik-set-hotkey");
    const rec = mk(field, "button", "ik-set-hotkey__keys");
    rec.type = "button";
    const clear = mk(field, "button", "ik-set-hotkey__clear");
    clear.type = "button";
    clear.setAttribute("aria-label", "Clear shortcut");
    icon(clear, "x");
    const msg = mk(root, "div", "ik-set-hotkey__msg");
    msg.setAttribute("role", "status");
    let value = o.value, recording = false;
    const mac = isMac();
    const draw = () => {
      rec.textContent = "";
      field.classList.toggle("is-recording", recording);
      if (recording) rec.textContent = "Press keys…";
      else if (value) mk(rec, "span", "ik-key", chordCaps(value, mac));
      else mk(rec, "span", "ik-set-hotkey__placeholder", o.placeholder ?? "Record shortcut");
      rec.setAttribute("aria-label", `${o.label ?? "Shortcut"}: ${recording ? "press keys" : value ? chordCaps(value, mac) : "none"}`);
      hide(clear, !value || recording);
      msg.textContent = "";
      const who = value && !recording ? o.conflict?.(value) : null;
      field.classList.toggle("is-bad", !!who);
      root.classList.toggle("is-bad", !!who);
      if (who) msg.textContent = `${chordCaps(value, mac)} is taken by ${who}. Pick another.`;
      else if (!value && !recording && o.suggest) {
        const s = o.suggest;
        const use = btn(msg, `Use ${chordCaps(s, mac)}`, "ghost sm");
        use.classList.add("ik-set-hotkey__suggest");
        use.addEventListener("click", () => api.set(s));
      }
    };
    const api = { el: root, value: () => value, set(c) {
      value = c;
      recording = false;
      draw();
      void o.onChange(c);
    } };
    rec.addEventListener("click", () => {
      recording = !recording;
      draw();
    });
    rec.addEventListener("blur", () => {
      if (recording) {
        recording = false;
        draw();
      }
    });
    rec.addEventListener("keydown", (k) => {
      if (!recording) return;
      k.preventDefault();
      k.stopPropagation();
      if (k.key === "Escape") {
        recording = false;
        draw();
        return;
      }
      const c = chordOf(k, mac);
      if (c) api.set(c);
    });
    clear.addEventListener("click", () => api.set(null));
    draw();
    return api;
  }
  var DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function dayPicker(host, o) {
    const wrap = mk(mountOf(host), "div", "ik-set-days");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", "Days");
    const on = new Set(o.value);
    const order = o.mondayFirst === false ? [0, 1, 2, 3, 4, 5, 6] : [1, 2, 3, 4, 5, 6, 0];
    for (const d of order) {
      const b = mk(wrap, "button", "ik-set-day", (DAY_NAMES[d] ?? "?").charAt(0));
      b.type = "button";
      b.setAttribute("aria-label", DAY_NAMES[d] ?? "");
      b.setAttribute("aria-pressed", String(on.has(d)));
      b.addEventListener("click", () => {
        if (on.has(d)) on.delete(d);
        else on.add(d);
        b.setAttribute("aria-pressed", String(on.has(d)));
        void o.onChange(order.filter((x) => on.has(x)));
      });
    }
    return wrap;
  }
  function list(host, o) {
    const el = mk(host, "div", "ik-set-list");
    const max = o.max ?? 8;
    if (!o.items.length && o.empty) {
      empty(el, o.empty);
      return el;
    }
    const rows = mk(el, "div", "ik-set-list__rows");
    const items = o.items.map((it) => {
      const r = mk(rows, "div", "ik-set-list__row");
      if (it.icon) icon(mk(r, "span", "ik-set-list__icon"), it.icon).setAttribute("aria-hidden", "true");
      const main = mk(r, "div", "ik-set-list__main");
      mk(main, "span", "ik-set-list__name", it.name);
      if (it.sub) {
        mk(main, "span", "ik-set-list__sub", it.sub);
        r.classList.add("has-sub");
      }
      if (it.status) mk(r, "span", "ik-set-list__status", it.status);
      if (it.menu?.length) {
        const m = mk(r, "button", "ik-icon-btn ik-set-list__menu");
        m.type = "button";
        m.setAttribute("aria-label", `More for ${it.name}`);
        icon(m, "more-horizontal");
        const acts = it.menu;
        m.addEventListener("click", (ev) => {
          const Menu = OB?.Menu;
          if (Menu) {
            const menu = new Menu();
            for (const a of acts) menu.addItem((i) => {
              i.setTitle(a.label);
              i.onClick(() => {
                void a.run();
              });
            });
            menu.showAtMouseEvent(ev);
          } else if (acts[0]) void acts[0].run();
        });
      }
      return r;
    });
    const foot = mk(el, "div", "ik-set-list__foot");
    if (items.length > max) {
      const shown3 = max - 2;
      items.slice(shown3).forEach((r) => hide(r, true));
      const all = btn(foot, `Show all (${items.length})`, "ghost sm");
      all.classList.add("ik-set-list__all");
      all.addEventListener("click", () => {
        items.forEach((r) => hide(r, false));
        all.remove();
      });
    }
    if (o.add) {
      const a = o.add;
      const b = btn(foot, a.label, "ghost sm");
      b.classList.add("ik-set-list__add");
      b.addEventListener("click", () => {
        void a.run();
      });
    }
    if (!foot.childElementCount) foot.remove();
    return el;
  }
  var SUITE_FILE = ".icor-for-life/suite.json";
  var DEFAULT_ENV_FILE = ".icor-for-life/.env";
  var KEYS_EVENT = "icor-kit:keys";
  function keychainUsable(app) {
    const s = sapp(app).secretStorage;
    return !!s && typeof s.getSecret === "function" && typeof s.setSecret === "function";
  }
  function keyStoreFrom(app, v) {
    if (!v || typeof v !== "object") return null;
    const o = v;
    if (o.where !== "secret-storage" && o.where !== "env-file") return null;
    const file = typeof o.envFile === "string" && o.envFile.trim() && !o.envFile.includes("..") ? o.envFile.trim().replace(/^\/+/, "") : DEFAULT_ENV_FILE;
    return { where: o.where === "secret-storage" && !keychainUsable(app) ? "env-file" : o.where, envFile: file };
  }
  var defaultKeyStore = (app) => ({ where: keychainUsable(app) ? "secret-storage" : "env-file", envFile: DEFAULT_ENV_FILE });
  async function readKeyStore(app, fallback) {
    const a = sapp(app).vault?.adapter;
    try {
      if (a?.exists && a.read && await a.exists(SUITE_FILE)) {
        const s = keyStoreFrom(app, JSON.parse(await a.read(SUITE_FILE))?.keys);
        if (s) return s;
      }
    } catch (e) {
      kitQuiet(e);
    }
    return keyStoreFrom(app, fallback ?? null) ?? defaultKeyStore(app);
  }
  async function writeKeyStore(app, ks) {
    const sound = keyStoreFrom(app, ks) ?? defaultKeyStore(app);
    const a = sapp(app).vault?.adapter;
    if (!a?.write) throw new Error("ICOR kit: this vault cannot be written");
    let all = {};
    try {
      if (a.exists && a.read && await a.exists(SUITE_FILE)) all = JSON.parse(await a.read(SUITE_FILE));
    } catch {
      all = {};
    }
    const dir = SUITE_FILE.split("/").slice(0, -1).join("/");
    try {
      if (a.exists && a.mkdir && !await a.exists(dir)) await a.mkdir(dir);
    } catch (e) {
      kitQuiet(e);
    }
    await a.write(SUITE_FILE, `${JSON.stringify({ ...all, keys: sound }, null, 2)}
`);
    sapp(app).workspace?.trigger?.(KEYS_EVENT, sound);
    return sound;
  }
  function onKeyStoreChange(app, owner, cb) {
    const ref = sapp(app).workspace?.on?.(KEYS_EVENT, (ks) => {
      void cb(ks);
    });
    if (ref) owner.registerEvent(ref);
  }
  var KEYCHAIN_NAME = "Obsidian's keychain";
  var keyStoreText = (ks) => ks.where === "secret-storage" ? KEYCHAIN_NAME : `A file in the vault: ${ks.envFile}`;
  var KEYS_INFO = "Every ICOR plugin keeps its keys in one place. Obsidian's keychain (Settings, Keychain) keeps them outside the vault and outside data.json. A file in the vault goes wherever the vault goes: keep it out of shared folders.";
  function keysRow(container, o) {
    const s = setRow(container, {
      name: "Keys",
      sub: keyStoreText(o.current),
      info: KEYS_INFO
    });
    const opts = [["env-file", "A file in the vault"]];
    if (keychainUsable(o.app)) opts.unshift(["secret-storage", KEYCHAIN_NAME]);
    select(s, {
      options: opts,
      value: o.current.where,
      label: "Where keys are kept",
      onChange: async (v) => {
        const ks = await writeKeyStore(o.app, { ...o.current, where: v });
        s.descEl.textContent = keyStoreText(ks);
        await o.onChange?.(ks);
      }
    });
    return s;
  }
  var SEARCH_TAB_CLASS = "ik-set-tab--search";
  function searchDefinition(row) {
    const d = { name: row.name };
    if (row.sub) d.desc = row.sub;
    if (row.aliases?.length) d.aliases = [...row.aliases];
    if (row.visible !== void 0) d.visible = row.visible;
    if (row.control) d.control = row.control;
    return d;
  }
  function drawSearchablePage(el, draw) {
    const pageIn = () => Array.from(el.children).find((c) => c.classList.contains("ik-set")) ?? null;
    const once = () => {
      pageIn()?.remove();
      el.classList.add("ik-set-tab", SEARCH_TAB_CLASS);
      void draw(el);
    };
    once();
    const win = winOf(el);
    win?.requestAnimationFrame?.(() => {
      if (!pageIn()) once();
    });
  }
  function searchableSettings(tab, o) {
    const page = { id: "ik-set-page", name: o.name, searchable: false, render: () => drawSearchablePage(tab.containerEl, o.draw) };
    const used = /* @__PURE__ */ new Set([settingKey(page, 0)]);
    const rows = searchRowsOnce(o.rows).map((row) => {
      const d = searchDefinition(row);
      const base = row.id ?? (row.group ? `${row.group} · ${row.name}` : row.name);
      let id = base;
      for (let n = 2; used.has(`id:${id}`); n++) id = `${base} #${n}`;
      used.add(`id:${id}`);
      return { id, ...d };
    });
    return [page, ...rows];
  }
  function searchRowsOnce(rows) {
    const byKey = /* @__PURE__ */ new Map();
    for (const r of rows) if (r.control) byKey.set(r.control.key, [...byKey.get(r.control.key) ?? [], r]);
    const out = [];
    for (const r of rows) {
      if (!r.control) {
        out.push(r);
        continue;
      }
      const same = byKey.get(r.control.key) ?? [r];
      const keep = same.find((x) => x.primary) ?? same[0];
      if (r !== keep) continue;
      if (same.length === 1) {
        out.push(r);
        continue;
      }
      const words = [];
      for (const x of same) for (const w of [x.name, ...x.aliases ?? []]) if (w !== keep.name && !words.includes(w)) words.push(w);
      const shown3 = (x) => x.visible === void 0 ? true : typeof x.visible === "function" ? x.visible() : x.visible;
      const merged = { ...keep, aliases: words };
      if (same.every((x) => x.visible !== void 0)) merged.visible = () => same.some(shown3);
      else delete merged.visible;
      out.push(merged);
    }
    return out;
  }
  function settingKey(d, index) {
    if (d.type === "page") return `page:${d.name ?? index}`;
    if (d.id) return `id:${d.id}`;
    if (d.control) return `ctrl:${d.control.key}`;
    if (d.name) return `name:${d.name}`;
    return `item#${index}`;
  }
  function duplicateSettingKeys(defs) {
    const dup = [];
    const seen = /* @__PURE__ */ new Set();
    defs.forEach((d, i) => {
      const label = typeof d.id === "string" ? d.id : typeof d.heading === "string" ? d.heading : `#${i}`;
      const k = d.type === "group" || d.type === "list" ? `${d.type}:${label}` : settingKey(d, i);
      if (seen.has(k)) {
        if (!dup.includes(k)) dup.push(k);
      } else seen.add(k);
      if (Array.isArray(d.items)) {
        for (const k2 of duplicateSettingKeys(d.items)) if (!dup.includes(k2)) dup.push(k2);
      }
    });
    return dup;
  }
  var SETTINGS_JARGON = [
    ["env", /\benv\b/i],
    ["data.json", /data\.json/i],
    ["keychain id", /keychain id/i],
    ["CLI", /\bCLI\b/],
    ["PATH", /\bPATH\b/],
    ["runtime", /\bruntime\b/i],
    ["schema", /\bschema\b/i],
    ["_System", /_System/],
    ["IMAP", /\bIMAP\b/i],
    ["TLS", /\bTLS\b/],
    ["iCal", /\biCal\b/i],
    ["ICS", /\bICS\b/],
    ["webcal", /\bwebcal\b/i],
    ["client ID", /client ID/i],
    ["moment tokens", /moment tokens?/i],
    ["SVG", /\bSVG\b/],
    ["JSON", /\bJSON\b/],
    ["Electron", /\bElectron\b/],
    ["WebGL", /\bWebGL\b/i],
    ["DOM", /\bDOM\b/],
    ["pty", /\bpty\b/i],
    ["chords", /\bchords?\b/i],
    ["subtree", /\bsubtrees?\b/i],
    ["outdent", /\boutdent/i]
  ];
  function jargonIn(text) {
    return SETTINGS_JARGON.filter(([, re]) => re.test(text)).map(([w]) => w);
  }

  // kit/controls.ts
  function segStep(i, disabled, key) {
    const n = disabled.length;
    if (!n) return -1;
    const ok = (j) => j >= 0 && j < n && !disabled[j];
    if (key === "Home") {
      for (let j = 0; j < n; j++) if (ok(j)) return j;
      return -1;
    }
    if (key === "End") {
      for (let j = n - 1; j >= 0; j--) if (ok(j)) return j;
      return -1;
    }
    const d = key === "ArrowRight" || key === "ArrowDown" ? 1 : key === "ArrowLeft" || key === "ArrowUp" ? -1 : 0;
    if (!d) return -1;
    for (let k = 1; k <= n; k++) {
      const j = (((i < 0 ? d > 0 ? -1 : 0 : i) + d * k) % n + n) % n;
      if (ok(j)) return j;
    }
    return -1;
  }
  function segKeyTip(label, key, tip2) {
    const k = (key ?? "").trim();
    return k ? `${tip2 || label} · ${k.replace(/^Mod\+/i, isMac2() ? "⌘" : "Ctrl+")}` : tip2 || label;
  }
  var isMac2 = () => {
    try {
      return /Mac|iPhone|iPad/.test(mainWin()?.navigator?.platform ?? "");
    } catch {
      return false;
    }
  };
  var segUid = 0;
  var refocus = { id: "", until: 0 };
  function segmentedControl(parent, spec) {
    const doc = docOf(parent);
    const role = spec.role ?? "tablist";
    const itemRole = role === "tablist" ? "tab" : "radio";
    const on = role === "tablist" ? "aria-selected" : "aria-checked";
    const el = newEl(doc, "div");
    el.className = ["ik-seg", spec.icons ? "ik-seg--icons" : "", spec.size === "sm" ? "ik-seg--sm" : "", spec.fill ? "ik-seg--fill" : "", spec.scroll ? "ik-seg--scroll" : "", spec.cls ?? ""].filter(Boolean).join(" ");
    el.setAttribute("role", role);
    const nameEl = newEl(doc, "span");
    nameEl.id = `ik-seg-${++segUid}`;
    nameEl.hidden = true;
    nameEl.textContent = spec.label;
    el.appendChild(nameEl);
    el.setAttribute("aria-labelledby", nameEl.id);
    if (spec.id) el.dataset.segId = spec.id;
    parent.appendChild(el);
    let value = spec.value;
    const buttons = [];
    for (const o of spec.options) {
      const b = newEl(doc, "button");
      b.type = "button";
      const iconOnly = !!(spec.icons || o.iconOnly) && !!o.icon;
      b.className = ["ik-seg__opt", iconOnly ? "ik-seg__opt--icon" : "", o.cls ?? ""].filter(Boolean).join(" ");
      b.setAttribute("role", itemRole);
      b.dataset.value = o.value;
      if (o.icon) {
        const i = newEl(doc, "span");
        i.className = "ik-seg__icon";
        i.setAttribute("aria-hidden", "true");
        b.appendChild(i);
        drawIcon(i, o.icon);
      }
      const l = newEl(doc, "span");
      l.className = "ik-seg__label";
      l.textContent = o.label;
      b.appendChild(l);
      if (o.count !== void 0 && o.count !== "") {
        const c = newEl(doc, "span");
        c.className = "ik-seg__count";
        c.textContent = String(o.count);
        b.appendChild(c);
      }
      if (o.key) b.setAttribute("aria-keyshortcuts", o.key);
      if (iconOnly) {
        b.setAttribute("aria-label", o.tip || o.label);
        if (o.key) b.title = segKeyTip(o.label, o.key, o.tip);
      } else if (o.key || o.tip) b.title = segKeyTip(o.label, o.key, o.tip);
      if (o.disabled) b.setAttribute("aria-disabled", "true");
      if (role === "tablist" && spec.controls) b.setAttribute("aria-controls", `${spec.controls}-${o.value}`);
      b.addEventListener("click", (ev) => choose(o.value, ev));
      el.appendChild(b);
      buttons.push(b);
    }
    const paint = () => {
      const at = buttons.findIndex((b) => b.dataset.value === value);
      const stop = at >= 0 ? at : buttons.findIndex((b) => b.getAttribute("aria-disabled") !== "true");
      buttons.forEach((b, i) => {
        const sel = b.dataset.value === value;
        b.setAttribute(on, String(sel));
        b.classList.toggle("is-sel", sel);
        b.tabIndex = i === stop ? 0 : -1;
      });
    };
    const choose = (v, ev) => {
      const b = buttons.find((x) => x.dataset.value === v);
      if (!b || b.getAttribute("aria-disabled") === "true") return;
      const changed = v !== value;
      value = v;
      paint();
      if (spec.id && ev.type === "keydown") {
        refocus.id = spec.id;
        refocus.until = Date.now() + 1500;
      }
      if (changed) void spec.onChange(v, ev);
    };
    el.addEventListener("keydown", (ev) => {
      if (ev.defaultPrevented || ev.altKey || ev.metaKey || ev.ctrlKey) return;
      if (role === "tablist" && (ev.key === "ArrowUp" || ev.key === "ArrowDown")) return;
      const i = buttons.indexOf(doc.activeElement);
      if (i < 0) return;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        ev.stopPropagation();
        choose(buttons[i]?.dataset.value ?? "", ev);
        return;
      }
      const n = segStep(i, buttons.map((b) => b.getAttribute("aria-disabled") === "true"), ev.key);
      if (n < 0) return;
      ev.preventDefault();
      ev.stopPropagation();
      buttons.forEach((b, j) => {
        b.tabIndex = j === n ? 0 : -1;
      });
      const to = buttons[n];
      if (!to) return;
      to.focus();
      if (!spec.manual) choose(to.dataset.value ?? "", ev);
    });
    el.tabIndex = -1;
    el.addEventListener("focus", () => {
      buttons.find((b) => b.tabIndex === 0)?.focus();
    });
    paint();
    if (spec.id && refocus.id === spec.id && Date.now() < refocus.until) {
      refocus.id = "";
      const put = () => {
        const b = buttons.find((x) => x.tabIndex === 0);
        if (b && b.isConnected) b.focus();
      };
      try {
        winOf(parent).requestAnimationFrame(put);
      } catch {
        put();
      }
    }
    return {
      el,
      value: () => value,
      set(v) {
        value = v;
        paint();
      },
      focus() {
        buttons.find((b) => b.tabIndex === 0)?.focus();
      }
    };
  }
  function workStateOf(state) {
    const s = String(state ?? "");
    if (s === "waiting") return "paused";
    return ["captured", "open", "started", "paused", "done", "logged", "dropped"].includes(s) ? s : "open";
  }
  function statusGlyph(el, state, o = {}) {
    return kitStatus(el, workStateOf(state), o.title);
  }
  var isSettingHost = (h) => !!h.controlEl && !!h.settingEl;
  function segmented(host, o) {
    if (isSettingHost(host) && !segFits(o.options.map(([, l]) => l))) host.settingEl.classList.add("ik-set-row--stack");
    return segmentedControl(isSettingHost(host) ? host.controlEl : host, {
      label: o.label ?? "Choose one",
      role: "radiogroup",
      cls: "ik-set-seg",
      value: o.value,
      options: o.options.map(([value, label]) => ({ value, label })),
      onChange: (v) => o.onChange(v)
    }).el;
  }

  // kit/context.ts
  var CONTEXT_VIEW_TYPE = "icor-context";
  var CONTEXT_API = 1;
  var CONTEXT_CLAIM_ORDER = ["icor-for-life-objects", "icor-for-life-planner", "icor-for-life-focus", "icor-for-life-journal", "icor-for-life-chat"];
  var CONTEXT_ICON = "scan-text";
  var AUTO_OPEN_KEY = "icor-context:auto-open";
  var rankOf = (owner) => {
    const i = CONTEXT_CLAIM_ORDER.indexOf(owner);
    return i < 0 ? CONTEXT_CLAIM_ORDER.length : i;
  };
  function claimWinner(owner, candidates) {
    if (owner) return null;
    let best = null;
    for (const c of candidates) if (best === null || rankOf(c) < rankOf(best)) best = c;
    return best;
  }
  function contextApiOk(spec, api = CONTEXT_API) {
    if (!spec || typeof spec !== "object") return false;
    const s = spec;
    const views = s.views;
    return typeof s.id === "string" && !!s.id && typeof s.owner === "string" && typeof s.label === "string" && typeof s.render === "function" && (views === "*" || Array.isArray(views) && views.every((v) => typeof v === "string")) && (s.api === void 0 || typeof s.api === "number" && s.api <= api);
  }
  function partsFor(parts, viewType, ctx, api = CONTEXT_API) {
    const out = [];
    for (const p of parts) {
      if ((p.api ?? 1) > api) continue;
      if (p.views !== "*" && !p.views.includes(viewType)) continue;
      let ok = true;
      if (p.applies && ctx) {
        try {
          ok = !!p.applies(ctx);
        } catch {
          ok = false;
        }
      }
      if (ok) out.push(p);
    }
    return out.sort((a, b) => a.order - b.order || a.id.localeCompare(b.id));
  }
  function frontPart(ids, remembered, forced) {
    if (forced && ids.includes(forced)) return forced;
    if (remembered && ids.includes(remembered)) return remembered;
    return ids[0] ?? null;
  }
  function barFor(n) {
    return n >= 2 ? "segments" : n === 1 ? "label" : "none";
  }
  var PRESS_HOLD_MS = 1500;
  function openDecision(o) {
    const selecting = o.trigger === "click" || o.trigger === "key";
    if (!selecting) return { expand: false, reveal: false, announce: false };
    if (o.mobile) {
      const go = !!o.noPage;
      return { expand: go && o.collapsed, reveal: go, announce: go };
    }
    if (!o.autoOpen) return { expand: false, reveal: false, announce: false };
    return { expand: o.collapsed, reveal: !o.inFront || o.collapsed, announce: true };
  }
  var EMPTY_WORDS = {
    canvas: "a canvas",
    graph: "the graph",
    localgraph: "the graph",
    pdf: "a PDF",
    image: "a picture",
    audio: "a recording",
    video: "a video",
    empty: "an empty tab",
    "release-notes": "the release notes",
    search: "the search",
    webviewer: "a web page",
    "file-explorer": "the files",
    bookmarks: "the bookmarks",
    "all-properties": "the properties",
    tag: "the tags",
    markdown: "this note",
    bases: "a base",
    "icor-for-life-planner-board": "the Planner",
    "icor-for-life-planner-task": "a Planner task",
    "icor-for-life-planner-projects": "Projects",
    "icor-for-life-planner-week": "the week",
    "icor-for-life-planner-tray": "the Agenda",
    "icor-focus-view": "Focus",
    "icor-focus-inbox": "the Focus inbox",
    "icor-for-life-journal": "the Journal",
    "icor-for-life-journal-past": "the Journal",
    "icor-for-life-ink": "Handwriting",
    "icor-pdf-highlights": "the highlights",
    "icor-canvases": "the canvases",
    "icor-sqlite-viewer-browser": "a database",
    "icor-sqlite-viewer-dashboards": "the dashboards",
    "icor-sqlite-viewer-json": "a JSON file",
    "icor-chat-view": "a chat",
    "icor-chat-group-view": "a group chat",
    "icor-chat-bots-view": "the bots",
    "icor-chat-bot-details-view": "a bot",
    "icor-chat-subagent-view": "a helper's work",
    "icor-for-life-terminal": "the terminal",
    "icor-folder-place": "a folder",
    "icor-html-view": "a page",
    "myicor-dashboard": "myICOR",
    "micor-room-dash": "a room"
  };
  function emptyWords(viewType, kind) {
    if (kind && kind.trim()) return kind.trim();
    return viewType && EMPTY_WORDS[viewType] || "this tab";
  }
  function viewKindOf(view) {
    const k = view && typeof view === "object" ? view.icorContextKind : void 0;
    try {
      const v = typeof k === "function" ? k.call(view) : k;
      return typeof v === "string" ? v.trim() : "";
    } catch (e) {
      kitQuiet(e);
      return "";
    }
  }
  function subjectName(viewType, displayText) {
    if (!viewType || viewType === "empty") return "";
    return String(displayText ?? "").replace(/\s+/g, " ").trim();
  }
  function segmentStep(i, n, key) {
    if (n <= 0) return -1;
    if (key === "[") return Math.max(0, i - 1);
    if (key === "]") return Math.min(n - 1, i + 1);
    return i;
  }
  function stepIndex(i, n, key) {
    if (n <= 0) return -1;
    if (key === "Home") return 0;
    if (key === "End") return n - 1;
    if (key === "ArrowDown") return Math.min(n - 1, i + 1);
    if (key === "ArrowUp") return Math.max(0, i - 1);
    return i;
  }
  function hintsFor(dataHints, head, mac, max = 3) {
    if (dataHints) return dataHints.split(";").map((h) => h.split(":")).filter((p) => p.length === 2).map(([k = "", v = ""]) => [k, v]).slice(0, max);
    void mac;
    if (head) return [["↑↓", "move"], ["←→", "fold"], ["esc", "back"]];
    return [["↑↓", "move"], [".", "menu"], ["esc", "back"]];
  }
  var autoOpenFrom = (v) => !(v === false || v === "false");
  var mainWin = () => typeof window === "undefined" ? null : window;
  var STAND_IN = {};
  var kitHome = () => mainWin() ?? STAND_IN;
  var home = () => kitHome();
  var fire = (name, detail = {}) => {
    try {
      home().dispatchEvent(new CustomEvent(name, { detail }));
    } catch (e) {
      kitQuiet(e);
    }
  };
  function contextRegistry(version) {
    const w = home();
    if (w.icorContext && typeof w.icorContext.part === "function") return w.icorContext;
    const reg = {
      api: CONTEXT_API,
      kit: version,
      owner: null,
      parts: /* @__PURE__ */ new Map(),
      candidates: /* @__PURE__ */ new Map(),
      day: /* @__PURE__ */ new Map(),
      part(spec) {
        if (!contextApiOk(spec, reg.api)) {
          console.warn(`ICOR kit: a Context part (${String(spec?.id)}) does not have the contract's shape or needs a newer contract; not drawn`);
          return { refresh() {
          }, show() {
          }, dispose() {
          } };
        }
        reg.parts.set(spec.id, spec);
        fire("icor-context:refresh", { parts: true });
        return {
          refresh: () => fire("icor-context:refresh", { part: spec.id }),
          show: (o = {}) => fire("icor-context:show", { part: spec.id, open: o.open !== false, title: o.title ?? "", noPage: !!o.noPage }),
          dispose: () => {
            if (reg.parts.get(spec.id) === spec) {
              reg.parts.delete(spec.id);
              fire("icor-context:refresh", { parts: true });
            }
          }
        };
      }
    };
    w.icorContext = reg;
    const q = w.icorContextQueue;
    if (Array.isArray(q)) {
      for (const s of q.splice(0)) reg.part(s);
    }
    return reg;
  }
  function contextPartWith(plugin, version, spec) {
    const full = { ...spec, owner: spec.owner ?? plugin.manifest.id };
    const h = contextRegistry(version).part(full);
    plugin.register(() => h.dispose());
    return h;
  }
  function contextAutoOpen(app) {
    return autoOpenFrom(app.loadLocalStorage?.(AUTO_OPEN_KEY));
  }
  function setContextAutoOpen(app, on) {
    app.saveLocalStorage?.(AUTO_OPEN_KEY, on ? "true" : "false");
    fire("icor-context:setting", { autoOpen: on });
  }
  function mk2(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var shown2 = (el) => el.getClientRects().length > 0;
  var isMacNow = () => kitObsidian()?.Platform?.isMacOS ?? /Mac/.test(mainWin()?.navigator?.platform ?? "");
  var isMobileNow = () => !!kitObsidian()?.Platform?.isMobile || mainWin()?.icorContextForceMobile === true;
  var FRONT_KEY = "icor-context:front";
  var MIGRATED_KEY = "icor-context:migrated";
  var TRAY = "icor-for-life-planner-tray";
  var OLD_CONNECTIONS = "icor-for-life-connections";
  function sameFollow(a, b) {
    return !!a && a.leaf === b.leaf && a.path === b.path && a.kind === b.kind;
  }
  var FollowGate = class {
    last = null;
    drew(now) {
      this.last = now;
    }
    shouldDraw(now) {
      return !sameFollow(this.last, now);
    }
  };
  var PressHold = class {
    held = /* @__PURE__ */ new Map();
    press(v) {
      if (this.held.has(v)) return false;
      this.held.set(v, { all: false, parts: /* @__PURE__ */ new Set(), sections: /* @__PURE__ */ new Map() });
      return true;
    }
    holding(v) {
      return this.held.has(v);
    }
    owe(v, only, section) {
      const h = this.held.get(v);
      if (!h) return false;
      if (only && section) {
        let s = h.sections.get(only);
        if (!s) h.sections.set(only, s = /* @__PURE__ */ new Set());
        s.add(section);
      } else if (only) h.parts.add(only);
      else h.all = true;
      return true;
    }
    letGo(v) {
      const h = this.held.get(v);
      if (!h) return null;
      this.held.delete(v);
      const sections = h.all ? [] : [...h.sections].filter(([part]) => !h.parts.has(part)).map(([part, ids]) => [part, [...ids]]);
      return { all: h.all, parts: h.all ? [] : [...h.parts], ...sections.length ? { sections } : {} };
    }
  };
  var CONTEXT_DAY_PART = "day";
  var RefreshQueue = class {
    all = false;
    parts = /* @__PURE__ */ new Set();
    sections = /* @__PURE__ */ new Map();
    get empty() {
      return !this.all && !this.parts.size && !this.sections.size;
    }
    add(req = {}) {
      const first = this.empty;
      if (!req.part) this.all = true;
      else if (!req.section) this.parts.add(req.part);
      else {
        let s = this.sections.get(req.part);
        if (!s) this.sections.set(req.part, s = /* @__PURE__ */ new Set());
        s.add(req.section);
      }
      return first;
    }
    take() {
      const out = {
        all: this.all,
        parts: this.all ? [] : [...this.parts],
        sections: this.all ? [] : [...this.sections].filter(([part]) => !this.parts.has(part)).map(([part, ids]) => [part, [...ids]])
      };
      this.all = false;
      this.parts = /* @__PURE__ */ new Set();
      this.sections = /* @__PURE__ */ new Map();
      return out;
    }
  };
  var CLICKABLE = '[data-row-id], button, [role="button"], [role="treeitem"], [role="tab"], [role="checkbox"], a, summary';
  function clickKeyOf(el) {
    const t = el && typeof el.closest === "function" ? el.closest(CLICKABLE) : null;
    if (!t) return null;
    const rowEl = t.closest("[data-row-id]");
    const cls = [String(t.tagName || "").toLowerCase(), ...(typeof t.className === "string" ? t.className : "").split(/\s+/).filter((c) => c && !/^(is-|mod-|has-)/.test(c)).sort()].join(".");
    return { row: rowEl ? rowEl.getAttribute("data-row-id") : null, cls, text: String(t.textContent || "").replace(/\s+/g, " ").trim() };
  }
  function matchClickKey(cands, key) {
    const exact = cands.find((c) => c.key.row === key.row && c.key.cls === key.cls && c.key.text === key.text);
    if (exact) return exact.el;
    if (key.row !== null) {
      const sameRow = cands.filter((c) => c.key.row === key.row && c.key.cls === key.cls);
      return sameRow.length === 1 ? sameRow[0]?.el ?? null : null;
    }
    const loose2 = cands.filter((c) => c.key.row === null && c.key.cls === key.cls);
    const worded = loose2.filter((c) => c.key.text === key.text);
    if (worded.length) return worded[0]?.el ?? null;
    return loose2.length === 1 ? loose2[0]?.el ?? null : null;
  }
  var CLICK_CARRY_MS = 3e3;
  function contextHostWith(plugin, vault) {
    const app = plugin.app;
    const owner = plugin.manifest.id;
    const reg = contextRegistry(vault.version);
    const w = home();
    const tryClaim = () => {
      if (claimWinner(reg.owner, reg.candidates.keys()) !== owner) return;
      claim();
    };
    reg.candidates.set(owner, tryClaim);
    const onRelease = () => w.setTimeout(tryClaim, 0);
    w.addEventListener("icor-context:release", onRelease);
    let host = null;
    const claim = () => {
      const ItemView = kitObsidian()?.ItemView;
      if (!ItemView || typeof plugin.registerView !== "function") return;
      try {
        host = startHost(plugin, vault, reg, ItemView);
      } catch (e) {
        console.error("ICOR kit: Context could not start", e);
        host = null;
      }
    };
    if (owner === CONTEXT_CLAIM_ORDER[0]) tryClaim();
    else app.workspace.onLayoutReady(() => w.setTimeout(tryClaim, 0));
    plugin.register(() => {
      w.removeEventListener("icor-context:release", onRelease);
      if (reg.candidates.get(owner) === tryClaim) reg.candidates.delete(owner);
      if (host) {
        host.release();
        host = null;
      }
    });
  }
  function startHost(plugin, vault, reg, ItemView) {
    const app = plugin.app;
    const ws = app.workspace;
    const owner = plugin.manifest.id;
    const w = home();
    const ac = new AbortController();
    const views = /* @__PURE__ */ new Set();
    let target = null;
    let kept = false;
    let forced = null;
    let back = null;
    let scope = null;
    let released = false;
    const fronts = () => {
      const v = app.loadLocalStorage?.(FRONT_KEY);
      return v && typeof v === "object" ? v : {};
    };
    const remember = (viewType, part) => {
      const f = fronts();
      f[viewType] = part;
      app.saveLocalStorage?.(FRONT_KEY, f);
    };
    const isMain = (leaf) => {
      if (!leaf?.view) return false;
      const root = leaf.getRoot?.();
      return !!root && root !== ws.leftSplit && root !== ws.rightSplit;
    };
    const alive = (leaf) => !!leaf && !!leaf.view && !!leaf.getRoot?.() && (leaf.view.containerEl?.isConnected ?? true);
    const mainLeaf = () => {
      if (target && alive(target)) return target;
      const a = ws.activeLeaf;
      if (isMain(a)) return a;
      return ws.getMostRecentLeaf?.(ws.rootSplit) ?? null;
    };
    const ctxOf = (view) => {
      const leaf = mainLeaf();
      const v = leaf?.view ?? null;
      const file = v?.file ?? null;
      const fake = w.icorDailyNow;
      const now = typeof fake === "function" ? fake() : /* @__PURE__ */ new Date();
      const day = file && file.extension !== "canvas" ? vault.dateOf(file.path) : null;
      return {
        leaf,
        view: v,
        viewType: v?.getViewType?.() ?? "",
        file: file ? { path: file.path, basename: file.basename, extension: file.extension } : null,
        isDaily: !!day,
        date: day ?? vault.todayKey(now),
        mode: isMobileNow() ? "drawer" : "sidebar",
        width: view.contentEl.clientWidth || 340,
        now,
        kept
      };
    };
    const build = (view) => {
      const c = view.contentEl;
      c.textContent = "";
      c.classList.add("icor-context-host");
      const root = mk2(c, "section", "icor-context");
      root.setAttribute("aria-label", "Context");
      root.dataset.kitVersion = vault.version;
      root.dataset.host = owner;
      root.setAttribute("data-ink-plugin", "");
      const bar = mk2(root, "div", "icor-context__bar");
      mk2(bar, "div", "icor-context__segs");
      const pin = mk2(bar, "button", "clickable-icon icor-context__pin");
      pin.type = "button";
      pin.setAttribute("aria-pressed", "false");
      pin.setAttribute("aria-label", "Keep this context");
      kitObsidian()?.setTooltip?.(pin, "Keep this context (P)");
      drawIcon(pin, "pin");
      pin.addEventListener("click", () => setKept(!kept));
      mk2(root, "div", "icor-context__body");
      const foot = mk2(root, "div", "ik-hints ik-hints--bar icor-context__foot");
      foot.hidden = true;
      const live = mk2(root, "div", "icor-context__live");
      live.setAttribute("aria-live", "polite");
      live.setAttribute("role", "status");
      wire(view, root);
      view.root = root;
      return root;
    };
    const visible = (view) => shown2(view.containerEl) || isMobileNow();
    const followed = new FollowGate();
    const followingNow = () => ({ leaf: target, path: target?.view?.file?.path ?? "", kind: target?.view?.getViewType?.() ?? "" });
    const asked = new RefreshQueue();
    let frames = [];
    const dropFrames = () => {
      for (const f of frames) f.W.cancelAnimationFrame?.(f.id);
      frames = [];
    };
    const drawAll = (only) => {
      if (!only) {
        followed.drew(followingNow());
        asked.take();
        dropFrames();
      }
      for (const v of views) draw(v, only);
    };
    const flush = () => {
      dropFrames();
      const q = asked.take();
      if (released) return;
      if (q.all) {
        drawAll();
        return;
      }
      for (const part of q.parts) drawAll(part);
      for (const [part, ids] of q.sections) for (const id of ids) for (const v of views) drawSection(v, part, id);
    };
    const ask = (req = {}) => {
      asked.add(req);
      const wins = /* @__PURE__ */ new Set();
      for (const v of views) if (v.root?.isConnected) wins.add(winOf(v.root));
      if (frames.length && frames.every((f) => !f.W.closed && wins.has(f.W))) return;
      dropFrames();
      if (!wins.size || ![...wins].every((W) => typeof W.requestAnimationFrame === "function")) {
        flush();
        return;
      }
      for (const W of wins) frames.push({ W, id: W.requestAnimationFrame(() => flush()) });
    };
    const hold = new PressHold();
    const holdTimers = /* @__PURE__ */ new Map();
    let presses = 0;
    const press = (view, W) => {
      const n = ++presses;
      const had = holdTimers.get(view);
      if (had) had.W.clearTimeout(had.id);
      hold.press(view);
      holdTimers.set(view, { W, id: W.setTimeout(() => letGo(view), PRESS_HOLD_MS), press: n });
    };
    const letGo = (view, ofPress, drawOwed = true) => {
      const t = holdTimers.get(view);
      if (t && ofPress !== void 0 && t.press !== ofPress) return;
      if (t) t.W.clearTimeout(t.id);
      holdTimers.delete(view);
      const owed = hold.letGo(view);
      if (carry?.view === view && !carry.armed) carry = null;
      if (!owed || !drawOwed || !views.has(view)) return;
      if (owed.all) draw(view);
      else {
        for (const part of owed.parts) draw(view, part);
        for (const [part, ids] of owed.sections ?? []) for (const id of ids) drawSection(view, part, id);
      }
    };
    const wiredDocs = /* @__PURE__ */ new WeakSet();
    const listenFor = (doc) => {
      if (wiredDocs.has(doc)) return;
      wiredDocs.add(doc);
      const opt = { signal: ac.signal, capture: true };
      doc.addEventListener("pointerup", () => {
        for (const [view, t] of holdTimers) t.W.setTimeout(() => letGo(view, t.press), 0);
      }, opt);
      doc.addEventListener("pointercancel", () => {
        for (const view of [...holdTimers.keys()]) letGo(view);
      }, opt);
    };
    const owe = (view, only, section) => hold.owe(view, only, section);
    const inflight = /* @__PURE__ */ new Set();
    let carry = null;
    const clickWith = (el, mods) => {
      const W = el.ownerDocument.defaultView;
      if (!W || !mods) {
        el.click();
        return;
      }
      el.dispatchEvent(new W.MouseEvent("click", { bubbles: true, cancelable: true, view: W, button: 0, detail: 1, ...mods }));
    };
    const carryTo = (view, root, tree) => {
      const c = carry;
      if (!c || c.view !== view) return;
      carry = null;
      if (!c.armed || Date.now() > c.until) return;
      const cands = [...tree.querySelectorAll(CLICKABLE)].map((el) => ({ el, key: clickKeyOf(el) }));
      const to = matchClickKey(cands, c.key);
      if (to && root.contains(to)) clickWith(to, c.mods);
    };
    const draw = (view, only) => {
      if (released) return;
      if (owe(view, only)) return;
      const root = view.root?.isConnected ? view.root : build(view);
      if (!visible(view)) {
        view.dirty = true;
        return;
      }
      view.dirty = false;
      const ctx = ctxOf(view);
      root.dataset.mode = ctx.mode;
      root.classList.toggle("is-kept", kept);
      const list2 = partsFor(reg.parts.values(), ctx.viewType, ctx, reg.api);
      const ids = list2.map((p) => p.id);
      if (forced && forced.viewType !== ctx.viewType) forced = null;
      const f = forced ? forced.part : null;
      const frontId = frontPart(ids, fronts()[ctx.viewType], f);
      const front = list2.find((p) => p.id === frontId) ?? null;
      if (only && only !== frontId && root.dataset.front === frontId && root.dataset.view === ctx.viewType) return;
      wholeDraws.set(view, (wholeDraws.get(view) ?? 0) + 1);
      sectionsAfter.delete(view);
      drawBar(root, list2, front, ctx);
      const body = root.querySelector(".icor-context__body");
      const doc = docOf(root);
      const focused = root.contains(doc.activeElement) ? doc.activeElement : null;
      const focusId = focused?.closest("[data-row-id]")?.dataset.rowId;
      const focusInBody = !!focused && body.contains(focused);
      root.dataset.front = frontId ?? "";
      root.dataset.view = ctx.viewType;
      if (!front) {
        inflight.delete(view);
        drawEmpty(body, ctx);
        return;
      }
      let sec = body.querySelector(":scope > section[data-icor-context-part]");
      const samePart = sec?.dataset.icorContextPart === front.id;
      if (!sec || !samePart) {
        body.textContent = "";
        sec = mk2(body, "section", "icor-context__part");
        sec.dataset.icorContextPart = front.id;
        sec.dataset.owner = front.owner;
        sec.setAttribute("role", "tabpanel");
        sec.id = `icor-context-panel-${front.id}`;
        sec.setAttribute("aria-label", front.label);
      }
      const tree = newEl(doc, "div");
      tree.className = "icor-context__tree";
      tree.setAttribute("role", "tree");
      tree.setAttribute("aria-label", front.label);
      const paint = () => {
        if (!sec?.isConnected) return;
        if (owe(view)) return;
        const old = sec.querySelector(":scope > .icor-context__tree");
        if (old) old.replaceWith(tree);
        else sec.appendChild(tree);
        inflight.delete(view);
        roving(root);
        if (focusInBody) {
          const rows = items(root);
          const at = focusId && rows.find((r) => r.dataset.rowId === focusId) || rows[0];
          if (at) focusItem(root, at);
          else root.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__pin')?.focus();
        }
        hintsUpdate(root);
        carryTo(view, root, tree);
        const again = sectionsAfter.get(view);
        if (again?.size) {
          sectionsAfter.delete(view);
          for (const id of again) drawSection(view, front.id, id);
        }
      };
      let done;
      try {
        done = front.render(tree, ctx);
      } catch (e) {
        console.error(`ICOR kit: the Context part ${front.id} failed to draw`, e);
        done = void 0;
      }
      if (done && typeof done.then === "function") {
        const token = `${front.id}:${Date.now()}:${Math.random()}`;
        sec.dataset.token = token;
        inflight.add(view);
        if (!samePart || !sec.querySelector(":scope > .icor-context__tree") && !sec.querySelector(":scope > .icor-context__skel")) skeleton(sec);
        const timer = winOf(root).setTimeout(() => {
          if (sec?.isConnected && sec.dataset.token === token) {
            inflight.delete(view);
            if (sec.querySelector(".icor-context__skel")) failed(sec, view);
          }
        }, 1e4);
        void done.then(
          () => {
            winOf(root).clearTimeout(timer);
            if (sec?.dataset.token === token) {
              if (owe(view)) return;
              for (const k of sec.querySelectorAll(":scope > .icor-context__skel")) k.remove();
              paint();
            }
          },
          (e) => {
            winOf(root).clearTimeout(timer);
            console.error(`ICOR kit: the Context part ${front.id} failed to draw`, e);
            if (sec?.isConnected && sec.dataset.token === token) {
              inflight.delete(view);
              if (carry?.view === view && !carry.armed) carry = null;
              failed(sec, view);
            }
          }
        );
      } else paint();
    };
    const wholeDraws = /* @__PURE__ */ new WeakMap();
    const sectionsAfter = /* @__PURE__ */ new WeakMap();
    const sectionDraws = /* @__PURE__ */ new WeakMap();
    let sectionSeq = 0;
    const dayTree = (root) => {
      const sec = [...root.querySelector(".icor-context__body")?.children ?? []].find((c) => c.dataset.icorContextPart === CONTEXT_DAY_PART);
      return (sec ? [...sec.children].find((c) => c.classList.contains("icor-context__tree")) : void 0) ?? null;
    };
    const sectionIn = (tree, id) => [...tree.children].find((c) => c.dataset.icorSection === id) ?? null;
    const drawSection = (view, part, id) => {
      if (released) return;
      if (part !== CONTEXT_DAY_PART) {
        draw(view, part);
        return;
      }
      if (owe(view, part, id)) return;
      const root = view.root;
      if (!root?.isConnected) {
        draw(view, part);
        return;
      }
      if (!visible(view)) {
        view.dirty = true;
        return;
      }
      if (view.dirty) {
        draw(view);
        return;
      }
      if (root.dataset.front !== part) return;
      if (inflight.has(view)) {
        let s = sectionsAfter.get(view);
        if (!s) sectionsAfter.set(view, s = /* @__PURE__ */ new Set());
        s.add(id);
        return;
      }
      const entry = reg.day.get(id);
      const tree = dayTree(root);
      const old = tree ? sectionIn(tree, id) : null;
      const ctx = ctxOf(view);
      if (!entry || !tree || !old || !ctx.isDaily || old.dataset.date !== ctx.date || root.dataset.view !== ctx.viewType) {
        draw(view, part);
        return;
      }
      const doc = docOf(root);
      const sec = newEl(doc, "div");
      sec.className = "ids-section";
      sec.dataset.icorSection = entry.id;
      sec.dataset.owner = entry.owner;
      sec.dataset.part = entry.part;
      sec.dataset.date = ctx.date;
      const whole = wholeDraws.get(view) ?? 0;
      const token = ++sectionSeq;
      let tokens = sectionDraws.get(view);
      if (!tokens) sectionDraws.set(view, tokens = /* @__PURE__ */ new Map());
      tokens.set(id, token);
      const swap = () => {
        if (released || !views.has(view) || tokens?.get(id) !== token || (wholeDraws.get(view) ?? 0) !== whole) return;
        if (owe(view, part, id)) return;
        const treeNow = view.root?.isConnected ? dayTree(view.root) : null;
        const cur = treeNow ? sectionIn(treeNow, id) : null;
        if (!treeNow || !cur || !view.root) return;
        const r = view.root;
        const focused = cur.contains(doc.activeElement) ? doc.activeElement : null;
        const focusId = focused?.closest("[data-row-id]")?.dataset.rowId;
        sec.hidden = !sec.childElementCount;
        cur.replaceWith(sec);
        const kids = [...treeNow.children];
        const any = kids.some((c) => c.dataset.icorSection !== void 0 && !c.hidden);
        const note = kids.find((c) => c.dataset.icorSection === void 0 && c.classList.contains("ids-note"));
        if (any) note?.remove();
        else if (!note) mk2(treeNow, "div", "ids-note", "Nothing for this day yet.");
        roving(r);
        if (focused) {
          const rows = items(r);
          const at = focusId && rows.find((x) => x.dataset.rowId === focusId) || rows.find((x) => sec.contains(x)) || rows[0];
          if (at) focusItem(r, at);
          else r.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__pin')?.focus();
        }
        hintsUpdate(r);
      };
      let done;
      try {
        done = entry.render(sec, ctx);
      } catch (e) {
        console.error(`ICOR kit: the daily section ${id} failed to draw`, e);
        return;
      }
      if (done && typeof done.then === "function") void done.then(swap, (e) => {
        console.error(`ICOR kit: the daily section ${id} failed to draw`, e);
      });
      else swap();
    };
    const skeleton = (sec) => {
      sec.querySelector(":scope > .icor-context__tree")?.remove();
      for (const old of sec.querySelectorAll(":scope > .icor-context__skel")) old.remove();
      const s = mk2(sec, "div", "ids-skel icor-context__skel");
      s.setAttribute("aria-busy", "true");
      for (let i = 0; i < 4; i++) {
        const r = mk2(s, "div", "ids-skel__row");
        mk2(r, "span", "ik-skel ids-skel__c");
        mk2(r, "span", "ik-skel ids-skel__l").style.width = `${[72, 56, 64, 48][i % 4]}%`;
      }
    };
    const failed = (sec, view) => {
      sec.textContent = "";
      const n = mk2(sec, "div", "icor-context__failed");
      mk2(n, "span", "", "Couldn't load this");
      mk2(n, "span", "ids-sep", "·");
      const b = mk2(n, "button", "ids-link", "Try again");
      b.type = "button";
      b.addEventListener("click", () => draw(view));
    };
    const drawBar = (root, list2, front, ctx) => {
      const segs = root.querySelector(".icor-context__segs");
      const pin = root.querySelector(".icor-context__pin");
      segs.textContent = "";
      const mode = barFor(list2.length);
      segs.dataset.mode = mode;
      segs.removeAttribute("role");
      pin.hidden = mode === "none";
      pin.setAttribute("aria-pressed", String(kept));
      pin.classList.toggle("is-active", kept);
      pin.setAttribute("aria-label", kept ? "Follow the tab in front again" : "Keep this context");
      if (kept) {
        const title = front?.title?.(ctx) || front?.label2?.(ctx) || ctx.file?.basename || front?.label || "";
        mk2(segs, "span", "icor-context__label", `Kept · ${title}`);
        return;
      }
      if (mode === "label" && front) {
        let l = front.label;
        try {
          l = front.label2?.(ctx) || front.label;
        } catch (e) {
          kitQuiet(e);
        }
        mk2(segs, "span", "icor-context__label", l);
        return;
      }
      if (mode === "none") {
        const v = ctx.view;
        let name = "";
        try {
          name = subjectName(ctx.viewType, v?.getDisplayText?.());
        } catch (e) {
          kitQuiet(e);
        }
        if (name) mk2(segs, "span", "icor-context__label", name);
        return;
      }
      if (mode !== "segments") return;
      segmentedControl(segs, {
        id: "icor-context-parts",
        label: "Context parts",
        size: "sm",
        value: front?.id ?? null,
        controls: "icor-context-panel",
        options: list2.map((p) => ({ value: p.id, label: p.label, cls: "icor-context__seg" })),
        onChange: (id) => pick(ctx.viewType, id)
      });
    };
    const pick = (viewType, part, focus = false) => {
      forced = null;
      remember(viewType, part);
      drawAll();
      if (focus) {
        for (const v of views) if (v.root) winOf(v.root).requestAnimationFrame(() => {
          const r = items(v.root)[0];
          if (r) focusItem(v.root, r);
        });
      }
    };
    const drawEmpty = (body, ctx) => {
      body.textContent = "";
      const e = mk2(body, "div", "icor-context__empty");
      const ic = mk2(e, "span", "icor-context__empty-icon");
      ic.setAttribute("aria-hidden", "true");
      drawIcon(ic, CONTEXT_ICON);
      mk2(e, "div", "icor-context__empty-t", ctx.viewType ? `Nothing to show for ${emptyWords(ctx.viewType, viewKindOf(ctx.view))}` : "Nothing to show yet");
      mk2(e, "div", "icor-context__empty-l", "Context follows the tab you work in. Open a note, Focus, the Planner, Journal or a chat, and what belongs to it shows here.");
      const b = mk2(e, "button", "ik-btn ik-btn--ghost ik-btn--sm icor-context__empty-b", "Open today's note");
      b.type = "button";
      b.addEventListener("click", () => {
        app.commands?.executeCommandById?.("daily-notes");
      });
    };
    const items = (root) => [...root.querySelectorAll('.icor-context__body [role="treeitem"]')].filter(shown2);
    const roving = (root) => {
      const list2 = items(root);
      if (!list2.length) return;
      if (!list2.some((i) => i.tabIndex === 0)) {
        for (const i of list2) i.tabIndex = -1;
        const first = list2[0];
        if (first) first.tabIndex = 0;
      }
    };
    const focusItem = (root, el, quiet = false) => {
      if (!el) return;
      for (const i of root.querySelectorAll('[role="treeitem"][tabindex="0"]')) if (i !== el) i.tabIndex = -1;
      el.tabIndex = 0;
      const how = { preventScroll: true, focusVisible: !quiet };
      el.focus(how);
      el.scrollIntoView?.({ block: "nearest" });
    };
    const landing = (root) => {
      const list2 = items(root);
      return list2.find((r) => r.dataset.decision === "true") ?? list2.find((r) => r.dataset.landing === "true") ?? list2.find((r) => !r.dataset.head) ?? list2[0] ?? null;
    };
    const rowKey = (row, key) => {
      const ev = new CustomEvent("icor-daily:key", { detail: { key }, bubbles: true, cancelable: true });
      row.dispatchEvent(ev);
      return ev.defaultPrevented;
    };
    const partKey = (root, key) => {
      const id = root.dataset.front;
      const spec = id ? reg.parts.get(id) : void 0;
      const fn = spec?.keys?.[key];
      if (fn) {
        void fn();
        return true;
      }
      return false;
    };
    const onKey = (root, ev) => {
      const doc = docOf(root);
      const cur = doc.activeElement;
      if (!cur || !root.contains(cur) || cur.closest(".ids-menu")) return false;
      if (cur.matches('input, textarea, select, [contenteditable="true"]')) {
        if (ev.key === "Escape") {
          cur.blur();
          root.querySelector('[role="treeitem"][tabindex="0"]')?.focus();
          return true;
        }
        return false;
      }
      const list2 = items(root);
      const row = cur.closest('[role="treeitem"]');
      const at = row ? list2.indexOf(row) : -1;
      const mod = isMacNow() ? ev.metaKey : ev.ctrlKey;
      const key = ev.key;
      const isHead = row?.dataset.head === "part" || row?.dataset.head === "group";
      if (mod && key === "Enter") return row ? rowKey(row, "mod+enter") : false;
      if (ev.altKey || ev.metaKey || ev.ctrlKey) return false;
      if (key === "Escape") {
        goBack();
        return true;
      }
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Home" || key === "End") {
        if (!row) {
          const r = key === "ArrowUp" || key === "End" ? list2[list2.length - 1] : list2[0];
          focusItem(root, r);
          return true;
        }
        focusItem(root, list2[stepIndex(at, list2.length, key)]);
        return true;
      }
      if (key === "[" || key === "]") {
        const segs = [...root.querySelectorAll(".icor-context__seg")];
        const i = segs.findIndex((s) => s.getAttribute("aria-selected") === "true");
        const n = segmentStep(i, segs.length, key);
        if (n >= 0 && n !== i) segs[n]?.click();
        if (segs.length) winOf(root).requestAnimationFrame(() => {
          const r = landing(root);
          if (r) focusItem(root, r);
        });
        return true;
      }
      if (key === "p" || key === "P") {
        if (!row || !rowKey(row, "p")) setKept(!kept);
        return true;
      }
      if (key === "ContextMenu" || key === "F10" && ev.shiftKey || key === ".") return row ? rowKey(row, "menu") : false;
      if (ev.shiftKey && key !== "?") {
        if (/^[A-Z]$/.test(key) && row && rowKey(row, key.toLowerCase())) return true;
        return false;
      }
      if (!row) return false;
      if (isHead) {
        const expanded = row.getAttribute("aria-expanded") === "true";
        const toggle = (open) => {
          row.dispatchEvent(new CustomEvent("icor-daily:fold", { detail: { open }, cancelable: true }));
          winOf(root).requestAnimationFrame(() => focusItem(root, row));
        };
        if (key === "ArrowLeft") {
          if (expanded) toggle(false);
          else focusItem(root, row.parentElement?.closest(".ids-group, .ids-part")?.querySelector(":scope > [data-head]"));
          return true;
        }
        if (key === "ArrowRight") {
          if (!expanded) toggle(true);
          else focusItem(root, list2[at + 1]);
          return true;
        }
        if (key === "Enter" || key === " ") {
          if (!rowKey(row, "enter")) toggle(!expanded);
          return true;
        }
      }
      if (key === "ArrowLeft") {
        focusItem(root, row.closest(".ids-group")?.querySelector(":scope > .ids-group__head"));
        return true;
      }
      if (key === "ArrowRight") return true;
      if (key === "Enter" || key === " ") return rowKey(row, "enter");
      if (/^[a-z]$/i.test(key)) return rowKey(row, key.toLowerCase()) || partKey(root, key.toLowerCase());
      return false;
    };
    const KEYS = [
      [[], "ArrowUp"],
      [[], "ArrowDown"],
      [[], "ArrowLeft"],
      [[], "ArrowRight"],
      [[], "Home"],
      [[], "End"],
      [[], "Enter"],
      [[], " "],
      [[], "Escape"],
      [[], "."],
      [[], "["],
      [[], "]"],
      [[], "ContextMenu"],
      [["Shift"], "F10"],
      [["Mod"], "Enter"],
      ..."abcdefghijklmnopqrstuvwxyz".split("").map((k) => [[], k])
    ];
    const pushScope = (root) => {
      const S = kitObsidian()?.Scope;
      if (!S || !app.keymap || scope) return;
      const s = new S(app.scope);
      for (const [mods, key] of KEYS) s.register(mods, key, (ev) => onKey(root, ev) ? false : true);
      app.keymap.pushScope(s);
      scope = s;
    };
    const popScope = () => {
      if (scope && app.keymap) app.keymap.popScope(scope);
      scope = null;
    };
    const hintsUpdate = (root) => {
      const h = root.querySelector(".icor-context__foot");
      if (!h) return;
      const cur = docOf(root).activeElement;
      const inside = !!cur && root.contains(cur) && (!isMobileNow() || root.dataset.keys === "1");
      root.classList.toggle("has-focus", inside);
      h.hidden = !inside;
      if (!inside || !cur) return;
      const row = cur.closest('[role="treeitem"]');
      const pairs = row ? hintsFor(row.dataset.hints, row.dataset.head === "part" || row.dataset.head === "group", isMacNow(), 4) : [["↓", "rows"], ["[ ]", "parts"], ["esc", "back"]];
      h.textContent = "";
      for (const [k, l] of pairs.slice(0, 4)) {
        const s = mk2(h, "span", "ik-hint");
        mk2(s, "kbd", "ik-key ik-key--quiet", k);
        mk2(s, "span", "ik-hint__label", l);
      }
    };
    const wire = (view, root) => {
      const sig = { signal: ac.signal };
      const W = winOf(root);
      root.addEventListener("focusin", (ev) => {
        const item = ev.target.closest('[role="treeitem"]');
        if (item && root.contains(item)) {
          for (const i of root.querySelectorAll('[role="treeitem"][tabindex="0"]')) if (i !== item) i.tabIndex = -1;
          item.tabIndex = 0;
        }
        pushScope(root);
        hintsUpdate(root);
      }, sig);
      root.addEventListener("focusout", () => W.setTimeout(() => {
        if (!root.contains(docOf(root).activeElement)) popScope();
        hintsUpdate(root);
      }, 0), sig);
      root.addEventListener("pointerdown", () => {
        if (root.dataset.keys) {
          delete root.dataset.keys;
          hintsUpdate(root);
        }
      }, sig);
      root.addEventListener("pointerdown", (ev) => {
        if (ev.button !== 0 && ev.pointerType === "mouse") return;
        const doc = docOf(root);
        listenFor(doc);
        press(view, winOf(root));
        const key = inflight.has(view) ? clickKeyOf(ev.target) : null;
        carry = key ? { view, key, stale: root.querySelector(".icor-context__body .icor-context__tree"), armed: false, until: Date.now() + CLICK_CARRY_MS } : null;
      }, sig);
      root.addEventListener("click", (ev) => {
        const c = carry;
        if (!c || c.view !== view || !inflight.has(view) || !c.stale?.contains(ev.target)) return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        c.armed = true;
        c.mods = { metaKey: ev.metaKey, ctrlKey: ev.ctrlKey, shiftKey: ev.shiftKey, altKey: ev.altKey, clientX: ev.clientX, clientY: ev.clientY };
        const target2 = ev.target;
        W.setTimeout(() => {
          if (carry === c) {
            carry = null;
            if (target2.isConnected) clickWith(target2, c.mods);
          }
        }, PRESS_HOLD_MS);
      }, { signal: ac.signal, capture: true });
      root.addEventListener("keydown", (ev) => {
        if (root.dataset.keys !== "1") {
          root.dataset.keys = "1";
          hintsUpdate(root);
        }
        if (ev.defaultPrevented || scope) return;
        if (onKey(root, ev)) {
          ev.preventDefault();
          ev.stopPropagation();
        }
      }, sig);
      root.addEventListener("icor-daily:changed", () => roving(root), sig);
      void view;
    };
    const contextLeaf = () => ws.getLeavesOfType(CONTEXT_VIEW_TYPE)[0] ?? null;
    const ensureLeaf = async () => {
      let leaf = contextLeaf();
      if (leaf) return leaf;
      leaf = placeLeaf();
      if (!leaf) return null;
      await leaf.setViewState?.({ type: CONTEXT_VIEW_TYPE, active: false });
      return leaf;
    };
    const placeLeaf = () => {
      const tray = ws.getLeavesOfType(TRAY).find((l) => l.getRoot?.() === ws.rightSplit);
      const parent = tray?.parent;
      if (tray && parent?.children && typeof ws.createLeafInParent === "function") {
        try {
          return ws.createLeafInParent(parent, parent.children.indexOf(tray) + 1);
        } catch (e) {
          kitQuiet(e);
        }
      }
      return ws.getRightLeaf?.(false) ?? null;
    };
    const isInFront = (leaf) => !!leaf?.view?.containerEl && shown2(leaf.view.containerEl) && !ws.rightSplit?.collapsed;
    const reveal = async (o) => {
      const leaf = await ensureLeaf();
      if (!leaf) return;
      const doc = mainWin()?.document;
      const active = doc?.activeElement;
      if (o.expand && ws.rightSplit?.collapsed) ws.rightSplit.expand?.();
      if (leaf.isDeferred) await leaf.loadIfDeferred?.();
      if (leaf.parent?.selectTab) leaf.parent.selectTab(leaf);
      else void ws.revealLeaf?.(leaf);
      if (active && active.isConnected && docOf(active).activeElement !== active) active.focus({ preventScroll: true });
    };
    const announce = (text) => {
      for (const v of views) {
        const live = v.root?.querySelector(".icor-context__live");
        if (!live) continue;
        live.textContent = "";
        winOf(live).setTimeout(() => {
          live.textContent = text;
        }, 30);
      }
    };
    const setKept = (on) => {
      kept = on;
      if (!on) {
        const a = ws.activeLeaf;
        if (isMain(a)) target = a;
      }
      drawAll();
    };
    const enter = async () => {
      const root = [...views].map((v) => v.root).find((r2) => r2 && shown2(r2));
      const doc = mainWin()?.document;
      if (root && doc && root.contains(doc.activeElement)) {
        goBack();
        return;
      }
      const leaf = mainLeaf();
      if (leaf) {
        const el = doc?.activeElement ?? null;
        const inLeaf = !!el && !!leaf.view?.containerEl?.contains(el);
        back = { leaf, el: inLeaf ? el : null, cursor: leaf.view?.editor?.getCursor?.() };
      }
      await reveal({ expand: true });
      const r = [...views].map((v) => v.root).find((x) => !!x && shown2(x));
      if (!r) return;
      for (const v of views) if (v.dirty) draw(v);
      winOf(r).requestAnimationFrame(() => {
        const at = landing(r);
        if (at) focusItem(r, at);
        else r.querySelector('.icor-context__seg[aria-selected="true"], .icor-context__empty-b, .icor-context__pin')?.focus();
      });
    };
    const goBack = () => {
      const leaf = back?.leaf && alive(back.leaf) ? back.leaf : mainLeaf();
      if (!leaf) return;
      ws.setActiveLeaf?.(leaf, { focus: true });
      const v = leaf.view;
      if (back?.el?.isConnected) back.el.focus({ preventScroll: true });
      else if (v?.editor) {
        v.editor.focus();
        if (back?.cursor) v.editor.setCursor(back.cursor);
      } else {
        const c = v?.contentEl;
        const doc = c ? docOf(c) : null;
        if (c && doc && !c.contains(doc.activeElement)) {
          const at = c.querySelector('[aria-current="true"], [aria-selected="true"], .is-selected[tabindex], [tabindex="0"]');
          if (at) at.focus({ preventScroll: true });
          else {
            if (!c.hasAttribute("tabindex")) c.tabIndex = -1;
            c.focus({ preventScroll: true });
          }
        }
      }
      back = null;
    };
    const host = { draw, views, letGo };
    class ContextView extends ItemView {
      root;
      dirty;
      constructor(leaf) {
        super(leaf);
        this.navigation = false;
        this.icon = CONTEXT_ICON;
      }
      getViewType() {
        return CONTEXT_VIEW_TYPE;
      }
      getDisplayText() {
        return "Context";
      }
      getIcon() {
        return CONTEXT_ICON;
      }
      async onOpen() {
        host.views.add(this);
        this.root = build(this);
        host.draw(this);
      }
      async onClose() {
        host.views.delete(this);
        host.letGo(this, void 0, false);
        popScope();
        this.contentEl.textContent = "";
      }
      onResize() {
        if (this.dirty) host.draw(this);
      }
    }
    plugin.registerView(CONTEXT_VIEW_TYPE, (leaf) => new ContextView(leaf));
    reg.owner = owner;
    const follow = (leaf) => {
      if (kept) {
        if (target && !alive(target)) {
          kept = false;
          target = null;
        } else return;
      }
      const l = leaf ?? ws.activeLeaf;
      if (isMain(l)) target = l;
      else if (!target || !alive(target)) target = ws.getMostRecentLeaf?.(ws.rootSplit) ?? null;
      if (!followed.shouldDraw(followingNow())) return;
      drawAll();
    };
    plugin.registerEvent(ws.on("active-leaf-change", (l) => follow(l)));
    plugin.registerEvent(ws.on("file-open", () => follow()));
    plugin.registerEvent(ws.on("layout-change", () => {
      if (kept && target && !alive(target)) kept = false;
      if (target && !alive(target)) target = null;
      for (const v of views) if (v.dirty && visible(v)) draw(v);
      sweepReplaced();
    }));
    plugin.registerEvent(ws.on("css-change", () => drawAll()));
    plugin.registerEvent(ws.on("resize", () => {
      for (const v of views) if (v.dirty && visible(v)) draw(v);
    }));
    const onWin = (name, fn) => w.addEventListener(name, (ev) => {
      void fn(ev.detail ?? {});
    }, { signal: ac.signal });
    onWin("icor-context:refresh", (d) => {
      if (d.parts) {
        sweepReplaced();
        ask();
      } else if (typeof d.part === "string") ask({ part: d.part, section: typeof d.section === "string" && d.section ? d.section : void 0 });
      else ask();
    });
    onWin("icor-context:show", async (d) => {
      const part = typeof d.part === "string" ? d.part : "";
      const spec = reg.parts.get(part);
      const leaf = mainLeaf();
      const vt = leaf?.view?.getViewType?.() ?? "";
      if (spec) forced = { viewType: vt, part };
      const act = ws.activeLeaf;
      if (kept && d.open && isMain(act) && act?.view?.getViewType?.() === target?.view?.getViewType?.()) {
        kept = false;
        target = act;
      }
      if (kept) {
        drawAll();
        return;
      }
      const decision = openDecision({ trigger: d.open ? "click" : "refresh", autoOpen: contextAutoOpen(app), mobile: isMobileNow(), collapsed: !!ws.rightSplit?.collapsed, inFront: isInFront(contextLeaf()), noPage: !!d.noPage });
      if (decision.reveal || decision.expand) await reveal({ expand: decision.expand });
      drawAll();
      if (decision.announce && (decision.reveal || decision.expand)) {
        const v = [...views][0];
        const title = (typeof d.title === "string" ? d.title : "") || (spec && v ? spec.title?.(ctxOf(v)) ?? "" : "");
        if (title) announce(`Context: ${title}`);
      }
    });
    onWin("icor-context:enter", () => enter());
    const sweepReplaced = () => {
      if (!ws.layoutReady) return;
      if (ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length) for (const l of ws.getLeavesOfType(OLD_CONNECTIONS)) l.detach?.();
      for (const l of ws.getLeavesOfType(CONTEXT_VIEW_TYPE).slice(1)) l.detach?.();
      for (const spec of reg.parts.values()) for (const type of spec.replaces ?? []) {
        for (const l of ws.getLeavesOfType(type)) if (l.getRoot?.() === ws.rightSplit) l.detach?.();
      }
    };
    const migrate = async () => {
      const old = ws.getLeavesOfType(OLD_CONNECTIONS);
      const have = ws.getLeavesOfType(CONTEXT_VIEW_TYPE);
      if (!have.length && (old.length || app.loadLocalStorage?.(MIGRATED_KEY) !== "1")) {
        const leaf = placeLeaf();
        await leaf?.setViewState?.({ type: CONTEXT_VIEW_TYPE, active: false });
      }
      for (const l of old) l.detach?.();
      app.saveLocalStorage?.(MIGRATED_KEY, "1");
      sweepReplaced();
      target = mainLeaf();
      drawAll();
    };
    ws.onLayoutReady(() => {
      void migrate();
      w.setTimeout(() => {
        if (released) return;
        sweepReplaced();
        if (reg.lastPlace && !ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length) void ensureLeaf();
        reg.lastPlace = false;
        drawAll();
      }, 600);
    });
    plugin.addCommand({ id: "context-go", name: "Context: go to (and back)", icon: CONTEXT_ICON, callback: () => {
      void enter();
    } });
    plugin.addCommand({ id: "context-keep", name: "Context: keep this context or follow again", icon: "pin", callback: () => setKept(!kept) });
    plugin.addCommand({ id: "context-open", name: "Context: show in the sidebar", icon: CONTEXT_ICON, callback: () => {
      void reveal({ expand: true });
    } });
    return {
      release() {
        released = true;
        ac.abort();
        dropFrames();
        popScope();
        reg.lastPlace = ws.getLeavesOfType(CONTEXT_VIEW_TYPE).length > 0;
        if (reg.owner === owner) reg.owner = null;
        app.commands?.removeCommand?.(`${owner}:context-go`);
        app.commands?.removeCommand?.(`${owner}:context-keep`);
        app.commands?.removeCommand?.(`${owner}:context-open`);
        w.setTimeout(() => fire("icor-context:release", { from: owner }), 0);
      }
    };
  }
  function contextSettingRow(container, app, toggleRow2) {
    const sub = "A click or Enter shows the item in Context, even when folded";
    const o = {
      name: "Open the sidebar when I select something",
      sub,
      info: "One value for every ICOR plugin on this device. Arrow keys never open the sidebar; with this off, Context still follows while it shows, and ⌘⇧J goes there.",
      desc: sub,
      value: contextAutoOpen(app),
      onChange: (v) => setContextAutoOpen(app, v)
    };
    if (toggleRow2) {
      toggleRow2(container, o);
      return;
    }
    const row = mk2(container, "label", "ik-set-row icor-context-setting");
    const box = mk2(row, "input");
    box.type = "checkbox";
    box.checked = o.value;
    box.addEventListener("change", () => o.onChange(box.checked));
    mk2(row, "span", "", o.name);
  }
  var contextEnter = () => fire("icor-context:enter");

  // kit/daily.ts
  var SIDE_PARTS = ["agenda", "focus", "journal"];
  var PART_TITLES = { agenda: "Agenda", focus: "Focus", journal: "Journal" };
  function foldOpen(rec, today, dflt, automatic = false) {
    if (!rec) return dflt;
    if (automatic && rec.day !== today) return dflt;
    return rec.open;
  }
  function landingRow(rows, last, today) {
    if (last && last.day === today && rows.some((r) => r.id === last.id)) return last.id;
    return rows.find((r) => r.decision)?.id ?? rows.find((r) => r.highlight)?.id ?? rows.find((r) => r.head)?.id ?? rows[0]?.id ?? null;
  }
  function isDailyName(basename, format, moment) {
    const f = format || "YYYY-MM-DD";
    if (moment) {
      const m = moment(basename, f, true);
      return m.isValid() ? m.format("YYYY-MM-DD") : null;
    }
    return f === "YYYY-MM-DD" && /^\d{4}-\d{2}-\d{2}$/.test(basename) ? basename : null;
  }
  var todayKey = (now = /* @__PURE__ */ new Date()) => `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  function newerKit(a, b) {
    const pa = a.split(".").map(Number), pb = b.split(".").map(Number);
    for (let i = 0; i < 3; i++) if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) - (pb[i] ?? 0);
    return 0;
  }
  var CLAIM_ORDER = ["icor-for-life-objects", "icor-for-life-planner", "icor-for-life-focus", "icor-for-life-journal"];
  function outranks(v, owner, cur) {
    if (!cur) return true;
    const d = newerKit(v, cur.version);
    if (d) return d > 0;
    const rank = (o) => {
      const i = CLAIM_ORDER.indexOf(o);
      return i < 0 ? CLAIM_ORDER.length : i;
    };
    return rank(owner) < rank(cur.owner);
  }
  function mk3(parent, tag, cls, text) {
    const e = newEl(parent, tag);
    if (cls) e.className = cls;
    if (text !== void 0) e.textContent = text;
    parent.appendChild(e);
    return e;
  }
  var seq2 = 0;
  var uid2 = (what) => `ids-${what}-${Date.now().toString(36)}-${++seq2}`;
  var icon2 = (el, id) => drawIcon(el, id);
  var isMacNow2 = () => kitObsidian()?.Platform?.isMacOS ?? /Mac/.test(mainWin()?.navigator?.platform ?? "");
  function sideRow(parent, o) {
    const two2 = !!o.sub;
    const kind = o.kind ?? "task";
    const r = mk3(parent, "div", `ids-row ids-row--${kind}${two2 ? " is-two" : ""}${o.done ? " is-done" : ""}${o.past ? " is-past" : ""}${o.cls ? ` ${o.cls}` : ""}`);
    r.setAttribute("role", "treeitem");
    r.setAttribute("aria-level", parent.closest(".ids-group") ? "3" : "2");
    r.tabIndex = -1;
    r.dataset.rowId = o.id;
    if (o.decision) r.dataset.decision = "true";
    if (o.highlight) r.dataset.highlight = "true";
    if (o.path) r.dataset.path = o.path;
    if (o.hints) r.dataset.hints = o.hints;
    const actions = o.menu ? "Actions: press period" : "";
    const desc = [o.description, actions].filter(Boolean).join(". ");
    if (desc) r.setAttribute("aria-description", desc);
    if (o.time !== void 0) mk3(r, "span", "ids-tm", o.time);
    const g = o.glyph ?? (kind === "task" ? o.done ? "done" : "open" : "none");
    if (typeof g === "string" && WORK_STATES.includes(g)) {
      const st = mk3(r, "span", `ids-st is-${g}${g === "done" ? " is-done" : ""}`);
      st.setAttribute("aria-hidden", "true");
      kitStatus(st, g);
      if (o.onGlyph) st.addEventListener("click", (ev) => {
        ev.stopPropagation();
        o.onGlyph?.();
      });
    } else if (g === "quote") {
      mk3(r, "span", "ids-q", "“").setAttribute("aria-hidden", "true");
    } else if (typeof g === "object") {
      const gi = mk3(r, "span", "ids-gi");
      gi.setAttribute("aria-hidden", "true");
      icon2(gi, g.icon);
    }
    const main = mk3(r, "span", "ids-row__main");
    mk3(main, "span", "ids-row__t", o.title);
    if (o.sub) {
      const sub = mk3(main, "span", "ids-row__sub");
      if (o.subIcon) icon2(mk3(sub, "span", "ids-si"), o.subIcon);
      if (typeof o.sub === "string") sub.appendChild(docOf(sub).createTextNode(o.sub));
      else o.sub(sub);
    }
    if (o.action && o.menu) {
      const b = mk3(r, "button", "ik-btn ik-btn--sm ids-act");
      b.type = "button";
      b.tabIndex = -1;
      b.appendChild(docOf(b).createTextNode(o.action));
      icon2(mk3(b, "span", "ids-act__cv"), "chevron-down");
      b.setAttribute("aria-haspopup", "menu");
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        sideMenu(r, o.menu?.() ?? { items: [] });
      });
    } else if (o.meta || o.metaIcon) {
      const m = mk3(r, "span", `ids-row__m${o.hover?.length ? " ids-hide-on-hover" : ""}`);
      if (o.metaIcon) icon2(mk3(m, "span", "ids-mi"), o.metaIcon);
      if (o.meta) m.appendChild(docOf(m).createTextNode(o.meta));
    }
    if (o.hover?.length && !(o.action && o.menu)) {
      const h = mk3(r, "span", "ids-hov");
      for (const a of o.hover) {
        const b = mk3(h, "button", "clickable-icon ids-hov__b");
        b.type = "button";
        b.tabIndex = -1;
        b.setAttribute("aria-label", a.label);
        kitObsidian()?.setTooltip?.(b, a.label);
        icon2(b, a.icon);
        b.addEventListener("click", (ev) => {
          ev.stopPropagation();
          a.run(ev);
        });
      }
    }
    if (o.onOpen) {
      r.classList.add("is-clickable");
      r.addEventListener("click", (ev) => o.onOpen?.(ev));
    }
    r.addEventListener("icor-daily:key", (ev) => {
      const key = ev.detail?.key;
      if (key === "menu" && o.menu) {
        ev.preventDefault();
        sideMenu(r, o.menu());
        return;
      }
      if (key === "enter" && o.onOpen) {
        ev.preventDefault();
        o.onOpen(new KeyboardEvent("keydown", { key: "Enter" }));
        return;
      }
      const k = key ? o.keys?.[key] : void 0;
      if (k) {
        ev.preventDefault();
        k();
      }
    });
    return r;
  }
  var localFolds = () => ({
    get: (id) => {
      try {
        const v = JSON.parse(mainWin()?.localStorage?.getItem(`icor-daily:fold:${id}`) ?? "null");
        return v ?? void 0;
      } catch {
        return void 0;
      }
    },
    set: (id, rec) => {
      try {
        mainWin()?.localStorage?.setItem(`icor-daily:fold:${id}`, JSON.stringify(rec));
      } catch (e) {
        kitQuiet(e);
      }
    }
  });
  function sideGroup(parent, o) {
    const store = o.store ?? localFolds();
    const today = todayKey(o.ctx?.now);
    const automatic = typeof o.open === "function";
    const dflt = typeof o.open === "function" ? o.open() : o.open !== false;
    let open = foldOpen(store.get(o.id), today, dflt, automatic);
    let pending = false;
    if (!open && automatic && o.ctx?.held.has(o.id)) {
      open = true;
      pending = true;
    }
    const g = mk3(parent, "div", `ids-group${open ? "" : " is-folded"}`);
    g.dataset.groupId = o.id;
    if (o.dock) g.dataset.dock = o.dock;
    const head = mk3(g, "div", "ids-group__head");
    const rowsId = uid2(`g-${o.id}`);
    head.setAttribute("role", "treeitem");
    head.setAttribute("aria-level", "2");
    head.setAttribute("aria-expanded", String(open));
    head.setAttribute("aria-controls", rowsId);
    head.tabIndex = -1;
    head.dataset.head = "group";
    head.dataset.rowId = `group:${o.id}`;
    const cv = mk3(head, "span", "ids-cv");
    icon2(cv, "chevron-down");
    if (o.icon) icon2(mk3(head, "span", "ids-gi"), o.icon);
    mk3(head, "span", "ids-group__t", o.title);
    if (o.count !== void 0 && o.count !== "") mk3(head, "span", "ids-group__ct", String(o.count));
    const note = o.foldedNote ? mk3(head, "span", "ids-group__note", o.foldedNote) : null;
    if (o.action) {
      const b = mk3(head, "button", "ik-btn ik-btn--sm ids-group__act");
      b.type = "button";
      b.tabIndex = -1;
      b.textContent = o.action.label;
      b.addEventListener("click", (ev) => {
        ev.stopPropagation();
        o.action?.run();
      });
    } else if (o.end) mk3(head, "span", "ids-group__end", o.end);
    const rows = mk3(g, "div", "ids-group__rows");
    rows.id = rowsId;
    rows.setAttribute("role", "group");
    const set = (v, remember) => {
      open = v;
      g.classList.toggle("is-folded", !v);
      head.setAttribute("aria-expanded", String(v));
      if (note) note.hidden = v;
      if (remember) store.set(o.id, { open: v, day: today });
      g.dispatchEvent(new CustomEvent("icor-daily:changed", { bubbles: true }));
    };
    if (note) note.hidden = open;
    head.addEventListener("click", () => set(!open, true));
    head.addEventListener("icor-daily:fold", (ev) => {
      ev.preventDefault();
      set(ev.detail.open, true);
    });
    if (pending) {
      const later = () => {
        if (!g.matches(":hover") && !g.contains(docOf(g).activeElement)) set(false, false);
      };
      g.addEventListener("pointerleave", later);
      g.addEventListener("focusout", () => winOf(g).setTimeout(later, 0));
    }
    return { el: g, rows, open };
  }
  function sideNote(parent, text) {
    const n = mk3(parent, "div", "ids-note");
    if (typeof text === "string") n.textContent = text;
    else text(n);
    return n;
  }
  function sideSkeleton(parent, o = {}) {
    const s = mk3(parent, "div", "ids-skel");
    s.setAttribute("aria-busy", "true");
    if (o.card) mk3(s, "div", "ik-skel ik-skel--card ids-skel__card");
    for (let i = 0; i < (o.rows ?? 3); i++) {
      const r = mk3(s, "div", "ids-skel__row");
      mk3(r, "span", "ik-skel ids-skel__c");
      mk3(r, "span", "ik-skel ids-skel__l").style.width = `${[72, 56, 64, 48][i % 4]}%`;
    }
    return s;
  }
  var openMenu = null;
  function sideMenu(row, m) {
    openMenu?.close(false);
    const panel = row.closest(".icor-context, .ids-panel, .icor-agenda");
    if (!panel || !m.items.length) return null;
    const doc = docOf(row);
    const el = mk3(panel, "div", "ids-menu");
    el.setAttribute("role", "menu");
    if (m.title) el.setAttribute("aria-label", m.title);
    if (m.title) mk3(el, "div", "ids-menu__label", m.title);
    const items = [];
    const keyed = /* @__PURE__ */ new Map();
    for (const it of m.items) {
      if (it.sep) {
        mk3(el, "div", "ids-menu__sep").setAttribute("role", "separator");
        continue;
      }
      if (it.title) {
        mk3(el, "div", "ids-menu__label", it.title);
        continue;
      }
      const i = mk3(el, "div", "ids-menu__item");
      i.setAttribute("role", "menuitem");
      i.tabIndex = -1;
      if (it.icon) icon2(mk3(i, "span", "ids-menu__icon"), it.icon);
      mk3(i, "span", "ids-menu__t", it.label ?? "");
      if (it.hint) mk3(i, "span", "ids-menu__hint", it.hint);
      if (it.key) {
        const k = mk3(i, "kbd", "ik-key ik-key--bare ids-menu__key", it.key === "mod+enter" ? isMacNow2() ? "⌘↵" : "Ctrl+↵" : it.key.toUpperCase());
        k.setAttribute("aria-hidden", "true");
        keyed.set(it.key.toLowerCase(), it);
      }
      i.addEventListener("click", (ev) => {
        ev.stopPropagation();
        run(it);
      });
      i.addEventListener("pointermove", () => i.focus({ preventScroll: true }));
      items.push(i);
    }
    const pr = panel.getBoundingClientRect(), rr = row.getBoundingClientRect();
    const h = el.offsetHeight || 260;
    const below = rr.bottom + 4 - pr.top;
    const top = below + h <= pr.height - 8 ? below : Math.max(8, rr.top - pr.top - h - 4);
    el.style.top = `${Math.round(top)}px`;
    const close = (back = true) => {
      el.remove();
      doc.removeEventListener("pointerdown", outside2, true);
      if (openMenu?.el === el) openMenu = null;
      if (back && row.isConnected) row.focus();
    };
    const run = (it) => {
      close(true);
      void it.run?.();
    };
    const outside2 = (ev) => {
      if (!el.contains(ev.target)) close(false);
    };
    doc.addEventListener("pointerdown", outside2, true);
    el.addEventListener("keydown", (ev) => {
      const at = items.indexOf(doc.activeElement);
      if (ev.key === "ArrowDown" || ev.key === "ArrowUp" || ev.key === "Home" || ev.key === "End") {
        items[stepIndex(at < 0 ? -1 : at, items.length, at < 0 && ev.key === "ArrowDown" ? "Home" : ev.key)]?.focus();
      } else if (ev.key === "Enter" && (ev.metaKey || ev.ctrlKey) && keyed.has("mod+enter")) run(keyed.get("mod+enter"));
      else if (ev.key === "Enter" || ev.key === " ") {
        const it = m.items.filter((x) => !x.sep && !x.title)[at];
        if (it) run(it);
      } else if (ev.key === "Escape") close(true);
      else if (ev.key === "Tab") close(false);
      else if (!ev.metaKey && !ev.ctrlKey && !ev.altKey && keyed.has(ev.key.toLowerCase())) run(keyed.get(ev.key.toLowerCase()));
      else return;
      ev.preventDefault();
      ev.stopPropagation();
    });
    openMenu = { el, row, close };
    items[0]?.focus();
    return el;
  }
  var undoHome = () => kitHome();
  var sideUndo = () => {
    const u = undoHome().icorDailyUndo;
    undoHome().icorDailyUndo = null;
    if (u) {
      void u();
      return true;
    }
    return false;
  };
  function sideToast(near, text, undo) {
    const doc = docOf(near);
    doc.querySelectorAll(".ids-toast").forEach((t2) => t2.remove());
    const t = mk3(doc.body, "div", "ik-toast--quiet ids-toast");
    t.setAttribute("role", "status");
    mk3(t, "span", "ids-toast__t", text);
    undoHome().icorDailyUndo = undo ?? null;
    if (undo) {
      const b = mk3(t, "button", "ids-toast__undo");
      b.type = "button";
      b.textContent = "Undo";
      b.addEventListener("click", () => {
        t.remove();
        if (undoHome().icorDailyUndo === undo) undoHome().icorDailyUndo = null;
        void undo();
      });
    }
    winOf(near).setTimeout(() => t.remove(), 6e3);
    return t;
  }
  var WORK_STATES = ["captured", "open", "started", "paused", "done", "logged", "dropped"];
  var RING = ["circle", { cx: "7", cy: "7", r: "5.25", fill: "none", stroke: "currentColor", "stroke-width": "1.5" }];
  var STATUS_SHAPES = {
    captured: [RING, ["circle", { cx: "7", cy: "7", r: "1.6", fill: "currentColor" }]],
    open: [RING],
    started: [["circle", { ...RING[1], opacity: ".35" }], ["path", { d: "M7 1.75A5.25 5.25 0 0 1 11.55 9.63", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round" }]],
    paused: [["circle", { ...RING[1], "stroke-dasharray": "2.2 2.2" }]],
    done: [RING, ["path", { d: "M4.6 7.2 6.3 8.9 9.5 5.4", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]],
    dropped: [RING, ["path", { d: "M3.4 10.6 10.6 3.4", fill: "none", stroke: "currentColor", "stroke-width": "1.5", "stroke-linecap": "round" }]],
    /** Done and reviewed (kit 1.8.0): the same tick, in the quiet text colour (--ik-state-logged). */
    logged: [RING, ["path", { d: "M4.6 7.2 6.3 8.9 9.5 5.4", fill: "none", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]]
  };
  var STATUS_LABELS = { captured: "Captured", open: "Planned", started: "Started", paused: "Paused", done: "Done", logged: "Done and reviewed", dropped: "Dropped" };
  function kitStatus(el, state, title) {
    const doc = docOf(el);
    const NS = "http://www.w3.org/2000/svg";
    const s = WORK_STATES.includes(state) ? state : "open";
    const svg = doc.createElementNS(NS, "svg");
    svg.setAttribute("class", `ik-status ik-status--${s}`);
    svg.setAttribute("viewBox", "0 0 14 14");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    if (title) {
      svg.setAttribute("role", "img");
      svg.setAttribute("aria-label", title);
    } else svg.setAttribute("aria-hidden", "true");
    for (const [tag, attrs] of STATUS_SHAPES[s]) {
      const e = doc.createElementNS(NS, tag);
      for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
      svg.appendChild(e);
    }
    el.appendChild(svg);
    return svg;
  }
  var kitRow = sideRow;
  var kitGroup = sideGroup;
  var kitNote = sideNote;
  var kitSkeleton = sideSkeleton;
  var kitMenu = sideMenu;
  var kitToast = sideToast;
  var kitUndo = sideUndo;
  function dailyDateOfWith(appIn, vault) {
    const app = appIn;
    return (path) => {
      const f = app.vault.getAbstractFileByPath(path);
      if (!f || !f.basename || f.extension && f.extension !== "md") return null;
      const folder = vault.dailyFolder(app);
      const inFolder = !folder || f.path.startsWith(`${folder}/`);
      const moment = mainWin()?.moment ?? null;
      const format = vault.dailyFormat(app);
      const rel = folder && f.path.startsWith(`${folder}/`) ? f.path.slice(folder.length + 1).replace(/\.md$/, "") : f.basename;
      const byName = inFolder ? isDailyName(format && format.includes("/") ? rel : f.basename, format, moment) : null;
      if (byName) return byName;
      if (vault.typeOf(app, f.path) === "scratchpad") {
        const d = app.metadataCache.getFileCache(f)?.frontmatter?.date;
        if (typeof d === "string" && /^\d{4}-\d{2}-\d{2}/.test(d)) return d.slice(0, 10);
        return isDailyName(f.basename.slice(0, 10), "YYYY-MM-DD", null);
      }
      return null;
    };
  }
  var DAY_PART = CONTEXT_DAY_PART;
  var DAY_ORDER = { focus: 0, journal: 1 };
  function ensureDayPart(version) {
    const reg = contextRegistry(version);
    if (reg.parts.has(DAY_PART)) return;
    reg.part({
      id: DAY_PART,
      owner: "icor-kit",
      label: "Day",
      views: ["markdown"],
      order: 10,
      applies: (ctx) => ctx.isDaily && reg.day.size > 0,
      label2: (ctx) => ctx.date ? `Day · ${ctx.date}` : "Day",
      render: (el, ctx) => {
        const list2 = [...reg.day.values()].sort((a, b) => (DAY_ORDER[a.part] ?? 9) - (DAY_ORDER[b.part] ?? 9) || a.order - b.order);
        const waits = [];
        for (const s of list2) {
          const sec = mk3(el, "div", "ids-section");
          sec.dataset.icorSection = s.id;
          sec.dataset.owner = s.owner;
          sec.dataset.part = s.part;
          sec.dataset.date = ctx.date;
          try {
            const done = s.render(sec, ctx);
            if (done && typeof done.then === "function") waits.push(done.then(() => {
              sec.hidden = !sec.childElementCount;
            }, (e) => {
              console.error(`ICOR kit: the daily section ${s.id} failed to draw`, e);
            }));
            else sec.hidden = !sec.childElementCount;
          } catch (e) {
            console.error(`ICOR kit: the daily section ${s.id} failed to draw`, e);
          }
        }
        if (waits.length) return Promise.all(waits).then(() => {
          if (![...el.children].some((c) => !c.hidden)) sideNote(el, "Nothing for this day yet.");
        });
        if (![...el.children].some((c) => !c.hidden)) sideNote(el, "Nothing for this day yet.");
        return void 0;
      }
    });
  }
  function dailySideWith(plugin, vault) {
    const version = vault.version;
    const owner = plugin.manifest.id;
    const dateOf = dailyDateOfWith(plugin.app, vault);
    const reg = contextRegistry(version);
    const sideCtx = (ctx, el) => {
      const held = /* @__PURE__ */ new Set();
      for (const g of el.querySelectorAll(".ids-group")) if (g.matches(":hover") || g.contains(docOf(g).activeElement)) held.add(g.dataset.groupId ?? "");
      return { date: ctx.date, isToday: ctx.date === todayKey(ctx.now), mode: ctx.mode === "drawer" ? "phone" : "column", now: ctx.now, path: ctx.file?.path ?? "", held };
    };
    const refreshOf = (section) => () => {
      try {
        mainWin()?.dispatchEvent(new CustomEvent("icor-context:refresh", { detail: { part: DAY_PART, section } }));
      } catch (e) {
        kitQuiet(e);
      }
    };
    return {
      dateOf,
      start() {
      },
      section(spec) {
        if (spec.part === "agenda") return { refresh() {
        }, dispose() {
        } };
        reg.day.set(spec.id, { id: spec.id, part: spec.part, order: spec.order, owner, render: (el, ctx) => spec.render(el, sideCtx(ctx, el)) });
        ensureDayPart(version);
        const refresh = refreshOf(spec.id);
        refresh();
        const dispose = () => {
          if (!reg.day.has(spec.id)) return;
          reg.day.delete(spec.id);
          if (!reg.day.size) reg.parts.delete(DAY_PART);
          try {
            mainWin()?.dispatchEvent(new CustomEvent("icor-context:refresh", { detail: { parts: true } }));
          } catch (e) {
            kitQuiet(e);
          }
        };
        plugin.register(dispose);
        return { refresh, dispose };
      }
    };
  }

  // kit/avatar.ts
  var IMAGE_FIELD = "image";
  var AVATAR_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp", "avif", "svg", "bmp"];
  var AVATAR_SHAPES = { person: "round", company: "square" };
  var asWritten = (t) => {
    try {
      return decodeURI(t);
    } catch {
      return t;
    }
  };
  function imageLinkOf(value) {
    const v = Array.isArray(value) ? value.find((x) => typeof x === "string" && !!x.trim()) : value;
    if (typeof v !== "string") return null;
    let s = v.trim();
    if (!s) return null;
    const wiki = /^!?\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/.exec(s);
    const md = /^!?\[[^\]]*\]\(<?([^)>]+)>?\)$/.exec(s);
    if (wiki) s = (wiki[1] ?? "").trim();
    else if (md) s = asWritten((md[1] ?? "").trim());
    if (/^[a-z]+:\/\//i.test(s)) return null;
    const ext = /\.([a-z0-9]+)$/i.exec(s)?.[1]?.toLowerCase();
    return ext && AVATAR_EXTENSIONS.includes(ext) ? s : null;
  }
  function avatarShapeIn(schema, type) {
    for (let t = type ?? void 0, depth = 0; t && depth < 10; depth++) {
      const own = AVATAR_SHAPES[t];
      if (own) return own;
      t = schema.types?.[t]?.extends;
    }
    return null;
  }
  function avatarRadius(size) {
    const at = { 16: 4, 20: 5, 24: 6, 28: 7, 40: 10 };
    return at[size] ?? Math.max(3, Math.round(size / 4));
  }
  function avatarFile(app, file) {
    if (!file?.path) return null;
    const a = app;
    const link2 = imageLinkOf(a.metadataCache?.getFileCache?.(file)?.frontmatter?.[IMAGE_FIELD]);
    if (!link2) return null;
    const f = a.metadataCache?.getFirstLinkpathDest?.(link2, file.path) ?? null;
    const ext = (f?.extension ?? /\.([a-z0-9]+)$/i.exec(f?.path ?? "")?.[1] ?? "").toLowerCase();
    return f && AVATAR_EXTENSIONS.includes(ext) ? f : null;
  }
  function avatarSrc(app, file) {
    const f = avatarFile(app, file);
    return f ? app.vault?.getResourcePath?.(f) ?? null : null;
  }

  // kit/nav.ts
  var NAV_VIEW_TYPE = "icor-app-nav";
  var NAV_CHANGED = "icor:nav-changed";
  var STATES = ["working", "needs-you", "stopped"];
  var DOTS = ["filled", "ring", "marker"];
  var SESSION_STATES = ["working", "needs-you", "stopped", "failed"];
  var NAV_KIND = { main: "main", nested: "nested", room: "room" };
  var KINDS = Object.values(NAV_KIND);
  var isObj = (x) => !!x && typeof x === "object";
  var optStr = (x) => x === void 0 || x === null || typeof x === "string";
  var optIn = (x, list2) => x === void 0 || x === null || typeof x === "string" && list2.includes(x);
  var optList = (x, ok) => x === void 0 || x === null || Array.isArray(x) && x.every(ok);
  function navMatchOk(x) {
    return isObj(x) && typeof x.viewType === "string" && !!x.viewType && isObj(x.state) && Object.values(x.state).every((v) => v === null || typeof v === "string");
  }
  function navSessionOk(x) {
    return isObj(x) && typeof x.id === "string" && !!x.id && typeof x.name === "string" && typeof x.open === "function" && typeof x.kind === "string" && KINDS.includes(x.kind) && optIn(x.state, SESSION_STATES) && (x.updatedAt === void 0 || x.updatedAt === null || typeof x.updatedAt === "number" && Number.isFinite(x.updatedAt)) && optList(x.bots, (b) => typeof b === "string") && (x.match === void 0 || x.match === null || navMatchOk(x.match));
  }
  function navChildOk(x) {
    return isObj(x) && typeof x.id === "string" && !!x.id && typeof x.label === "string" && typeof x.open === "function" && optStr(x.face) && optStr(x.faceIcon) && optStr(x.faceSrc) && optStr(x.icon) && optIn(x.state, STATES) && optList(x.sessions, navSessionOk);
  }
  function navItemOk(x) {
    if (!isObj(x) || typeof x.open !== "function") return false;
    if (!optStr(x.meta) || !optStr(x.metaLabel) || !optIn(x.state, STATES) || !optIn(x.dot, DOTS)) return false;
    if (x.children !== void 0 && x.children !== null && (!Array.isArray(x.children) || !x.children.every(navChildOk))) return false;
    if (!optList(x.rooms, navSessionOk)) return false;
    return true;
  }
  function navItemOf(app, pluginId, place) {
    try {
      const plugins = isObj(app) && isObj(app.plugins) ? app.plugins : null;
      const all = plugins && isObj(plugins.plugins) ? plugins.plugins : null;
      const p = all ? all[pluginId] : null;
      const api = isObj(p) && isObj(p.api) ? p.api : null;
      if (!api || typeof api.navItem !== "function") return null;
      const item = api.navItem(place);
      return navItemOk(item) ? item : null;
    } catch {
      return null;
    }
  }
  function navChanged(app, pluginId) {
    try {
      const ws = isObj(app) && isObj(app.workspace) ? app.workspace : null;
      if (ws && typeof ws.trigger === "function") ws.trigger(NAV_CHANGED, pluginId);
    } catch (e) {
      kitQuiet(e);
    }
  }
  function appNavOpen(app) {
    try {
      const ws = isObj(app) && isObj(app.workspace) ? app.workspace : null;
      return !!ws && typeof ws.getLeavesOfType === "function" && ws.getLeavesOfType(NAV_VIEW_TYPE).length > 0;
    } catch {
      return false;
    }
  }
  var NAV_SESSIONS_SHOWN = 5;
  function navSessionsOrdered(list2) {
    const at = (s) => typeof s.updatedAt === "number" && Number.isFinite(s.updatedAt) ? s.updatedAt : -Infinity;
    const src = list2 ?? [];
    return [...src].sort((a, b) => {
      const ma = a.kind === "main" ? 0 : 1, mb = b.kind === "main" ? 0 : 1;
      if (ma !== mb) return ma - mb;
      const d = at(b) - at(a);
      if (d) return d > 0 ? 1 : -1;
      return String(a.name).localeCompare(String(b.name));
    });
  }
  function navSessionsShown(list2, o = {}) {
    const max = typeof o.max === "number" && o.max >= 0 ? o.max : NAV_SESSIONS_SHOWN;
    const keep = new Set((o.keep ?? []).filter((k) => typeof k === "string"));
    const shown3 = [], more = [];
    let others = 0;
    for (const s of navSessionsOrdered(list2)) {
      if (s.kind === "main") {
        shown3.push(s);
        continue;
      }
      if (others < max) {
        shown3.push(s);
        others += 1;
        continue;
      }
      (keep.has(s.id) ? shown3 : more).push(s);
    }
    return { shown: shown3, more };
  }
  function navMarkerSession(item) {
    if (!item) return null;
    for (const c of Array.isArray(item.children) ? item.children : []) {
      for (const s of navSessionsOrdered(c.sessions)) if (s.state === "needs-you") return s.id;
    }
    for (const r of navSessionsOrdered(item.rooms)) if (r.state === "needs-you") return r.id;
    return null;
  }
  function navSessionMatches(s, viewType, state) {
    const m = s && s.match;
    if (!m || m.viewType !== viewType) return false;
    const st = isObj(state) ? state : {};
    for (const [k, v] of Object.entries(m.state)) {
      const have = st[k];
      if (v === null ? have !== void 0 && have !== null && have !== "" : have !== v) return false;
    }
    return true;
  }
  function navSessionOf(item, viewType, state) {
    if (!item || !viewType) return null;
    for (const c of Array.isArray(item.children) ? item.children : []) {
      for (const s of Array.isArray(c.sessions) ? c.sessions : []) if (navSessionMatches(s, viewType, state)) return { child: c.id, session: s.id };
    }
    for (const r of Array.isArray(item.rooms) ? item.rooms : []) if (navSessionMatches(r, viewType, state)) return { child: null, session: r.id };
    return null;
  }
  function navStateOfAll(states) {
    let working = false;
    for (const s of states) {
      if (s === "needs-you") return "needs-you";
      if (s === "working") working = true;
    }
    return working ? "working" : null;
  }

  // kit/fresh.ts
  var SMALL_WORDS = /* @__PURE__ */ new Set([
    "a",
    "an",
    "the",
    "and",
    "or",
    "but",
    "nor",
    "so",
    "to",
    "of",
    "in",
    "on",
    "at",
    "for",
    "with",
    "about",
    "from",
    "by",
    "as",
    "into",
    "onto",
    "over",
    "under",
    "after",
    "before",
    "between",
    "through",
    "without",
    "than",
    "then",
    "if",
    "via",
    "per",
    "vs",
    "my",
    "your",
    "our",
    "his",
    "her",
    "their",
    "its",
    "this",
    "that",
    "these",
    "those",
    "is",
    "are",
    "was",
    "were",
    "be",
    "der",
    "die",
    "das",
    "den",
    "dem",
    "des",
    "ein",
    "eine",
    "einen",
    "einem",
    "einer",
    "und",
    "oder",
    "mit",
    "im",
    "am",
    "zu",
    "zum",
    "zur",
    "von",
    "vom",
    "für",
    "fur",
    "auf",
    "über",
    "uber",
    "nach",
    "vor",
    "bei",
    "aus",
    "mein",
    "meine"
  ]);
  function slugify(title, maxWords = 6, maxLength = 60) {
    const words = String(title ?? "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/).filter(Boolean);
    const out = [];
    for (const w of words) {
      if (out.length >= maxWords) break;
      if (!out.length && w.length > maxLength) {
        out.push(w.slice(0, maxLength));
        break;
      }
      if (out.length && out.join("-").length + 1 + w.length > maxLength) break;
      out.push(w);
    }
    while (out.length > 1 && SMALL_WORDS.has(out.at(-1) ?? "")) out.pop();
    return out.join("-");
  }
  function safeName(title) {
    return String(title ?? "").replace(/[[\]#^|\\/:*?"<>]/g, " ").replace(/\s+/g, " ").trim().replace(/^[.\s]+|[.\s]+$/g, "");
  }
  function untitledName(noun, taken) {
    const base = `Untitled ${String(noun || "note").toLowerCase()}`;
    if (!taken(base)) return base;
    for (let n = 2; ; n++) if (!taken(`${base} ${n}`)) return `${base} ${n}`;
  }
  function untitledDated(day, taken) {
    const base = `${day}_untitled`;
    if (!taken(base)) return base;
    for (let n = 2; ; n++) if (!taken(`${base}-${n}`)) return `${base}-${n}`;
  }
  var TEMP_PLAIN = /^Untitled [a-z]+(?: [a-z]+)?(?: \d+)?$/;
  var TEMP_DATED = /^\d{4}-\d{2}-\d{2}_untitled(?:-\d+)?$/;
  var isTemporaryName = (basename) => TEMP_PLAIN.test(basename) || TEMP_DATED.test(basename);
  var nounOfTemporary = (basename) => TEMP_PLAIN.test(basename) ? basename.replace(/^Untitled /, "").replace(/ \d+$/, "") : null;
  var datedName = (day, title) => `${day}_${slugify(title) || "untitled"}`;
  function hashText(text) {
    let h = 2166136261;
    const s = String(text ?? "");
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return `${s.length.toString(36)}-${h.toString(36)}`;
  }
  var FRESH_MAX_AGE = 7 * 24 * 3600 * 1e3;
  function freshPrune(list2, now = Date.now()) {
    const out = [];
    for (const e of Array.isArray(list2) ? list2 : []) {
      const x = e;
      if (!x || typeof x.path !== "string" || typeof x.hash !== "string" || typeof x.ctime !== "number" || typeof x.at !== "number") continue;
      if (now - x.at > FRESH_MAX_AGE || out.some((y) => y.path === x.path)) continue;
      out.push(x);
    }
    return out;
  }
  function isUntouched(entry, now) {
    if (!entry || entry.path !== now.path || entry.ctime !== now.ctime) return false;
    const base = now.basename ?? (now.path.split("/").pop() ?? "").replace(/\.[^.]+$/, "");
    return isTemporaryName(base) && hashText(now.text) === entry.hash;
  }
  function takenName(names, name, self) {
    const want = name.trim().toLowerCase();
    if (!want) return null;
    for (const n of names) if (n !== self && n.toLowerCase() === want) return n;
    return null;
  }
  var MOST_USED_FALLBACK = ["journal", "note", "project"];
  function mostUsedTypes(events, allowed, now = Date.now(), n = 3, fallback = MOST_USED_FALLBACK) {
    const count = /* @__PURE__ */ new Map();
    for (const e of Array.isArray(events) ? events : []) {
      const x = e;
      if (!x || typeof x.type !== "string" || typeof x.t !== "number" || now - x.t > 30 * 864e5 || !allowed.includes(x.type)) continue;
      const have = count.get(x.type) ?? { c: 0, last: 0 };
      count.set(x.type, { c: have.c + 1, last: Math.max(have.last, x.t) });
    }
    const out = [...count.entries()].sort((a, b) => b[1].c - a[1].c || b[1].last - a[1].last).map(([t]) => t).slice(0, n);
    for (const t of [...fallback, ...allowed]) {
      if (out.length >= n) break;
      if (allowed.includes(t) && !out.includes(t)) out.push(t);
    }
    return out;
  }
  var madeEventsAfter = (events, type, now = Date.now()) => [...(Array.isArray(events) ? events : []).filter((e) => e && typeof e.type === "string" && now - e.t <= 30 * 864e5), { type, t: now }].slice(-200);
  var NOT_ASKED = /* @__PURE__ */ new Set(["type", "date", "created", "name", "title", "tags"]);
  function quickFieldsOf(spec) {
    const out = [];
    for (const f of [...spec?.required ?? [], ...spec?.quick ?? []]) if (!NOT_ASKED.has(f) && !out.includes(f)) out.push(f);
    return out;
  }
  function closedDefaults(spec) {
    const out = {};
    for (const f of spec?.required ?? []) {
      const v = spec?.values?.[f];
      if (v && v[0] && !NOT_ASKED.has(f)) out[f] = v[0];
    }
    return out;
  }
  var emptyValue = (v) => v === void 0 || v === null || typeof v === "string" && !v.trim() || Array.isArray(v) && !v.filter((x) => x !== null && String(x).trim()).length;
  function optionalNow(spec, field, fm) {
    const when = spec?.optional_when?.[field];
    if (!when) return false;
    return Object.entries(when).some(([k, vals]) => {
      const v = fm[k];
      return vals.includes(typeof v === "string" ? v.trim() : typeof v === "number" || typeof v === "boolean" ? String(v) : "");
    });
  }
  var CONNECT_FIELDS = ["projects", "key_elements", "topics"];
  var MUST_CONNECT = ["note", "document"];
  function nudgeOf(type, spec, fm, started, label = (_f, to) => to) {
    if (!started || !spec) return null;
    if (MUST_CONNECT.includes(type)) {
      const have = CONNECT_FIELDS.filter((f) => spec.links?.[f]);
      if (have.length && have.every((f) => emptyValue(fm[f]))) return { field: have[0] ?? "", text: "Connect it to a project, Key Element or topic" };
    }
    for (const f of spec.required ?? []) {
      if (NOT_ASKED.has(f) || !emptyValue(fm[f]) || optionalNow(spec, f, fm)) continue;
      const link2 = spec.links?.[f];
      if (link2) return { field: f, text: `Which ${label(f, link2.to).toLowerCase()} does it serve?` };
    }
    return null;
  }
  function freshHints(vim, first = "start writing") {
    return vim ? [["↵", first], ["⇥", "properties"]] : [["↵", first], ["⇥", "properties"], ["esc", "discard"]];
  }
  var keyOf = (owner) => `icor-fresh:${owner}`;
  var showsPath = (app, path) => {
    let hit = false;
    app.workspace.iterateAllLeaves((l) => {
      const st = l?.getViewState?.();
      const tab = st?.type === "markdown" || st?.type === "canvas";
      if (l?.view?.file?.path === path || tab && st?.state?.file === path) hit = true;
    });
    return hit;
  };
  var vimOn = (app) => !!app.vault.getConfig?.("vimMode");
  function freshNotes(host, opts) {
    const app = host.app;
    const reg = (ref) => host.registerEvent(ref);
    const key = keyOf(opts.owner);
    const load = () => {
      let raw = null;
      try {
        raw = app.loadLocalStorage?.(key);
      } catch {
        raw = null;
      }
      if (typeof raw === "string") {
        try {
          raw = JSON.parse(raw);
        } catch {
          raw = [];
        }
      }
      return freshPrune(raw);
    };
    const save = (list2) => {
      try {
        app.saveLocalStorage?.(key, list2.length ? list2 : null);
      } catch (e) {
        kitQuiet(e);
      }
    };
    const get = (path) => load().find((e) => e.path === path) ?? null;
    const forget = (path) => {
      const l = load();
      const n = l.filter((e) => e.path !== path);
      if (n.length !== l.length) save(n);
    };
    const seen = /* @__PURE__ */ new Set();
    const madeNow = /* @__PURE__ */ new Set();
    let started = false;
    const mark = (path, patch) => {
      if (patch.shown) seen.add(path);
      save(load().map((e) => e.path === path ? { ...e, ...patch } : e));
    };
    const fileAt2 = (path) => {
      const f = app.vault.getAbstractFileByPath(path);
      return f && f.extension ? f : null;
    };
    const untouched = async (path) => {
      const e = get(path), f = fileAt2(path);
      if (!e || !f) return false;
      const text = await app.vault.read(f);
      return isUntouched(e, { path: f.path, ctime: f.stat.ctime, text, basename: f.basename });
    };
    const trashing = /* @__PURE__ */ new Set();
    const discard = async (path) => {
      if (trashing.has(path)) return false;
      trashing.add(path);
      try {
        if (!await untouched(path)) {
          forget(path);
          return false;
        }
        const f = fileAt2(path);
        forget(path);
        if (!f) return false;
        await app.fileManager.trashFile(f);
        opts.onTrashed?.(path);
        return true;
      } finally {
        trashing.delete(path);
      }
    };
    const sweep = async () => {
      const gone = [];
      for (const e of load()) {
        if (!started && !madeNow.has(e.path)) continue;
        if (showsPath(app, e.path)) {
          if (!e.shown) mark(e.path, { shown: true });
          continue;
        }
        if (!fileAt2(e.path)) {
          forget(e.path);
          continue;
        }
        if (e.shown && await discard(e.path)) gone.push(e.path);
      }
      return gone;
    };
    reg(app.vault.on("modify", (f) => {
      const e = get(f.path);
      if (!e) return;
      void app.vault.read(f).then((text) => {
        if (hashText(text) !== e.hash) forget(f.path);
      });
    }));
    reg(app.vault.on("rename", (f, old) => {
      if (!get(old)) return;
      forget(old);
      void opts.onRenamed?.(f, old);
    }));
    reg(app.vault.on("delete", (f) => forget(f.path)));
    let timer = null;
    const later = () => {
      if (timer) window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        timer = null;
        void sweep();
      }, 250);
    };
    reg(app.workspace.on("layout-change", later));
    reg(app.workspace.on("file-open", later));
    host.register(() => {
      if (timer) window.clearTimeout(timer);
    });
    const syncOn = () => {
      try {
        return !!app.internalPlugins?.getPluginById?.("sync")?.enabled;
      } catch {
        return true;
      }
    };
    app.workspace.onLayoutReady(() => {
      window.setTimeout(() => {
        for (const e of load()) if (!e.shown && Date.now() - e.at > 2e3) mark(e.path, { shown: true });
        started = true;
        void sweep();
      }, syncOn() ? 6e4 : 1500);
    });
    const live = /* @__PURE__ */ new Set();
    host.register(() => {
      for (const d of [...live]) d();
    });
    const remember = (file, text) => {
      madeNow.add(file.path);
      const all = load();
      const prev = all.find((e) => e.path === file.path);
      const list2 = all.filter((e) => e.path !== file.path);
      const shown3 = !!prev?.shown || seen.has(file.path) || showsPath(app, file.path);
      list2.push({ path: file.path, ctime: file.stat.ctime, hash: hashText(text), at: prev?.at ?? Date.now(), ...shown3 ? { shown: shown3 } : {} });
      save(list2);
    };
    const open = async (file, o = {}) => {
      const ws = app.workspace;
      const before = ws.getMostRecentLeaf?.() ?? ws.activeLeaf ?? null;
      const prevActive = ws.activeLeaf ?? before;
      const emptyHere = !!before && before.view?.getViewType?.() === "empty";
      const where = o.where ?? "auto";
      const leaf = where === "here" || where === "auto" && emptyHere ? before ?? ws.getLeaf(false) : ws.getLeaf("tab");
      const wasEmpty = leaf === before && emptyHere;
      const prevState = leaf === before && !emptyHere ? leaf.getViewState() : null;
      const newTab = leaf !== before;
      await leaf.openFile(file, { active: true, state: { mode: "source" } });
      ws.setActiveLeaf(leaf, { focus: true });
      mark(file.path, { shown: true });
      const view = leaf.view;
      const root = view?.containerEl;
      if (!root) return leaf;
      const doc = docOf(root);
      const win = doc.defaultView ?? window;
      const vim = vimOn(app);
      root.classList.add("ik-fresh");
      const temp = file.basename;
      const startPath = file.path;
      const titleEl = () => {
        if (o.title && typeof o.title === "object") return root.querySelector(o.title.selector);
        if (o.title === "none") return null;
        const inline = root.querySelector(".inline-title");
        if (inline && inline.offsetParent !== null) return inline;
        return root.querySelector(".view-header-title");
      };
      const focusTitle = () => {
        const title = titleEl();
        if (!title) return;
        title.focus();
        const sel = doc.getSelection();
        if (sel && title.textContent) {
          const r = doc.createRange();
          r.selectNodeContents(title);
          sel.removeAllRanges();
          sel.addRange(r);
        }
      };
      focusTitle();
      for (const ms of [60, 180, 400]) {
        win.setTimeout(() => {
          const a = doc.activeElement;
          if (a && root.contains(a) && a.closest(".cm-content") && nothingTyped()) focusTitle();
        }, ms);
      }
      const sizer = root.querySelector(".cm-sizer") ?? root.querySelector(".view-content");
      let hints = null;
      if (sizer) {
        const box = newEl(doc, "div");
        box.className = "ik-fresh-hints";
        const text = sizer.querySelector(":scope > .cm-contentContainer");
        if (text) text.insertAdjacentElement("afterend", box);
        else sizer.appendChild(box);
        hints = keyHints(box, { hints: freshHints(vim, o.first) });
      }
      let exists = null;
      let existing = null;
      let scoped = null;
      const openExisting = () => {
        if (existing) void ws.getLeaf("tab").openFile(existing);
      };
      let scopeOf = null;
      const unscope = () => {
        if (scoped) {
          scopeOf?.unregister?.(scoped);
          scoped = null;
        }
      };
      const refs = [];
      let over = false;
      const done = () => {
        if (over) return;
        over = true;
        live.delete(done);
        root.classList.remove("ik-fresh");
        hints?.parentElement?.remove();
        hints = null;
        exists?.remove();
        existing = null;
        root.removeEventListener("keydown", onKey, true);
        root.removeEventListener("blur", onBlur, true);
        root.removeEventListener("input", onInput, true);
        for (const r of refs) {
          ws.offref?.(r);
          app.vault.offref?.(r);
        }
        refs.length = 0;
        unscope();
      };
      const nothingTyped = () => {
        const e = get(file.path);
        if (!e || leaf.view?.file?.path !== file.path) return false;
        const t = titleEl();
        if (t && t.textContent !== temp && (t.textContent ?? "").trim() !== "") return false;
        const ed = leaf.view?.editor;
        if (ed && typeof ed.getValue === "function" && hashText(ed.getValue()) !== e.hash) return false;
        return true;
      };
      const taken = (typed) => {
        const name = safeName(typed);
        if (!name || name.toLowerCase() === temp.toLowerCase()) return null;
        const folder = file.parent;
        const siblings = (folder?.children ?? []).filter((c) => c.extension === file.extension && c.path !== file.path);
        const hit = takenName(siblings.map((s) => s.basename), name);
        return hit ? siblings.find((s) => s.basename === hit) ?? null : null;
      };
      const refuse = (t, other, typed) => {
        t.textContent = temp;
        void app.vault.process(file, (md) => {
          const m = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/.exec(md);
          const head = m ? m[0] : "";
          const body = md.slice(head.length);
          return `${head}${typed.trim()}
${body}`;
        });
        exists?.remove();
        exists = newEl(doc, "div");
        exists.className = "ik-fresh-exists";
        const what = o.noun ?? "note";
        exists.textContent = `A ${what} called ${other.basename} exists · `;
        const k = newEl(doc, "span");
        k.className = "ik-key ik-key--quiet";
        k.textContent = "⌘↵";
        exists.appendChild(k);
        exists.appendChild(doc.createTextNode(" open it"));
        t.insertAdjacentElement("afterend", exists);
        existing = other;
        exists.setAttribute("role", "button");
        exists.tabIndex = 0;
        exists.addEventListener("click", openExisting);
        const sc = view?.scope ?? app.scope;
        if (!scoped && sc?.register) {
          scopeOf = sc;
          scoped = sc.register(["Mod"], "Enter", () => {
            if (!existing) return true;
            openExisting();
            return false;
          });
        }
      };
      const onKey = (ev) => {
        const t = titleEl();
        const tgt = ev.target instanceof Element ? ev.target : null;
        const fromTitle = !!t && !!tgt && (tgt === t || t.contains(tgt));
        const fromBody = !!tgt?.closest(".cm-content") && !tgt.closest(".metadata-container") && !!leaf.view?.editor;
        const noCards = !!leaf.view?.editor || !root.querySelector(".canvas-node");
        if (ev.key === "Escape" && o.esc !== false && !vim && (fromTitle || fromBody) && noCards && nothingTyped()) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          done();
          void (async () => {
            if (wasEmpty || !prevState) {
              if (newTab || wasEmpty) leaf.detach();
            } else await leaf.setViewState(prevState);
            await discard(file.path);
            if (prevActive && prevActive !== leaf && prevActive.parent) ws.setActiveLeaf(prevActive, { focus: true });
          })();
          return;
        }
        if (ev.key === "Enter" && !ev.isComposing && t && ev.target === t && o.guardName !== false) {
          const typed = t.textContent ?? "";
          const other = taken(typed);
          if (other) {
            ev.preventDefault();
            ev.stopImmediatePropagation();
            refuse(t, other, typed);
            const ed = leaf.view?.editor;
            if (ed) {
              ed.focus();
              ed.setCursor({ line: ed.lastLine(), ch: 0 });
            }
          }
        }
      };
      const onBlur = (ev) => {
        const t = titleEl();
        if (!t || ev.target !== t || o.guardName === false) return;
        const typed = t.textContent ?? "";
        const other = taken(typed);
        if (other) {
          ev.stopImmediatePropagation();
          refuse(t, other, typed);
        }
      };
      const onInput = () => {
        if (hints && !nothingTyped()) {
          hints.parentElement?.remove();
          hints = null;
        }
      };
      root.addEventListener("keydown", onKey, true);
      root.addEventListener("blur", onBlur, true);
      root.addEventListener("input", onInput, true);
      refs.push(ws.on("editor-change", (_ed, info2) => {
        if (info2?.file?.path === file.path && hints) {
          hints.parentElement?.remove();
          hints = null;
        }
      }));
      refs.push(ws.on("file-open", (f) => {
        if (ws.activeLeaf === leaf && f?.path !== file.path) done();
      }));
      refs.push(ws.on("layout-change", () => {
        if (!root.isConnected || leaf.view?.file?.path !== file.path) done();
      }));
      refs.push(app.vault.on("rename", (_f, old) => {
        if (old === startPath) {
          exists?.remove();
          done();
        }
      }));
      live.add(done);
      return leaf;
    };
    return { remember, forget, isFresh: (p) => !!get(p), entries: load, open, sweep, discard };
  }

  // kit/update-guard.ts
  var GUARD_KEY = "icorUpdateGuard";
  var GUARD_OWN_KEY = "icorUpdateGuardData";
  var isPlain = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  var BACKUP_ROOT = ".icor-for-life/backups";
  function compareVersions(a, b) {
    const split = (v) => {
      const s = String(v ?? "").trim().replace(/^v/i, "").replace(/\+.*$/, "");
      const dash = s.indexOf("-");
      const main = dash < 0 ? s : s.slice(0, dash), pre = dash < 0 ? "" : s.slice(dash + 1);
      return { nums: main.split(".").map((n) => parseInt(n, 10) || 0), pre: pre ? pre.split(".") : [] };
    };
    const x = split(a), y = split(b);
    for (let i = 0; i < Math.max(x.nums.length, y.nums.length, 3); i++) {
      const d = (x.nums[i] ?? 0) - (y.nums[i] ?? 0);
      if (d) return d < 0 ? -1 : 1;
    }
    if (!x.pre.length && !y.pre.length) return 0;
    if (!x.pre.length) return 1;
    if (!y.pre.length) return -1;
    for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
      const p = x.pre[i], q = y.pre[i];
      if (p === void 0) return -1;
      if (q === void 0) return 1;
      const pn = /^\d+$/.test(p), qn = /^\d+$/.test(q);
      if (pn && qn) {
        const d = Number(p) - Number(q);
        if (d) return d < 0 ? -1 : 1;
        continue;
      }
      if (pn !== qn) return pn ? -1 : 1;
      if (p !== q) return p < q ? -1 : 1;
    }
    return 0;
  }
  var versionKey = (v) => {
    const s = String(v ?? "").trim().replace(/^v/i, "").replace(/\+.*$/, "");
    const dash = s.indexOf("-");
    const nums = (dash < 0 ? s : s.slice(0, dash)).split(".").map((n) => parseInt(n, 10) || 0);
    while (nums.length < 3) nums.push(0);
    return `${nums.join(".")}${dash < 0 ? "" : s.slice(dash)}`;
  };
  var doneHas = (done, v) => Object.keys(done).some((k) => versionKey(k) === versionKey(v));
  function pendingChanges(changes, last, current, done = {}) {
    return changes.filter((c) => c && typeof c.version === "string" && compareVersions(c.version, last) > 0 && compareVersions(c.version, current) <= 0 && !doneHas(done, c.version)).sort((a, b) => compareVersions(a.version, b.version));
  }
  function ownData(data) {
    if (!isPlain(data) || !Object.prototype.hasOwnProperty.call(data, GUARD_KEY)) return data;
    const { [GUARD_KEY]: _g, ...own } = data;
    void _g;
    const keys = Object.keys(own);
    if (keys.length === 1 && keys[0] === GUARD_OWN_KEY) return own[GUARD_OWN_KEY];
    return keys.length ? own : null;
  }
  function withRecord(own, state) {
    if (isPlain(own) && !(state && Object.prototype.hasOwnProperty.call(own, GUARD_OWN_KEY))) {
      const { [GUARD_KEY]: _g, ...rest } = own;
      void _g;
      return state ? { ...rest, [GUARD_KEY]: state } : rest;
    }
    if (!state) return own;
    if (own === null || own === void 0) return { [GUARD_KEY]: state };
    return { [GUARD_KEY]: state, [GUARD_OWN_KEY]: own };
  }
  function readState(data) {
    const s = data && typeof data === "object" ? data[GUARD_KEY] : null;
    if (!s || typeof s !== "object") return null;
    const o = s;
    const last = o.lastRunVersion;
    if (typeof last !== "string" || !last) return null;
    const done = {};
    if (o.done && typeof o.done === "object") {
      for (const [k, v] of Object.entries(o.done)) if (typeof v === "string") done[k] = v;
    }
    const r = o.running;
    const running = r && typeof r === "object" && typeof r.version === "string" ? { version: r.version, since: typeof r.since === "string" ? r.since : "" } : null;
    const backups = {};
    if (o.backups && typeof o.backups === "object") {
      for (const [k, v] of Object.entries(o.backups)) {
        const b = v;
        const first = b?.first;
        if (b && Array.isArray(b.paths) && b.paths.every((p) => typeof p === "string")) backups[k] = { paths: b.paths.map(String), print: typeof b.print === "string" ? b.print : "", ...typeof first === "string" ? { first } : {} };
      }
    }
    let applied = null;
    const a = o.applied;
    if (a && typeof a === "object" && typeof a.from === "string" && typeof a.to === "string" && Array.isArray(a.changes)) {
      const changes = [];
      for (const c of a.changes) {
        if (!c || typeof c.version !== "string") continue;
        const after = {};
        if (c.after && typeof c.after === "object") for (const [k, v] of Object.entries(c.after)) after[k] = typeof v === "number" ? v : null;
        changes.push({ version: c.version, title: typeof c.title === "string" ? c.title : "", backup: typeof c.backup === "string" ? c.backup : null, after, at: typeof c.at === "string" ? c.at : "" });
      }
      if (changes.length) applied = { from: a.from, to: a.to, changes };
    }
    const u = o.undoing;
    const undoing = u && typeof u === "object" ? { saved: typeof u.saved === "string" ? u.saved : null, since: typeof u.since === "string" ? u.since : "" } : null;
    return { lastRunVersion: last, done, running, backups, applied, undoing };
  }
  function guardDecision(data, current, changes, unreadable = false) {
    const stored = unreadable ? null : readState(data);
    const hadData = unreadable || !!data && typeof data === "object" && Object.keys(data).some((k) => k !== GUARD_KEY);
    if (!stored && !hadData) return { kind: "fresh", last: current, pending: [], state: { lastRunVersion: current, done: {}, running: null, backups: {}, applied: null, undoing: null } };
    const last = stored?.lastRunVersion ?? "0.0.0";
    const done = stored?.done ?? {};
    const keep = { running: stored?.running ?? null, backups: stored?.backups ?? {}, applied: stored?.applied ?? null, undoing: stored?.undoing ?? null };
    const pending = pendingChanges(changes, last, current, done);
    if (pending.length) return { kind: "breaking", last, pending, state: { lastRunVersion: last, done, ...keep } };
    const cmp = compareVersions(current, last);
    return { kind: cmp === 0 && stored ? "same" : cmp < 0 ? "downgrade" : "normal", last, pending: [], state: {
      lastRunVersion: current,
      done,
      running: null,
      backups: {},
      undoing: stored?.undoing ?? null,
      // undo is offered for the update that made the changes, not after a later one
      applied: stored?.applied && compareVersions(stored.applied.to, current) === 0 ? stored.applied : null
    } };
  }
  function ownBackupPath(pluginId, path) {
    const p = safeVaultPath(path, true);
    const dir = `${BACKUP_ROOT}/${String(pluginId).replace(/[^a-z0-9._-]/gi, "-")}/`;
    return p && p.startsWith(dir) && /\.zip$/i.test(p) && !p.slice(dir.length).includes("/") ? p : null;
  }
  var two = (n) => String(n).padStart(2, "0");
  var localDay = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  function backupPathFor(pluginId, version, day, n = 1) {
    const id = String(pluginId).replace(/[^a-z0-9._-]/gi, "-");
    const v = String(version).replace(/[^a-z0-9._-]/gi, "-");
    return `${BACKUP_ROOT}/${id}/${v}-${localDay(day)}${n > 1 ? `-${n}` : ""}.zip`;
  }
  function safeVaultPath(path, inBackups = false) {
    if (typeof path !== "string") return null;
    const p = path.replace(/\\/g, "/").replace(/\/{2,}/g, "/").replace(/^\.\//, "").replace(/\/$/, "");
    if (!p || p.startsWith("/") || /^[a-z]:/i.test(p) || p.split("/").some((s) => s === ".." || s === "." || s === "")) return null;
    const low = p.toLowerCase();
    if (!inBackups && (low === BACKUP_ROOT || low.startsWith(`${BACKUP_ROOT}/`))) return null;
    return p;
  }
  var CRC = null;
  function crc32(bytes) {
    if (!CRC) {
      CRC = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c2 = i;
        for (let k = 0; k < 8; k++) c2 = c2 & 1 ? 3988292384 ^ c2 >>> 1 : c2 >>> 1;
        CRC[i] = c2 >>> 0;
      }
    }
    let c = 4294967295;
    for (const b of bytes) c = (CRC[(c ^ b) & 255] ?? 0) ^ c >>> 8;
    return (c ^ 4294967295) >>> 0;
  }
  var utf8 = (s) => new TextEncoder().encode(s);
  function zipStore(files) {
    if (files.length > 65535) throw new Error(`a backup of ${files.length} files is more than one zip holds`);
    const parts = [], central = [];
    let offset = 0;
    for (const f of files) {
      const name = utf8(f.name), data = f.data, crc = crc32(data), d = f.date ?? /* @__PURE__ */ new Date();
      const time = (d.getHours() & 31) << 11 | (d.getMinutes() & 63) << 5 | Math.floor(d.getSeconds() / 2) & 31;
      const date = (Math.max(1980, d.getFullYear()) - 1980 & 127) << 9 | (d.getMonth() + 1 & 15) << 5 | d.getDate() & 31;
      const local = new Uint8Array(30 + name.length), lv = new DataView(local.buffer);
      lv.setUint32(0, 67324752, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 2048, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, time, true);
      lv.setUint16(12, date, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, name.length, true);
      lv.setUint16(28, 0, true);
      local.set(name, 30);
      const cen = new Uint8Array(46 + name.length), cv = new DataView(cen.buffer);
      cv.setUint32(0, 33639248, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 2048, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, time, true);
      cv.setUint16(14, date, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true);
      cv.setUint32(42, offset, true);
      cen.set(name, 46);
      parts.push(local, data);
      central.push(cen);
      offset += local.length + data.length;
      if (offset > 4294967295) throw new Error("a backup of more than 4 GiB is more than one zip holds");
    }
    const size = central.reduce((n, c) => n + c.length, 0);
    if (offset + size > 4294967295) throw new Error("a backup of more than 4 GiB is more than one zip holds");
    const end = new Uint8Array(22), ev = new DataView(end.buffer);
    ev.setUint32(0, 101010256, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, size, true);
    ev.setUint32(16, offset, true);
    const out = new Uint8Array(offset + size + 22);
    let at = 0;
    for (const p of [...parts, ...central, end]) {
      out.set(p, at);
      at += p.length;
    }
    return out;
  }
  function unzipStore(zip) {
    const v = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
    let end = -1;
    for (let i = zip.length - 22; i >= Math.max(0, zip.length - 22 - 65535); i--) if (v.getUint32(i, true) === 101010256) {
      end = i;
      break;
    }
    if (end < 0) throw new Error("not a zip");
    const count = v.getUint16(end + 10, true);
    let at = v.getUint32(end + 16, true);
    const out = [];
    const dec = new TextDecoder();
    for (let k = 0; k < count; k++) {
      if (v.getUint32(at, true) !== 33639248) throw new Error("a damaged zip");
      const method = v.getUint16(at + 10, true), crc = v.getUint32(at + 16, true), size = v.getUint32(at + 20, true), raw = v.getUint32(at + 24, true);
      const nl = v.getUint16(at + 28, true), xl = v.getUint16(at + 30, true), cl = v.getUint16(at + 32, true), off = v.getUint32(at + 42, true);
      const name = dec.decode(zip.subarray(at + 46, at + 46 + nl));
      if (method !== 0 || size !== raw) throw new Error(`${name} in the backup is compressed; only the guard's own backups can be put back`);
      if (v.getUint32(off, true) !== 67324752) throw new Error("a damaged zip");
      const start = off + 30 + v.getUint16(off + 26, true) + v.getUint16(off + 28, true);
      const data = zip.slice(start, start + size);
      if (data.length !== size || crc32(data) !== crc) throw new Error(`${name} in the backup is damaged`);
      out.push({ name, data });
      at += 46 + nl + xl + cl;
    }
    return out;
  }
  var releaseNotesUrl = (pluginId, version) => `https://github.com/myICOR/${pluginId}/releases/tag/${version}`;
  function guardHeading(name, change) {
    const t = String(change.title ?? "").trim().replace(/^changes\s+/i, "");
    return `${name} ${change.version} changes ${t || "how it works"}`;
  }
  var GUARDS = /* @__PURE__ */ new Map();
  var bus = () => {
    const w = kitHome();
    const b = w.icorUpdateGuard ??= {};
    b.chain ??= Promise.resolve();
    b.running ??= {};
    return b;
  };
  var sleep = (ms) => new Promise((r) => {
    const w = mainWin();
    if (w) w.setTimeout(r, ms);
    else r();
  });
  var errText = (e) => e instanceof Error ? e.message : String(e);
  var mainDoc = () => {
    const w = mainWin();
    return w?.activeDocument ?? w?.document;
  };
  var UpdateGuardImpl = class {
    constructor(plugin, o) {
      this.plugin = plugin;
      this.o = o;
      const seen = /* @__PURE__ */ new Set();
      for (const c of o.changes ?? []) {
        const k = versionKey(c.version);
        if (seen.has(k)) throw new Error(`ICOR kit update guard: two breaking changes for ${c.version}; one change per version`);
        seen.add(k);
      }
    }
    plugin;
    o;
    kind = null;
    pending = [];
    state = null;
    interrupted = null;
    deferred = false;
    checked = false;
    openNow = false;
    busy = false;
    badgeRef = null;
    /** what the plugin last saved (or loaded), whatever it is (kit 1.12.2: a plain object, nothing, or an array or text):
     *  every write, the plugin's and the guard's, is the whole of it with the guard's record beside it (withRecord),
     *  started in the order they were asked for; so the guard never writes back older settings */
    own = null;
    /** the plugin saved since this start: data.json that could not be read may be written over from then on */
    saved = false;
    saves = 0;
    /** while check() reads what ran last: settles once the record is known (or reading failed) */
    deciding = null;
    raw = null;
    /** the plugin's own loadData, unwrapped: the guard reads its record through it */
    rawLoad = null;
    get name() {
      return this.o.name || this.plugin.manifest.name;
    }
    get version() {
      return String(this.plugin.manifest.version ?? "0.0.0");
    }
    get waiting() {
      return this.pending.length > 0;
    }
    get blocking() {
      return this.pending.some((c) => !c.compatible);
    }
    now() {
      return this.o.now ? this.o.now() : /* @__PURE__ */ new Date();
    }
    /** data.json is written by one writer: one write at a time, and what is asked for while one runs is folded into one
     *  more write, made with what is newest when it starts (the plugin's last settings and the guard's record). So no two
     *  writes overlap, and the last write to finish is always the newest. An idle write starts at once, as before. */
    writing = false;
    again = null;
    /** data.json could not be read: nothing is written over it until the plugin saves settings of its own */
    unreadable = false;
    payload() {
      return withRecord(this.own, this.state);
    }
    write() {
      if (this.writing) {
        if (!this.again) {
          let resolve, reject;
          const promise = new Promise((a, b) => {
            resolve = a;
            reject = b;
          });
          this.again = { promise, resolve, reject };
        }
        return this.again.promise;
      }
      this.writing = true;
      let run;
      try {
        run = Promise.resolve(this.raw(this.payload()));
      } catch (e) {
        run = Promise.reject(e instanceof Error ? e : new Error(String(e)));
      }
      const settle = () => {
        this.writing = false;
        const next = this.again;
        this.again = null;
        if (next) this.write().then(next.resolve, next.reject);
      };
      run.then(settle, settle);
      return run;
    }
    /** The guard's record, written beside what the plugin last saved. */
    persist() {
      if (this.unreadable && !this.saved) return Promise.resolve();
      return this.write();
    }
    /** The plugin's loadData without the guard's record (ownData): the plugin's first-run check never takes the record
     *  for settings of its own. */
    wrapLoad() {
      const p = this.plugin;
      if (this.rawLoad || typeof p.loadData !== "function") return;
      const load = p.loadData.bind(p);
      this.rawLoad = load;
      p.loadData = async () => {
        const saves = this.saves;
        const own = ownData(await load());
        if (this.state && this.saves === saves && !this.writing && !this.again) this.own = own;
        return own;
      };
    }
    wrapSave() {
      const p = this.plugin;
      if (this.raw) return;
      if (typeof p.saveData !== "function") {
        this.raw = async () => {
        };
        return;
      }
      this.raw = p.saveData.bind(p);
      p.saveData = (data) => {
        this.own = ownData(data);
        this.saved = true;
        this.saves++;
        if (!this.state && this.deciding) return this.deciding.then(() => this.write());
        return this.write();
      };
    }
    async check() {
      if (this.checked) return this.kind ?? "same";
      this.checked = true;
      this.wrapSave();
      this.wrapLoad();
      let decided;
      this.deciding = new Promise((r) => {
        decided = r;
      });
      try {
        return await this.decide();
      } finally {
        this.deciding = null;
        decided();
      }
    }
    async decide() {
      let data = null, unreadable = false;
      try {
        data = this.rawLoad ? await this.rawLoad() : null;
      } catch (e) {
        unreadable = true;
        console.warn(`${this.name}: its data could not be read; the update guard assumes it comes from before every change`, e);
      }
      if (!unreadable && !this.saved) this.own = ownData(data);
      this.unreadable = unreadable;
      let d = guardDecision(data, this.version, this.o.changes ?? [], unreadable);
      if (d.kind === "fresh") {
        const since0 = pendingChanges(this.o.changes ?? [], "0.0.0", this.version);
        let older = false;
        for (const c of since0) {
          if (!c.present) continue;
          try {
            if (await c.present(this.plugin.app)) {
              older = true;
              break;
            }
          } catch (e) {
            console.warn(`${this.name}: could not tell whether notes from an older version are there`, e);
          }
        }
        if (older) d = { kind: "breaking", last: "0.0.0", pending: since0, state: { lastRunVersion: "0.0.0", done: {}, running: null, backups: {}, applied: null, undoing: null } };
      }
      this.kind = d.kind;
      this.pending = d.pending;
      this.state = d.state;
      this.interrupted = d.state.running?.version ?? null;
      if (d.state.undoing) console.warn(`${this.name}: an undo stopped partway; the notes as they were before it are in ${d.state.undoing.saved ?? "no backup (none was needed)"}`);
      if (d.kind !== "breaking" && d.kind !== "same" && !unreadable) {
        try {
          await this.persist();
        } catch (e) {
          console.warn(`${this.name}: could not record the version that ran`, e);
        }
      }
      GUARDS.set(this.plugin.manifest.id, this);
      if (typeof this.plugin.register === "function") this.plugin.register(() => {
        if (GUARDS.get(this.plugin.manifest.id) === this) GUARDS.delete(this.plugin.manifest.id);
        this.dropBadges();
        const ws = this.plugin.app.workspace;
        if (this.badgeRef && ws?.offref) ws.offref(this.badgeRef);
      });
      if (typeof this.plugin.addCommand === "function") this.plugin.addCommand({
        id: "review-pending-update",
        name: "Review pending update",
        checkCallback: (checking) => {
          if (!this.waiting && !this.undoable) return false;
          if (!checking) void (this.waiting ? this.open({ user: true }) : this.openUndo());
          return true;
        }
      });
      if (d.kind === "breaking") {
        const ws = this.plugin.app.workspace;
        const go = () => {
          this.drawBadges();
          void this.open();
        };
        if (ws?.onLayoutReady) ws.onLayoutReady(go);
        else go();
        if (ws?.on) this.badgeRef = ws.on("layout-change", () => this.drawBadges());
      }
      return d.kind;
    }
    notNow() {
      this.deferred = true;
      this.drawBadges();
    }
    /** The affected files now (folders opened up to their files): their safe paths and a fingerprint (path, size, time) to
     *  tell whether they changed. A path that would leave the vault fails the whole backup. `existing`: only those there. */
    async affected(c, existing = false) {
      const raw = c.touches ? await c.touches(this.plugin.app) : [];
      const ad = this.plugin.app.vault.adapter;
      const out = /* @__PURE__ */ new Set();
      const add = async (p, depth) => {
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        if (s?.type === "folder") {
          if (!ad.list) throw new Error(`${p} is a folder, and this vault cannot list it`);
          if (depth > 32) throw new Error(`${p} is nested too deep`);
          const l = await ad.list(p);
          for (const f of l.files) {
            const q = safeVaultPath(f);
            if (q) out.add(q);
          }
          for (const f of l.folders) {
            const q = safeVaultPath(f);
            if (q) await add(q, depth + 1);
          }
          return;
        }
        if (existing && !s && !await ad.exists(p)) return;
        out.add(p);
      };
      for (const r of raw ?? []) {
        const p = safeVaultPath(r);
        if (!p) throw new Error(`the update names a path outside the vault (${String(r)}), so nothing is backed up or changed`);
        await add(p, 0);
      }
      const paths = [...out].sort();
      const marks = [];
      for (const p of paths) {
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        marks.push(`${p}\0${s ? `${s.size}:${s.mtime}` : await ad.exists(p) ? "?" : "-"}`);
      }
      return { paths, print: marks.join("\n") };
    }
    /** Makes a version's backup (never over an existing file: the next free name), and checks it was written whole. */
    async backup(c, paths, print) {
      const ad = this.plugin.app.vault.adapter;
      const files = [];
      const missing = [];
      for (const p of paths) {
        if (!await ad.exists(p)) {
          missing.push(p);
          continue;
        }
        const s = ad.stat ? await ad.stat(p).catch(() => null) : null;
        files.push({ name: p, data: new Uint8Array(await ad.readBinary(p)), ...s?.mtime ? { date: new Date(s.mtime) } : {} });
      }
      const now = this.now();
      const about = { plugin: this.plugin.manifest.id, name: this.name, from: this.state?.lastRunVersion ?? null, to: this.version, change: c.version, title: c.title, made: now.toISOString(), files: files.map((f) => f.name), missing };
      let aboutName = "icor-backup.json";
      for (let n2 = 2; files.some((f) => f.name === aboutName); n2++) aboutName = `icor-backup-${n2}.json`;
      files.push({ name: aboutName, data: utf8(`${JSON.stringify(about, null, 2)}
`), date: now });
      const zip = zipStore(files);
      const dir = `${BACKUP_ROOT}/${this.plugin.manifest.id.replace(/[^a-z0-9._-]/gi, "-")}`;
      let at = "";
      for (const part of dir.split("/")) {
        at = at ? `${at}/${part}` : part;
        if (!await ad.exists(at)) await ad.mkdir(at);
      }
      let n = 1, path = backupPathFor(this.plugin.manifest.id, c.version, now, n);
      while (await ad.exists(path)) path = backupPathFor(this.plugin.manifest.id, c.version, now, ++n);
      const buf = zip.byteOffset === 0 && zip.byteLength === zip.buffer.byteLength ? zip.buffer : zip.slice().buffer;
      await ad.writeBinary(path, buf);
      const back = new Uint8Array(await ad.readBinary(path));
      if (back.length !== zip.length || crc32(back) !== crc32(zip)) throw new Error(`the backup ${path} could not be read back as written`);
      const st = this.state;
      st.backups ??= {};
      const was = st.backups[c.version];
      st.backups[c.version] = { paths: [...was?.paths ?? [], path], print, ...was?.first ? { first: was.first } : {} };
      return path;
    }
    /** The backup for each waiting change: the one already made is kept while it is there and its files are as they were;
     *  otherwise a new one (never over the old). One at a time. */
    backingUp = null;
    ensureBackups() {
      const run = (this.backingUp ?? Promise.resolve()).then(async () => {
        const ad = this.plugin.app.vault.adapter;
        let changed = false;
        for (const c of this.pending) {
          const { paths, print } = await this.affected(c);
          if (!paths.length) continue;
          const had = this.state?.backups?.[c.version];
          const last = had?.paths[had.paths.length - 1];
          if (had && last && had.print === print && await ad.exists(last)) continue;
          await this.backup(c, paths, print);
          changed = true;
        }
        if (changed) await this.persist();
      });
      this.backingUp = run.catch(() => void 0);
      return run;
    }
    /** Backs up, then runs the migrations: only the notice's Continue calls this. */
    async #proceed(progress) {
      const id = this.plugin.manifest.id, b = bus();
      if (this.busy || b.running[id]) return { ok: false, error: `${this.name} is already updating (in this window or another copy of it)` };
      this.busy = true;
      b.running[id] = true;
      try {
        progress("Making the backup…");
        await this.ensureBackups();
        if (this.unreadable && !this.saved) {
          const ad = this.plugin.app.vault.adapter, cfg = this.plugin.app.vault.configDir;
          const src = cfg ? `${cfg}/plugins/${id}/data.json` : null;
          if (src && await ad.exists(src)) {
            const bytes = new Uint8Array(await ad.readBinary(src));
            await this.writeZip(`data-unreadable`, zipStore([{ name: "data.json", data: bytes }]));
          }
          this.unreadable = false;
        }
        const from = this.state.lastRunVersion;
        const was = this.state.applied;
        const applied = was && was.from === from && compareVersions(was.to, this.version) === 0 ? [...was.changes] : [];
        for (const c of [...this.pending]) {
          if (this.state && doneHas(this.state.done, c.version)) {
            this.pending = this.pending.filter((x) => x !== c);
            continue;
          }
          if (c.migrate) {
            progress(`Updating for ${c.version}…`);
            const before = this.state.backups?.[c.version];
            if (before && !before.first) before.first = before.paths[before.paths.length - 1];
            this.state.running = { version: c.version, since: this.now().toISOString() };
            await this.persist();
            await c.migrate(this.plugin.app);
            const at = applied.findIndex((x) => versionKey(x.version) === versionKey(c.version));
            const entry = { version: c.version, title: c.title, backup: before?.first ?? null, after: await this.fingerprints(c), at: this.now().toISOString() };
            if (at >= 0) applied[at] = entry;
            else applied.push(entry);
            this.state.applied = { from, to: this.version, changes: [...applied] };
          }
          this.state.done[c.version] = this.now().toISOString();
          this.state.running = null;
          if (this.state.backups) delete this.state.backups[c.version];
          this.pending = this.pending.filter((x) => x !== c);
          await this.persist();
        }
        this.state.lastRunVersion = this.version;
        this.state.running = null;
        await this.persist();
        this.kind = "normal";
        this.interrupted = null;
        this.deferred = false;
        this.dropBadges();
        try {
          this.o.onMigrated?.();
        } catch (e) {
          console.error(e);
        }
        return { ok: true };
      } catch (e) {
        try {
          if (this.state) {
            this.state.running = null;
            await this.persist();
          }
        } catch (e2) {
          kitQuiet(e2);
        }
        return { ok: false, error: errText(e) };
      } finally {
        this.busy = false;
        delete b.running[id];
      }
    }
    /** Each file a change touches as it is now: its CRC-32, or null when there is none. */
    async fingerprints(c) {
      const ad = this.plugin.app.vault.adapter;
      const out = {};
      let paths = [];
      try {
        paths = (await this.affected(c)).paths;
      } catch {
        paths = [];
      }
      for (const p of paths) out[p] = await ad.exists(p) ? crc32(new Uint8Array(await ad.readBinary(p))) : null;
      return out;
    }
    // --- undo: "Undo this update's changes to my notes" ---------------------------------------------------------------
    get undoable() {
      const a = this.state?.applied;
      return a && a.changes.some((c) => c.backup) ? a : null;
    }
    /** What an undo would do: the files to put back (from each backup, newest change first, so the oldest state wins),
     *  those edited since the migration, and those the migration made that the backup cannot have. */
    async undoPlan() {
      const a = this.undoable;
      if (!a) throw new Error("there is nothing to undo");
      const ad = this.plugin.app.vault.adapter;
      const files = /* @__PURE__ */ new Map();
      const edited = /* @__PURE__ */ new Set(), made = /* @__PURE__ */ new Set();
      const checked = /* @__PURE__ */ new Set();
      for (const c of [...a.changes].reverse()) {
        if (!c.backup) continue;
        const zipPath = ownBackupPath(this.plugin.manifest.id, c.backup);
        if (!zipPath) throw new Error(`the backup recorded for ${c.version} is not one of ${this.name}'s own`);
        if (!await ad.exists(zipPath)) throw new Error(`the backup ${zipPath} is no longer there`);
        const entries = unzipStore(new Uint8Array(await ad.readBinary(zipPath)));
        const aboutEntry = entries[entries.length - 1];
        let about = {};
        try {
          about = JSON.parse(new TextDecoder().decode(aboutEntry?.data));
        } catch {
          throw new Error(`the backup ${c.backup} has no list of its notes`);
        }
        const names = new Set(Array.isArray(about.files) ? about.files.filter((x) => typeof x === "string") : []);
        for (const m of Array.isArray(about.missing) ? about.missing : []) if (typeof m === "string" && safeVaultPath(m)) made.add(m);
        for (const e of entries.slice(0, -1)) {
          if (!names.has(e.name)) continue;
          const p = safeVaultPath(e.name);
          if (!p) throw new Error(`the backup names a path outside the vault (${e.name})`);
          files.set(p, e.data);
        }
        for (const p of names) {
          const q = safeVaultPath(p);
          if (!q || checked.has(q)) continue;
          checked.add(q);
          const now = await ad.exists(q) ? crc32(new Uint8Array(await ad.readBinary(q))) : null;
          const after = Object.prototype.hasOwnProperty.call(c.after, q) ? c.after[q] : void 0;
          if (after === void 0 ? now !== null : now !== after) edited.add(q);
        }
      }
      for (const p of files.keys()) made.delete(p);
      for (const p of [...made]) if (!await ad.exists(p)) made.delete(p);
      return { files, edited: [...edited].filter((p) => files.has(p)).sort(), made: [...made].sort() };
    }
    /** Writes one note: through Obsidian's Vault API when it indexes the path (open notes and the cache follow), else
     *  through the adapter (folders made as needed). */
    async putFile(p, data) {
      const app = this.plugin.app, v = app.vault, ad = v.adapter;
      const buf = data.slice().buffer;
      const f = v.getAbstractFileByPath?.(p);
      if (f && typeof f.extension === "string" && v.modifyBinary) await v.modifyBinary(f, buf);
      else {
        const parts = p.split("/");
        let at = "";
        for (const part of parts.slice(0, -1)) {
          at = at ? `${at}/${part}` : part;
          if (!await ad.exists(at)) await ad.mkdir(at);
        }
        if (!f && !await ad.exists(p) && v.createBinary && !p.split("/").some((x) => x.startsWith("."))) await v.createBinary(p, buf);
        else await ad.writeBinary(p, buf);
      }
      if (crc32(new Uint8Array(await ad.readBinary(p))) !== crc32(data)) throw new Error(`${p} could not be put back as it was`);
    }
    /** Puts the notes back as they were before the update (`skip`: leave these as they are), after a backup of them as
     *  they are now; then the migrations count as not applied and the plugin works the old way until Continue again.
     *  `seen`: the edited notes the person was shown; a note edited since (Sync, another window) stops it, to be shown.
     *  A write that fails takes back the notes already put back; a stop (a crash) is on record (`undoing`). */
    async #undo(skip, seen, progress) {
      const id = this.plugin.manifest.id, b = bus();
      if (this.busy || b.running[id]) return { ok: false, error: `${this.name} is already updating` };
      this.busy = true;
      b.running[id] = true;
      const written = [];
      let saved = null;
      try {
        const a = this.undoable;
        const plan = await this.undoPlan();
        const unseen = plan.edited.filter((p) => !seen.has(p) && !skip.has(p));
        if (unseen.length) return { ok: false, edited: plan.edited, error: `${unseen.length === 1 ? "a note was" : "notes were"} edited while this was open` };
        const ad = this.plugin.app.vault.adapter;
        const put = [...plan.files.entries()].filter(([p]) => !skip.has(p));
        if (!put.length) return { ok: false, error: "every note it would put back is skipped, so the update stays as it is" };
        progress("Making a backup of the notes as they are now…");
        const now = /* @__PURE__ */ new Map();
        for (const [p] of put) now.set(p, await ad.exists(p) ? new Uint8Array(await ad.readBinary(p)) : null);
        const nowFiles = [...now.entries()].filter((e) => !!e[1]).map(([name, data]) => ({ name, data }));
        if (nowFiles.length) {
          nowFiles.push({ name: "icor-backup.json", data: utf8(`${JSON.stringify({ plugin: id, name: this.name, undo: a.to, made: this.now().toISOString(), files: nowFiles.map((f) => f.name) }, null, 2)}
`) });
          saved = await this.writeZip(`undo-${a.to}`, zipStore(nowFiles));
        }
        this.state.undoing = { saved, since: this.now().toISOString() };
        await this.persist();
        progress("Putting the notes back…");
        for (const [p, data] of put) {
          written.push({ p, before: now.get(p) ?? null });
          await this.putFile(p, data);
        }
        const st = this.state;
        for (const c of a.changes) for (const k of Object.keys(st.done)) if (versionKey(k) === versionKey(c.version)) delete st.done[k];
        st.lastRunVersion = a.from;
        st.applied = null;
        st.undoing = null;
        await this.persist();
        this.pending = pendingChanges(this.o.changes ?? [], a.from, this.version, st.done);
        this.kind = this.pending.length ? "breaking" : this.kind;
        this.deferred = true;
        this.drawBadges();
        try {
          this.o.onUndone?.();
        } catch (e) {
          console.error(e);
        }
        return { ok: true, restored: put.length, saved };
      } catch (e) {
        const left = [];
        for (const w of written.reverse()) {
          try {
            if (w.before) await this.putFile(w.p, w.before);
            else if (this.plugin.app.vault.adapter.remove) await this.plugin.app.vault.adapter.remove(w.p);
            else left.push(w.p);
          } catch {
            left.push(w.p);
          }
        }
        try {
          if (this.state) {
            this.state.undoing = left.length ? this.state.undoing : null;
            await this.persist();
          }
        } catch (e2) {
          kitQuiet(e2);
        }
        return { ok: false, error: errText(e), saved, ...left.length ? { partly: left } : {} };
      } finally {
        this.busy = false;
        delete b.running[id];
      }
    }
    /** Writes a zip in the plugin's backups folder under `<stem>-<date>[-n].zip` (never over a file) and checks it. */
    async writeZip(stem, zip) {
      const ad = this.plugin.app.vault.adapter;
      const dir = `${BACKUP_ROOT}/${this.plugin.manifest.id.replace(/[^a-z0-9._-]/gi, "-")}`;
      let at = "";
      for (const part of dir.split("/")) {
        at = at ? `${at}/${part}` : part;
        if (!await ad.exists(at)) await ad.mkdir(at);
      }
      let n = 1, path = backupPathFor(this.plugin.manifest.id, stem, this.now(), n);
      while (await ad.exists(path)) path = backupPathFor(this.plugin.manifest.id, stem, this.now(), ++n);
      await ad.writeBinary(path, zip.slice().buffer);
      const back = new Uint8Array(await ad.readBinary(path));
      if (back.length !== zip.length || crc32(back) !== crc32(zip)) throw new Error(`the backup ${path} could not be read back as written`);
      return path;
    }
    /** "Undo this update's changes to my notes": one confirmation, in plain words. */
    async openUndo() {
      const a = this.undoable;
      if (!a || this.openNow) return;
      const Modal = kitObsidian()?.Modal;
      if (!Modal) return;
      this.openNow = true;
      this.plugin.app.setting?.close?.();
      await new Promise((done) => {
        const m = new Modal(this.plugin.app);
        const el = m.contentEl, doc = docOf(el);
        const mk4 = (parent, tag, cls, text) => {
          const e = newEl(doc, tag);
          if (cls) e.className = cls;
          if (text !== void 0) e.textContent = text;
          parent.appendChild(e);
          return e;
        };
        m.modalEl.classList.add("ik-guard", "ik-guard--undo");
        m.modalEl.setAttribute("role", "alertdialog");
        m.modalEl.setAttribute("aria-modal", "true");
        const tid = `ik-guard-u-${this.plugin.manifest.id}`;
        m.titleEl.textContent = `Undo ${this.name} ${a.to}'s changes to your notes?`;
        m.titleEl.id = tid;
        m.modalEl.setAttribute("aria-labelledby", tid);
        const body = mk4(el, "div", "ik-guard__body");
        const lede = mk4(body, "p", "ik-guard__line", "Looking at the backup…");
        const status = mk4(body, "p", "ik-guard__status");
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        status.tabIndex = -1;
        const foot = mk4(el, "div", "ik-guard__foot");
        const actions = mk4(foot, "div", "ik-guard__actions");
        const keep = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Keep the changes");
        keep.type = "button";
        const skipBtn = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Skip the edited notes");
        skipBtn.type = "button";
        skipBtn.hidden = true;
        const go = mk4(actions, "button", "ik-btn ik-btn--marker ik-btn--sm", "Undo the changes");
        go.type = "button";
        go.disabled = true;
        let isOpen = true;
        const close = m.close.bind(m);
        m.close = () => {
          if (!this.busy && isOpen) close();
        };
        m.onClose = () => {
          isOpen = false;
          this.openNow = false;
          el.empty?.();
          done();
        };
        keep.addEventListener("click", () => m.close());
        let edited = [];
        const editedBox = mk4(body, "div", "ik-guard__edited");
        const showEdited = (list2) => {
          edited = list2;
          editedBox.textContent = "";
          skipBtn.hidden = !list2.length;
          if (!list2.length) return;
          mk4(editedBox, "p", "ik-guard__line", `${list2.length === 1 ? "This note was" : "These notes were"} edited after the update; undoing puts back the version from before it:`);
          const ul = mk4(editedBox, "ul", "ik-guard__list");
          for (const p of list2) mk4(ul, "li", "", p);
        };
        const run = (skip) => {
          go.disabled = true;
          keep.disabled = true;
          skipBtn.disabled = true;
          status.focus();
          void this.#undo(skip, new Set(edited), (t) => {
            status.textContent = t;
          }).then((r) => {
            if (r.ok) {
              const next = this.o.onUndone ? `${this.name} works the old way until you choose Continue again.` : `Restart Obsidian so ${this.name} works the old way again; it asks about the update at the next start.`;
              status.textContent = `${r.restored ?? 0} note${r.restored === 1 ? "" : "s"} put back. ${next}${r.saved ? ` The notes as they were just now are in ${r.saved}.` : ""}`;
              keep.textContent = "Close";
              keep.disabled = false;
              go.hidden = true;
              skipBtn.hidden = true;
              keep.focus();
              return;
            }
            if (r.edited) showEdited(r.edited);
            status.textContent = r.partly ? `The undo stopped: ${r.error ?? "unknown error"}. These notes may not be right: ${r.partly.join(", ")}.${r.saved ? ` Their copy from just before the undo is in ${r.saved}.` : ""} Undo again to finish it.` : r.edited ? `Nothing was undone: ${r.error ?? ""}. Look at the list again, then choose.` : `Nothing was undone: ${r.error ?? "unknown error"}.`;
            keep.disabled = false;
            go.disabled = false;
            skipBtn.disabled = false;
            keep.focus();
          });
        };
        go.addEventListener("click", () => {
          if (!go.disabled) run(/* @__PURE__ */ new Set());
        });
        skipBtn.addEventListener("click", () => {
          if (!skipBtn.disabled) run(new Set(edited));
        });
        void this.undoPlan().then((plan) => {
          const n = plan.files.size;
          lede.textContent = `This puts back ${n} note${n === 1 ? "" : "s"} as ${n === 1 ? "it was" : "they were"} before the update, from its backup. ${this.name} then works the old way until you choose Continue again. Your notes as they are now are backed up first.`;
          showEdited(plan.edited);
          if (plan.made.length) {
            mk4(body, "p", "ik-guard__line", `The update also made ${plan.made.length === 1 ? "this note; it stays" : "these notes; they stay"} as ${plan.made.length === 1 ? "it is" : "they are"}:`);
            const ul = mk4(body, "ul", "ik-guard__list");
            for (const p of plan.made) mk4(ul, "li", "", p);
          }
          body.appendChild(status);
          go.disabled = false;
        }, (e) => {
          lede.textContent = `This update cannot be undone here: ${errText(e)}.`;
        });
        m.open();
        keep.focus();
      });
    }
    // --- the badge in the plugin's views' headers -------------------------------------------------------------------
    drawBadges() {
      const ws = this.plugin.app.workspace;
      for (const type of this.o.views ?? []) {
        for (const leaf of ws?.getLeavesOfType?.(type) ?? []) {
          const root = leaf.view?.containerEl;
          const actions = root?.querySelector?.(".view-header .view-actions");
          if (!actions) continue;
          const had = actions.querySelector(".ik-guard-badge");
          if (!this.waiting) {
            had?.remove();
            continue;
          }
          if (had) continue;
          const b = newEl(actions, "button");
          b.type = "button";
          b.className = "ik-guard-badge";
          b.textContent = "Update waiting: review";
          b.addEventListener("click", () => {
            void this.open({ user: true });
          });
          actions.insertBefore(b, actions.firstChild);
        }
      }
    }
    dropBadges() {
      const ws = this.plugin.app.workspace;
      for (const type of this.o.views ?? []) for (const leaf of ws?.getLeavesOfType?.(type) ?? []) leaf.view?.containerEl?.querySelector?.(".ik-guard-badge")?.remove();
    }
    /** The quiet line under the settings page's header. */
    settingsLine(page) {
      const u = this.state?.undoing;
      if (u) {
        const stop = banner(page, { text: `An undo of ${this.name}'s update stopped partway, so some notes may be back and others not.${u.saved ? ` Your notes as they were before it are in ${u.saved}.` : ""} Undo again to finish it.`, icon: "alert-triangle" });
        stop.classList.add("ik-set-banner--quiet", "ik-guard-line");
      }
      if (!this.waiting) {
        const a = this.undoable;
        if (!a) return;
        const latest2 = a.changes.at(-1);
        if (!latest2) return;
        const undo = banner(page, { text: `${guardHeading(this.name, latest2)}. If it does not suit you, you can put your notes back as they were.`, icon: "history", action: { label: "Undo this update's changes to my notes", run: () => this.openUndo() } });
        undo.classList.add("ik-set-banner--quiet", "ik-guard-line", "ik-guard-line--undo");
        return;
      }
      const latest = this.pending.at(-1);
      if (!latest) return;
      const line = banner(page, { text: `Update waiting: ${guardHeading(this.name, latest)}. It works as before until you review it.`, icon: "info", action: { label: "Review", run: () => this.open({ user: true }) } });
      line.classList.add("ik-set-banner--quiet", "ik-guard-line");
    }
    // --- the notice --------------------------------------------------------------------------------------------------
    /** the automatic notice is queued behind another dialog (not shown yet) */
    queued = false;
    async open(o = {}) {
      if (!this.waiting || this.openNow) return;
      if (o.user) {
        this.openNow = true;
        try {
          this.plugin.app.setting?.close?.();
          const doc = mainDoc();
          for (let i = 0; doc?.body?.querySelector?.(".modal-container") && i < 10; i++) await sleep(100);
          await this.show(true);
        } catch (e) {
          console.error(e);
          this.openNow = false;
        }
        return;
      }
      if (this.queued) return;
      this.queued = true;
      const b = bus();
      const run = b.chain.then(() => this.show(false)).catch((e) => {
        console.error(e);
        this.openNow = false;
      }).finally(() => {
        this.queued = false;
      });
      b.chain = run;
      await run;
    }
    async show(now) {
      try {
        const doc = mainDoc();
        if (!now) {
          let i = 0;
          for (; doc?.body?.querySelector?.(".modal-container") && i < 300; i++) await sleep(2e3);
          if (i >= 300) return;
          if (this.openNow) return;
          this.openNow = true;
        }
        const latest = this.pending.at(-1);
        if (!latest) {
          this.openNow = false;
          return;
        }
        const Modal = kitObsidian()?.Modal;
        if (!Modal) {
          console.warn(`${this.name}: an update waits for your OK (review it in the settings)`);
          this.openNow = false;
          return;
        }
        await new Promise((done) => {
          const m = new Modal(this.plugin.app);
          const first = this.drawNotice(m, latest, done);
          m.open();
          first.focus();
        });
      } catch (e) {
        this.openNow = false;
        throw e;
      }
    }
    drawNotice(m, latest, done) {
      const el = m.contentEl, doc = docOf(el);
      const mk4 = (parent, tag, cls, text) => {
        const e = newEl(doc, tag);
        if (cls) e.className = cls;
        if (text !== void 0) e.textContent = text;
        parent.appendChild(e);
        return e;
      };
      m.modalEl.classList.add("ik-guard");
      m.modalEl.setAttribute("role", "alertdialog");
      m.modalEl.setAttribute("aria-modal", "true");
      const tid = `ik-guard-t-${this.plugin.manifest.id}`;
      m.titleEl.textContent = guardHeading(this.name, latest);
      m.titleEl.id = tid;
      m.modalEl.setAttribute("aria-labelledby", tid);
      el.empty?.();
      const body = mk4(el, "div", "ik-guard__body");
      body.id = `${tid}-d`;
      m.modalEl.setAttribute("aria-describedby", body.id);
      if (this.interrupted) mk4(body, "p", "ik-guard__line ik-guard__stopped", `The last update of ${this.name} (${this.interrupted}) stopped partway. Continue runs it again from the start; the notes as they were before it are in the first backup below.`);
      for (const c of this.pending) {
        if (this.pending.length > 1) mk4(body, "div", "ik-guard__version", guardHeading(this.name, c));
        const ul = mk4(body, "ul", "ik-guard__list");
        for (const line of c.changes) mk4(ul, "li", "", line);
      }
      mk4(body, "p", "ik-guard__meanwhile", this.blocking ? `Until you continue, ${this.name} leaves these notes as they are, and what needs the new way waits.` : `Until you continue, ${this.name} keeps working the old way.`);
      const backupEl = mk4(body, "p", "ik-guard__backup", "Making a backup of the affected notes…");
      backupEl.setAttribute("role", "status");
      backupEl.setAttribute("aria-live", "polite");
      const status = mk4(body, "p", "ik-guard__status");
      status.setAttribute("role", "status");
      status.setAttribute("aria-live", "polite");
      status.tabIndex = -1;
      const foot = mk4(el, "div", "ik-guard__foot");
      const notes = mk4(foot, "a", "ik-guard__whatsnew", "What's new");
      notes.href = (this.o.releaseNotes ?? ((v) => releaseNotesUrl(this.plugin.manifest.id, v)))(latest.version);
      notes.target = "_blank";
      notes.rel = "noopener";
      const actions = mk4(foot, "div", "ik-guard__actions");
      const later = mk4(actions, "button", "ik-btn ik-btn--ghost ik-btn--sm", "Not now");
      later.type = "button";
      const go = mk4(actions, "button", "ik-btn ik-btn--marker ik-btn--sm", "Continue");
      go.type = "button";
      go.disabled = true;
      let isOpen = true;
      const close = m.close.bind(m);
      m.close = () => {
        if (!this.busy && isOpen) close();
      };
      const closeButton = m.modalEl.querySelector(".modal-close-button");
      m.onClose = () => {
        isOpen = false;
        this.openNow = false;
        if (this.waiting) this.notNow();
        el.empty?.();
        done();
      };
      later.addEventListener("click", () => m.close());
      const showBackups = () => {
        backupEl.textContent = "";
        const all = this.pending.map((c) => this.state?.backups?.[c.version]?.paths ?? []).filter((p) => p.length);
        if (!all.length) {
          backupEl.textContent = "This update changes no notes, so no backup was needed.";
          return;
        }
        mk4(backupEl, "span", "", "A backup of the affected notes was made in ");
        all.forEach((paths, i) => {
          if (i) mk4(backupEl, "span", "", " and ");
          mk4(backupEl, "code", "", paths[0] ?? "");
        });
        mk4(backupEl, "span", "", ".");
        const later2 = all.map((p) => p.slice(1)).flat();
        if (later2.length) {
          mk4(backupEl, "span", "", " Later copies: ");
          later2.forEach((p, i) => {
            if (i) mk4(backupEl, "span", "", ", ");
            mk4(backupEl, "code", "", p);
          });
          mk4(backupEl, "span", "", ".");
        }
      };
      if (this.pending.some((c) => this.state?.backups?.[c.version]?.paths.length)) showBackups();
      go.addEventListener("click", () => {
        if (go.disabled) return;
        go.disabled = true;
        later.disabled = true;
        if (closeButton) closeButton.hidden = true;
        status.focus();
        void this.#proceed((t) => {
          status.textContent = t;
        }).then((r) => {
          if (closeButton) closeButton.hidden = false;
          showBackups();
          if (r.ok) {
            status.textContent = `${this.name} ${this.version} is ready.`;
            mainWin()?.setTimeout(() => {
              if (isOpen) m.close();
            }, 900);
          } else {
            status.textContent = `The update stopped: ${r.error ?? "unknown error"}. Your notes from before are in the backup.`;
            go.textContent = "Try again";
            go.disabled = false;
            later.disabled = false;
            go.focus();
          }
        });
      });
      void this.ensureBackups().then(() => {
        showBackups();
        go.disabled = false;
      }, (e) => {
        backupEl.textContent = `The backup could not be made (${errText(e)}), so nothing will change. It asks again at the next start.`;
        backupEl.classList.add("is-bad");
      });
      return later;
    }
  };
  function updateGuard(plugin, options) {
    return new UpdateGuardImpl(plugin, options);
  }
  registerHeaderHook((page, pluginId) => {
    GUARDS.get(pluginId)?.settingsLine(page);
  });

  // kit/index.ts
  var kitVersion = "1.15.0";
  var SCHEMA_PATH = "_System/schema.json";
  var DAILY_TYPE = "scratchpad";
  var LEGACY_FOLDERS = {
    "00 Inbox": ["01 Inbox"],
    "01 Daily Notes": ["00 Daily Notes", "00 Daily Scratchpad"],
    "02 Journal": ["03 Journal"],
    "03 My Life": ["02 My Life"]
  };
  var DEFAULT_PALETTE = {
    input: "#5271FC",
    control: "#52F49A",
    output: "#FD63FF",
    refine: "#F8A73E",
    teams: "#8863F3"
  };
  var HEX = /^#[0-9a-f]{3,8}$/i;
  var clean = (p) => typeof p === "string" ? p.trim().replace(/^\/+|\/+$/g, "") : "";
  var isObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);
  function defaultSchema() {
    return JSON.parse(JSON.stringify(DEFAULT_SCHEMA));
  }
  function parseSchema(text) {
    if (!text) return null;
    try {
      const s = JSON.parse(text);
      return isObject(s) && isObject(s.types) ? s : null;
    } catch {
      return null;
    }
  }
  function folderIn(schema, type) {
    return clean(schema.types?.[type]?.folder ?? null) || null;
  }
  function folderVariants(path) {
    const p = clean(path);
    const [top = "", ...rest] = p.split("/");
    for (const [now, before] of Object.entries(LEGACY_FOLDERS)) {
      const names = [now, ...before];
      if (!names.includes(top)) continue;
      const tail = rest.length ? `/${rest.join("/")}` : "";
      return [p, ...names.filter((n) => n !== top).map((n) => n + tail)];
    }
    return [p];
  }
  function stageIn(schema, path) {
    if (!clean(path)) return null;
    for (const v of folderVariants(path)) {
      for (const [key, st] of Object.entries(schema.stages ?? {})) {
        if ((st?.folders ?? []).some((f) => {
          const c = clean(f);
          return !!c && (v === c || v.startsWith(`${c}/`));
        })) return key;
      }
    }
    return null;
  }
  function paletteIn(schema) {
    const out = {};
    for (const [k, st] of Object.entries(schema.stages ?? {})) if (typeof st?.color === "string" && HEX.test(st.color)) out[k] = st.color;
    for (const [k, hex] of Object.entries(schema.palette ?? {})) if (typeof hex === "string" && HEX.test(hex)) out[k] = hex;
    return out;
  }
  var colour = (key, hex) => ({ key, hex, textVar: key ? `var(--ik-place-${key}, ${hex})` : hex });
  function typeColorIn(schema, type, lights = DEFAULT_PALETTE) {
    const own = paletteIn(schema);
    const pal = { ...lights, ...own };
    for (let t = type, depth = 0; t && depth < 10; depth++) {
      const spec = schema.types?.[t];
      if (!spec) return null;
      const c = typeof spec.color === "string" ? spec.color.trim() : "";
      if (c && !HEX.test(c) && pal[c]) return colour(c, pal[c]);
      if (c && HEX.test(c)) {
        const h = c.toLowerCase();
        const key = Object.keys(own).find((k) => own[k]?.toLowerCase() === h) ?? Object.keys(lights).find((k) => lights[k]?.toLowerCase() === h) ?? null;
        return colour(key, c);
      }
      if (spec.extends && schema.types[spec.extends]) {
        t = spec.extends;
        continue;
      }
      const st = stageIn(schema, spec.folder ?? null);
      return st && pal[st] ? colour(st, pal[st]) : null;
    }
    return null;
  }
  function dailyFolderIn(o) {
    const lead = [o.core, o.schema].map(clean).filter(Boolean);
    const also = clean(o.also);
    const home2 = folderIn(DEFAULT_SCHEMA, DAILY_TYPE) ?? "";
    const chain = [...lead, ...also ? [also] : [], ...folderVariants(home2)];
    for (const c of chain) if (c && o.exists(c)) return c;
    return lead[0] ?? (also || home2);
  }
  function isTemplatePath(path, templatesFolder) {
    const p = clean(path), t = clean(templatesFolder);
    return p.startsWith("_System/") || !!t && p.startsWith(`${t}/`);
  }
  var loose = (app) => app;
  var cache = /* @__PURE__ */ new WeakMap();
  function entryOf(app, path) {
    let byPath = cache.get(app);
    if (!byPath) {
      byPath = /* @__PURE__ */ new Map();
      cache.set(app, byPath);
    }
    let e = byPath.get(path);
    if (!e) {
      e = { schema: defaultSchema(), from: "built in", stamp: null, loading: null, listeners: /* @__PURE__ */ new Set() };
      byPath.set(path, e);
    }
    return e;
  }
  var fileAt = (app, path) => loose(app).vault?.getAbstractFileByPath?.(path) ?? null;
  var stampOf = (app, path) => {
    const f = fileAt(app, path);
    return f ? `${f.stat?.mtime ?? 0}:${f.stat?.size ?? 0}` : "none";
  };
  async function readSchema(app, path) {
    const adapter = loose(app).vault?.adapter;
    try {
      if (adapter?.exists && adapter.read && await adapter.exists(path)) {
        const s = parseSchema(await adapter.read(path));
        if (s) return { schema: s, from: path };
        console.warn(`ICOR kit: ${path} is not a schema; the built-in one is used`);
      }
    } catch (e) {
      console.warn(`ICOR kit: ${path} could not be read; the built-in one is used`, e);
    }
    return { schema: defaultSchema(), from: "built in" };
  }
  function loadSchema(app, path = SCHEMA_PATH, force = false) {
    const e = entryOf(app, path);
    if (e.loading) return force ? e.loading.then(() => loadSchema(app, path, true)) : e.loading;
    const stamp = stampOf(app, path);
    if (!force && e.stamp === stamp) return Promise.resolve(e.schema);
    e.loading = readSchema(app, path).then(({ schema, from }) => {
      e.schema = schema;
      e.from = from;
      e.stamp = stamp;
      e.loading = null;
      for (const cb of e.listeners) {
        try {
          cb(schema);
        } catch (err) {
          console.error("ICOR kit: a schema listener failed", err);
        }
      }
      return schema;
    });
    return e.loading;
  }
  function schemaOf(app, path = SCHEMA_PATH) {
    const e = entryOf(app, path);
    if (!e.loading && e.stamp !== stampOf(app, path)) void loadSchema(app, path);
    return e.schema;
  }
  function schemaSource(app, path = SCHEMA_PATH) {
    return entryOf(app, path).from;
  }
  function onSchemaChange(app, cb, path = SCHEMA_PATH) {
    const e = entryOf(app, path);
    e.listeners.add(cb);
    return () => {
      e.listeners.delete(cb);
    };
  }
  function watchSchema(app, owner, path = SCHEMA_PATH) {
    const vault = loose(app).vault;
    if (!vault?.on) return;
    const hit = (f, old) => {
      if (f?.path === path || old === path) void loadSchema(app, path, true);
    };
    for (const name of ["modify", "create", "delete", "rename"]) owner.registerEvent(vault.on(name, hit));
  }
  var coreOption = (app, plugin, key) => {
    const v = loose(app).internalPlugins?.getPluginById?.(plugin)?.instance?.options?.[key];
    return typeof v === "string" && v.trim() ? v.trim() : null;
  };
  function coreDailyFolder(app) {
    return coreOption(app, "daily-notes", "folder");
  }
  function coreDailyFormat(app) {
    return coreOption(app, "daily-notes", "format");
  }
  function dailySide(plugin) {
    return dailySideWith(plugin, { version: kitVersion, dailyFolder: (app) => dailyFolder(app), typeOf: (app, path) => typeOf(app, path), dailyFormat: coreDailyFormat });
  }
  function contextHost(plugin) {
    const dateOf = dailyDateOfWith(plugin.app, { dailyFolder: (app) => dailyFolder(app), typeOf: (app, path) => typeOf(app, path), dailyFormat: coreDailyFormat });
    contextHostWith(plugin, { version: kitVersion, dateOf, todayKey: (now) => {
      const d = now ?? /* @__PURE__ */ new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    } });
  }
  function contextPart(plugin, spec) {
    return contextPartWith(plugin, kitVersion, spec);
  }
  function nameSleepingTabs(app, names, later = true) {
    const ws = app.workspace;
    if (!ws || typeof ws.getLeavesOfType !== "function") return 0;
    let n = 0;
    for (const [type, name] of Object.entries(names)) {
      for (const leaf of ws.getLeavesOfType(type)) {
        const v = leaf?.view;
        if (!leaf?.isDeferred || !v || typeof v.title !== "string" || typeof v.icon !== "string") continue;
        if (v.title !== type && v.icon !== "lucide-ghost" && v.icon !== "ghost") continue;
        let to = null;
        try {
          to = typeof name === "function" ? name(v.state && typeof v.state === "object" ? v.state : {}) : name;
        } catch {
          to = null;
        }
        if (!to || !to.title) continue;
        v.title = to.title;
        v.icon = to.icon;
        leaf.updateHeader?.();
        n++;
      }
    }
    if (n) ws.requestSaveLayout?.();
    const w = later ? mainWin() : null;
    if (w) for (const ms of [800, 3e3]) w.setTimeout(() => nameSleepingTabs(app, names, false), ms);
    return n;
  }
  function typeOf(app, file) {
    const path = typeof file === "string" ? file : file?.path;
    if (!path || isTemplatePath(path, coreOption(app, "templates", "folder"))) return null;
    const f = typeof file === "string" ? fileAt(app, file) : file;
    const t = f ? loose(app).metadataCache?.getFileCache?.(f)?.frontmatter?.type : null;
    return typeof t === "string" && t.trim() ? t.trim() : null;
  }
  function folderOf(app, type, path = SCHEMA_PATH) {
    const f = folderIn(schemaOf(app, path), type);
    if (!f) return null;
    return folderVariants(f).find((v) => !!fileAt(app, v)) ?? f;
  }
  function stageOfFolder(app, folderOrNote, path = SCHEMA_PATH) {
    return stageIn(schemaOf(app, path), folderOrNote);
  }
  function typeColor(app, type, path = SCHEMA_PATH) {
    return typeColorIn(schemaOf(app, path), type);
  }
  function dailyFolder(app, path = SCHEMA_PATH) {
    return dailyFolderIn({
      core: coreDailyFolder(app),
      schema: folderIn(schemaOf(app, path), DAILY_TYPE),
      exists: (p) => !!fileAt(app, p)
    });
  }
  function kitFor(app, owner, path = SCHEMA_PATH) {
    if (owner) watchSchema(app, owner, path);
    return {
      version: kitVersion,
      schema: () => schemaOf(app, path),
      load: (force = false) => loadSchema(app, path, force),
      source: () => schemaSource(app, path),
      onChange: (cb) => onSchemaChange(app, cb, path),
      typeOf: (file) => typeOf(app, file),
      folderOf: (type) => folderOf(app, type, path),
      stageOfFolder: (p) => stageOfFolder(app, p, path),
      typeColor: (type) => typeColor(app, type, path),
      dailyFolder: () => dailyFolder(app, path)
    };
  }
  var BADGE_SIZES = {
    20: { radius: 5, icon: 12 },
    24: { radius: 6, icon: 14 },
    28: { radius: 7, icon: 16 },
    40: { radius: 10, icon: 22 }
  };
  var BADGE_STATES = {
    plain: { fill: 16, edge: 40, icon: 100, glow: 0 },
    lit: { fill: 16, edge: 64, icon: 100, glow: 24 },
    quiet: { fill: 10, edge: 26, icon: 88, glow: 0 }
  };
  var BADGE_FILL = BADGE_STATES.plain.fill;
  var BADGE_EDGE = BADGE_STATES.plain.edge;
  var PAPER_PALETTE = {
    input: "#2C47C9",
    control: "#13794A",
    output: "#A0259F",
    refine: "#9A5A06",
    teams: "#5B3AC0"
  };
  var BADGE_FALLBACK_ICON = "file-text";
  function iconIn(schema, type) {
    for (let t = type, depth = 0; t && depth < 10; depth++) {
      const spec = schema.types?.[t];
      if (!spec) return null;
      if (typeof spec.icon === "string" && spec.icon.trim()) return spec.icon.trim();
      t = spec.extends;
    }
    return null;
  }
  var SIZES = [20, 24, 28, 40];
  var toSize = (n) => {
    const v = Number(n);
    if (!Number.isFinite(v)) return 28;
    return SIZES.reduce((best, s) => Math.abs(s - v) < Math.abs(best - v) ? s : best, 28);
  };
  function typeBadgeLook(schema, type, size = 28) {
    const s = toSize(size), dims = BADGE_SIZES[s];
    const spec = type ? schema.types?.[type] : void 0;
    const c = spec ? typeColorIn(schema, type) : null;
    const label = typeof spec?.label === "string" && spec.label.trim() ? spec.label.trim() : type;
    const ink = c ? c.key ? `var(--ik-place-${c.key}, ${c.hex})` : c.hex : "";
    const paperHex = c?.key ? PAPER_PALETTE[c.key] : void 0;
    const paper = c ? c.key ? `var(--ik-place-${c.key}, ${paperHex ?? `color-mix(in srgb, ${c.hex} 62%, #090A0C)`})` : `color-mix(in srgb, ${c.hex} 62%, #090A0C)` : "";
    return {
      type,
      known: !!spec,
      label,
      icon: (spec ? iconIn(schema, type) : null) ?? BADGE_FALLBACK_ICON,
      size: s,
      radius: dims.radius,
      iconSize: dims.icon,
      key: c?.key ?? null,
      hex: c?.hex ?? null,
      ink,
      paper
    };
  }
  function typeBadge(el, o) {
    const schema = o.schema ?? (o.app ? schemaOf(o.app) : defaultSchema());
    const look = typeBadgeLook(schema, o.type, o.size ?? 28);
    const b = newEl(el, "span");
    const cls = ["ik-badge", `ik-badge--${look.size}`];
    if (!look.ink) cls.push("is-neutral");
    if (o.state === "lit" || o.state === "quiet") cls.push(`is-${o.state}`);
    if (o.dashed) cls.push("is-dashed");
    if (o.cls) cls.push(o.cls);
    b.className = cls.join(" ");
    if (look.type) b.setAttribute("data-type", look.type);
    if (look.ink) b.style.setProperty("--ik-badge-ink", look.ink);
    if (look.paper) b.style.setProperty("--ik-badge-paper", look.paper);
    if (o.label === false || !look.label) b.setAttribute("aria-hidden", "true");
    else {
      b.setAttribute("role", "img");
      b.setAttribute("aria-label", look.label);
      b.setAttribute("title", look.label);
    }
    drawIcon(b, o.icon ?? look.icon);
    el.appendChild(b);
    return b;
  }
  function objectAvatar(el, o) {
    const schema = o.schema ?? schemaOf(o.app);
    const type = o.type ?? typeOf(o.app, o.file ?? null) ?? "";
    const size = o.size ?? 28;
    const badge = () => typeBadge(el, { type, size, schema, state: o.state, label: o.label === false ? false : void 0, cls: o.cls });
    const shape = avatarShapeIn(schema, type);
    const src = shape ? avatarSrc(o.app, o.file) : null;
    if (!shape || !src) return badge();
    const doc = docOf(el);
    const box = newEl(doc, "span");
    box.className = ["ik-avatar", `is-${shape}`, o.cls ?? ""].filter(Boolean).join(" ");
    box.style.setProperty("--ik-avatar-size", `${size}px`);
    if (shape === "square") box.style.setProperty("--ik-avatar-radius", `${avatarRadius(size)}px`);
    box.setAttribute("data-type", type);
    const name = typeof o.label === "string" ? o.label : "";
    if (o.label === false || !name) box.setAttribute("aria-hidden", "true");
    else {
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", name);
    }
    const img = newEl(doc, "img");
    img.alt = "";
    img.draggable = false;
    img.decoding = "async";
    img.src = src;
    img.addEventListener("error", () => {
      const holder = newEl(doc, "span");
      box.replaceWith(holder);
      const b = typeBadge(holder, { type, size, schema, state: o.state, label: o.label === false ? false : void 0, cls: o.cls });
      holder.replaceWith(b);
    }, { once: true });
    box.appendChild(img);
    el.appendChild(box);
    return box;
  }
  return __toCommonJS(index_exports);
})();
/* ICOR kit: END */
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/obsidian.js
var {
  Plugin,
  PluginSettingTab,
  Setting,
  FuzzySuggestModal,
  AbstractInputSuggest,
  Modal,
  ButtonComponent,
  getIcon,
  getIconIds,
  setIcon,
  setTooltip,
  Notice,
  TFolder,
  Platform,
  Menu,
  FileView,
  ItemView,
  MarkdownView,
  editorLivePreviewField,
  editorInfoField
} = require("obsidian");
async function codemirror() {
  try {
    const [view, state, language] = await Promise.all([Promise.resolve().then(() => __toESM(require("@codemirror/view"), 1)), Promise.resolve().then(() => __toESM(require("@codemirror/state"), 1)), Promise.resolve().then(() => __toESM(require("@codemirror/language"), 1))]);
    return view && view.ViewPlugin && state && state.StateEffect && language && language.syntaxTree ? { view, state, language } : null;
  } catch {
    return null;
  }
}

// src/switches.js
var SWITCHES = [
  /* Every switch reads as "is this on". The theme's classes do not all point
     the same way - some are present-means-hidden, some present-means-off - so
     `on` says which class state the switch's ON position maps to. The user
     never sees a negative; the class does the negating. */
  {
    key: "showRibbon",
    cls: "icor-hide-ribbon",
    on: "absent",
    name: "Left ribbon",
    desc: "The thin column of icons on the far left, where every ICOR for Life plugin keeps its icon. Right-click it to reorder or hide single icons."
  },
  {
    key: "showControls",
    cls: "icor-scaffold-chrome",
    on: "absent",
    name: "Obsidian's own file controls",
    desc: "The vault switcher at the bottom of the sidebar, and New note, New folder and Change sort order in the file explorer's button row, while that row is shown."
  },
  {
    key: "showBanner",
    cls: "icor-hide-banner",
    on: "absent",
    name: "ICOR for Life banner",
    desc: "The banner above the folder tree."
  },
  {
    key: "roomIcons",
    cls: "icor-rooms-off",
    on: "absent",
    name: "Folder icons and colours",
    desc: "Folders carry an icon and a colour: each ICOR stage its own (Input, Control, Output), and any folder you give one below. Off, every folder has Obsidian's default look."
  },
  {
    key: "handwriting",
    cls: "inkline-no-hand",
    on: "absent",
    name: "Handwritten layer",
    desc: "Blockquotes, note/tip/quote callouts and %%comments%% render in handwriting. Off, they use the body face."
  }
];
var LEGACY_KEYS = {
  hideRibbon: "showRibbon",
  reduceChrome: "showControls",
  hideBanner: "showBanner",
  roomsOff: "roomIcons",
  noHand: "handwriting"
};
var PALETTE = [
  { key: "teams", name: "Purple", ink: "#8863f3", paper: "#5b3ac0" },
  { key: "gold", name: "Gold", ink: "#e6c77e", paper: "#7d6220" },
  { key: "ai", name: "Teal", ink: "#1fc2b2", paper: "#0b7c72" },
  { key: "yellow", name: "Yellow", ink: "#c2a35c", paper: "#7f662f" },
  { key: "terracotta", name: "Terracotta", ink: "#c2765a", paper: "#9e4526" },
  { key: "cyan", name: "Cyan", ink: "#7a99a1", paper: "#4e6b73" },
  { key: "success", name: "Sage", ink: "#7d9a7f", paper: "#5e7a60" },
  { key: "burgundy", name: "Burgundy", ink: "#a87795", paper: "#7c5570" },
  { key: "indigo", name: "Indigo", ink: "#8087a6", paper: "#565e7e" },
  { key: "rose", name: "Rose", ink: "#b57a86", paper: "#8f5560" }
];
var SAGE = PALETTE.find((p) => p.key === "success");

// src/stages.js
function builtinStages() {
  return IcorKit.defaultSchema().stages || {};
}
var LEGACY_STAGE_FOLDERS = {
  "02 Planner": "output",
  "04 Inner World": "control",
  "05 Assets": "control",
  "06 Outer World": "control",
  "07 Databases": "control",
  "02 Inner World": "control",
  "03 Outer World": "control",
  "04 Assets": "control",
  "05 Databases": "control",
  "06 Planner": "output"
};
var FOLDER_ICONS = {
  "00 Inbox": "inbox",
  "01 Daily Notes": "pencil",
  "02 Journal": "notebook-pen",
  "03 My Life": "heart",
  "04 Notes": "sprout",
  "05 Contacts": "users",
  "06 Sources": "globe",
  "07 Planner": "calendar-range",
  "08 Workbench": "hammer",
  "09 AI": "sparkles",
  "10 Files": "package",
  "11 Databases": "database",
  "02 Inner World": "sprout",
  "03 Outer World": "globe",
  "04 Assets": "package",
  "05 Databases": "database",
  "06 Planner": "calendar-range",
  "02 Planner": "calendar-range",
  "04 Inner World": "sprout",
  "05 Assets": "package",
  "06 Outer World": "globe",
  "07 Databases": "database"
};
var SUBFOLDER_ICONS = {
  "Scanner Inbox": "scan-line",
  /* 01 Inbox */
  "Key Elements": "landmark",
  /* 02 My Life */
  "Goals": "target",
  "Projects": "folder-kanban",
  "Topics": "library",
  "Habits": "repeat",
  "Meetings": "messages-square",
  /* 04 Notes */
  "Highlights": "highlighter",
  "ICOR Journey Notes": "route",
  "Artifacts": "app-window",
  "Images": "image",
  /* 10 Files; Videos also under 04 Notes */
  "Videos": "video",
  "Audio": "music",
  "Documents": "file-text",
  "People": "user",
  /* 05 Contacts */
  "Companies": "building-2",
  "Done": "archive",
  /* 08 Workbench */
  "Bots": "bot",
  /* 09 AI */
  "Skills": "book-open-check",
  "Routines": "calendar-clock",
  "Log": "scroll-text",
  "Conversations": "message-circle",
  "Reviews": "refresh-cw"
};
var LEGACY_SUBFOLDER_ICONS = {
  "Outer World": "globe",
  "Contacts": "users",
  "Journal": "notebook-pen",
  "My Life": "heart"
};
function topIcon(name) {
  for (const n of IcorKit.folderVariants(name)) if (FOLDER_ICONS[n]) return FOLDER_ICONS[n];
  return "folder";
}
function subfolderIcons(stageMap) {
  return stageMap && stageMap.fromSchema ? SUBFOLDER_ICONS : Object.assign({}, SUBFOLDER_ICONS, LEGACY_SUBFOLDER_ICONS);
}
var PAPER_GROUND = [246, 243, 236];
function luminance(rgb) {
  const lin = (c) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(rgb[0]) + 0.7152 * lin(rgb[1]) + 0.0722 * lin(rgb[2]);
}
function paperTone(hex) {
  const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const ground = luminance(PAPER_GROUND);
  for (let k = 100; k >= 0; k--) {
    const m = rgb.map((c) => Math.round(c * k / 100));
    if ((ground + 0.05) / (luminance(m) + 0.05) >= 4.5) return `#${m.map((c) => c.toString(16).padStart(2, "0")).join("")}`;
  }
  return "#090a0c";
}
function hexColor(v) {
  if (typeof v !== "string") return null;
  const m = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(v.trim());
  if (!m) return null;
  const h = m[1].length === 3 ? m[1].split("").map((c) => c + c).join("") : m[1];
  return `#${h.toLowerCase()}`;
}
function buildStageMap(schema) {
  const s = schema && typeof schema === "object" ? schema : {};
  const own = s.stages && typeof s.stages === "object" && !Array.isArray(s.stages) ? s.stages : null;
  const builtin = builtinStages();
  const source = own || builtin;
  const stages = [];
  const byFolder = /* @__PURE__ */ new Map();
  for (const [key, raw] of Object.entries(source)) {
    if (!/^[a-z][a-z0-9-]*$/.test(key) || !raw || !Array.isArray(raw.folders) || !raw.folders.length) continue;
    const color = hexColor(raw.color) || hexColor(builtin[key] && builtin[key].color);
    if (!color) continue;
    const fallbackLabel = builtin[key] && builtin[key].label ? builtin[key].label : key.charAt(0).toUpperCase() + key.slice(1);
    const stage = {
      key,
      label: typeof raw.label === "string" && raw.label.trim() ? raw.label.trim() : fallbackLabel,
      color,
      colorPaper: paperTone(color),
      folders: raw.folders.filter((f) => typeof f === "string" && f && !f.includes("/"))
    };
    stages.push(stage);
  }
  for (const st of stages) for (const f of st.folders) if (!byFolder.has(f)) byFolder.set(f, st);
  for (const st of stages) for (const f of st.folders) for (const v of IcorKit.folderVariants(f)) if (!byFolder.has(v)) byFolder.set(v, st);
  if (!own) {
    for (const [name, key] of Object.entries(LEGACY_STAGE_FOLDERS)) {
      const stage = stages.find((x) => x.key === key);
      if (stage && !byFolder.has(name)) byFolder.set(name, stage);
    }
  }
  const d = s.folders && typeof s.folders === "object" ? s.folders : s.rooms && typeof s.rooms === "object" ? s.rooms : {};
  const descriptions = {};
  for (const [k, v] of Object.entries(d)) if (typeof v === "string") descriptions[k] = v;
  for (const [k, v] of Object.entries(Object.assign({}, descriptions))) for (const n of IcorKit.folderVariants(k)) if (!(n in descriptions)) descriptions[n] = v;
  const palette = buildPalette(s, stages);
  return { stages, byFolder, descriptions, fromSchema: !!own, palette, typeFolders: buildTypeFolders(s, palette) };
}
function buildPalette(s, stages) {
  const out = /* @__PURE__ */ new Map();
  for (const st of stages) out.set(st.key, { key: st.key, name: st.label, ink: st.color, paper: st.colorPaper });
  for (const [key, raw] of Object.entries(IcorKit.paletteIn(s))) {
    if (out.has(key) || !/^[a-z][a-z0-9-]*$/.test(key)) continue;
    const ink = hexColor(raw);
    if (!ink) continue;
    const known = PALETTE.find((p) => p.ink === ink);
    out.set(key, { key, name: known ? known.name : key.charAt(0).toUpperCase() + key.slice(1), ink, paper: known ? known.paper : paperTone(ink) });
  }
  return out;
}
function typeColour(s, palette, id, raw) {
  if (typeof raw !== "string" || !raw.trim()) return null;
  const c = IcorKit.typeColorIn(s, id);
  const ink = c && hexColor(c.hex);
  if (!ink) return null;
  const p = c.key ? palette.get(c.key) : null;
  if (p) return { key: p.key, name: p.name, ink: p.ink, paper: p.paper };
  const known = PALETTE.find((x) => x.ink === ink);
  if (c.key) return { key: c.key, name: known ? known.name : c.key.charAt(0).toUpperCase() + c.key.slice(1), ink, paper: known ? known.paper : paperTone(ink) };
  return { key: null, name: ink, ink, paper: paperTone(ink) };
}
function buildTypeFolders(s, palette) {
  const out = /* @__PURE__ */ new Map();
  const clash = /* @__PURE__ */ new Set();
  const types = s.types && typeof s.types === "object" && !Array.isArray(s.types) ? s.types : {};
  for (const [id, spec] of Object.entries(types)) {
    if (!spec || typeof spec !== "object" || typeof spec.folder !== "string") continue;
    const folder = IcorKit.folderIn(s, id);
    const colour = folder && typeColour(s, palette, id, spec.color);
    if (!colour) continue;
    const label2 = typeof spec.label === "string" && spec.label.trim() ? spec.label.trim() : id;
    const had = out.get(folder);
    if (had && had.ink !== colour.ink) clash.add(folder);
    else if (!had) out.set(folder, Object.assign({ type: id, label: label2 }, colour));
  }
  for (const f of clash) out.delete(f);
  for (const [folder, t] of [...out]) for (const v of IcorKit.folderVariants(folder)) if (!out.has(v)) out.set(v, t);
  return out;
}
function typeFolderOf(stageMap, path) {
  const tf = stageMap && stageMap.typeFolders;
  if (!tf || !tf.size) return null;
  const parts = path.split("/");
  for (let i = parts.length; i > 0; i--) {
    const hit = tf.get(parts.slice(0, i).join("/"));
    if (hit) return hit;
  }
  return null;
}
function stageLook(stageMap, path) {
  if (!stageMap || typeof path !== "string" || !path) return null;
  const parts = path.split("/");
  const stage = stageMap.byFolder.get(parts[0]);
  if (!stage) return null;
  const type = typeFolderOf(stageMap, path);
  const color = type ? type.ink : stage.color;
  const colorPaper = type ? type.paper : stage.colorPaper;
  if (parts.length === 1) {
    return { stage, type, defaults: { path, kind: "room", color, colorPaper, icon: topIcon(path), label: path.replace(/^\d{2}\s+/, "") } };
  }
  const name = parts[parts.length - 1];
  return { stage, type, defaults: { path, kind: "family", color, colorPaper, icon: subfolderIcons(stageMap)[name] || "folder", label: "" } };
}
function lookWords(look) {
  if (!look) return "";
  const own = look.type && look.type.ink !== look.stage.color;
  return own ? `${look.stage.label} stage, in the colour of ${typeNoun(look.type.label)} (${look.type.name})` : `${look.stage.label} stage`;
}
function typeNoun(label2) {
  const l = label2.toLowerCase();
  return /(s|x|ch|sh)$/.test(l) ? `${l}es` : /[^aeiou]y$/.test(l) ? `${l.slice(0, -1)}ies` : `${l}s`;
}
var LOOKS = [
  ["family", "Coloured name and icon"],
  ["room", "Block with a label"],
  ["none", "Obsidian's own look"]
];
var FOLDER_LOOK_TITLE = "Colour, icon and label…";

// src/defaults.js
var DEFAULT_SETTINGS = {
  showRibbon: true,
  ribbonBack: true,
  showControls: true,
  showBanner: true,
  roomIcons: true,
  handwriting: true,
  /* [{ path, kind, color, colorPaper, icon, label }] */
  folders: [],
  /* the core Outline: 0 lists every level, 1-6 stop at that nesting depth */
  outlineDepth: 0,
  /* the fullscreen button on rendered mermaid diagrams */
  diagramsEnabled: true,
  /* the status bar folds away to a round button at the bottom right; off
     leaves Obsidian's bar exactly as it is */
  statusBarCollapsible: true,
  /* the fold itself, remembered across reloads */
  statusBarCollapsed: false,
  /* folded, the round button is invisible until the pointer comes near it
     (or it has keyboard focus); off, it is always visible */
  statusBarButtonOnHover: true,
  /* INKLINE's Look: 'gradient' (lit plates and glass) or 'flat' (ink and paper); the theme reads the class */
  look: "gradient",
  /* _System (schema, templates, skills, tools) in the file tree; hidden by default, it is still there */
  showSystem: false,
  /* 1.10.0: fold the sidebars when the window narrows past the note's room (flow qualification X2) */
  narrowFold: true,
  /* the file explorer's own button row (New note, New folder, sort, auto-reveal, collapse); hidden by default, with
     Collapse all and Show the open note in the left ribbon instead (2026-11-23) */
  showExplorerButtons: false,
  /* where a note's properties show: 'top' (Obsidian's way), 'collapsed' (on top, folded), 'bottom' (under the note),
     'sidebar' (hidden in notes: Obsidian's own Properties in document: Hidden, and its File properties panel) */
  properties: "top",
  /* the left ribbon in sections (2026-11-29; 1.5.0, 2026-12-03): Home (ICOR Focus) first, the pinned icons, then
     a More button that unfolds every other icon, ICOR's first and Obsidian's own after a hairline. Pinned by the key
     Obsidian gives an icon (`<plugin id>:<title>`, see resolvePins); new installs start with Start here, More folded. */
  ribbonSections: true,
  ribbonPinned: [
    "daily-notes:Open today's daily note",
    "icor-for-life-scratchpad:Quick capture",
    "icor-for-life-journal:Open the journal",
    "icor-for-life-planner:Open the Planner",
    "icor-for-life-chat:ICOR Agents",
    "icor-for-life-objects:New object"
  ],
  /* the icon each pin had, so a renamed icon of a plugin with several finds its pin */
  ribbonPinIcons: {},
  ribbonMoreOpen: false,
  /* Obsidian's own icons: 'more' (in More, after ICOR's) or 'hide' (Obsidian's own hidden flag) */
  ribbonObsidianIcons: "more",
  ribbonHiddenByIcor: [],
  ribbonObsidianSeen: [],
  /* a member still on the pins from before 1.5.0 is offered Start here once */
  ribbonStartHereOffered: false,
  /* 1.5.1: the row of tabs scrolls to the active tab when it sits outside the row (see keepTabInView) */
  keepActiveTabInView: true,
  /* 1.6.0: .html and .htm in the file tree, the quick switcher and search, opened in a sandboxed tab (see VIEW_HTML) */
  openHtml: true,
  workflowBadge: true,
  workflowColour: false,
  externalAssets: false,
  /* 1.7.0 (INKLINERL): the left navigation, dense (30 px rows, the stage colour in the icon, a small header instead of
     the banner, the groups set apart by space since 1.7.2) or 'rooms' (the coloured blocks and the banner, as before) */
  navStyle: "dense",
  /* 1.7.0: Obsidian's own command palette and quick switcher, grouped (Recent, Commands, Notes) with the plugin as quiet
     meta, the note's type glyph and folder, and the keys shown quietly. Obsidian's keys and choices stay its own. */
  quickBar: true,
  /* 1.7.0: the keys that do the same thing, quietly, on Obsidian's file menu; Delete in the text colour */
  menuKeys: true,
  /* 1.8.0 (ICOR-67): the App navigation, a tab in the left sidebar (see APP_NAV_VIEW). A new ICOR vault and an updated
     one turn it on once (appNavFirstRun); a plain vault leaves it off. */
  appNav: false,
  /* the ribbon hidden while the App navigation is the sidebar's shown tab; back as the rail when the sidebar folds */
  ribbonInNav: false,
  /* the card "Your ribbon is in here now": 'pending' after an update, 'done' once answered, 'none' otherwise */
  appNavOffer: "none",
  /* which tab the left sidebar shows on start: 'last' (Obsidian remembers), 'nav' or 'files' */
  appNavOnStart: "last",
  /* the four counts (Inbox, Planner today, Projects started, Sources not read) */
  appNavCounts: true,
  /* rows hidden from the navigation (a place's key, or a tool's ribbon key) */
  appNavHidden: [],
  /* the person closed the App navigation's tab (it is not put back on start; the command or the setting brings it) */
  appNavClosed: false,
  /* which folds are open: My Life, ICOR Agents, Tools, the tools under "N more", myICOR's pages */
  appNavFolds: {},
  /* 1.8.0 (ICOR-65): the chapter rail on notes with a few headings or more */
  chapters: true,
  /* 1.12.0: Write's faint hint (esc to leave, # to make an object) kept away */
  writeHideHint: false,
  /* 2.1.0: formatting marks (**, *, ==, ~~, backticks, link brackets) stay hidden in Live Preview, even under the cursor */
  hideMarks: true
};
var FROM_OBJECTS = ["look", "showSystem", "properties"];
var PROPERTY_PLACES = ["top", "collapsed", "bottom", "sidebar"];
var LOOK_CLASSES = { gradient: "inkline-gradient", flat: "inkline-flat" };
var HIDE_SYSTEM_CLASS = "icor-hide-system";
var PROPS_BOTTOM_CLASS = "icor-props-bottom";
var PROPS_FOLD_CLASS = "icor-props-folding";
var OUTLINE_DEPTH_PREFIX = "icor-outline-depth-";

// src/explorer.js
var EXPLORER_BUTTONS_CLASS = "icor-hide-explorer-buttons";
var REVEAL_COMMAND = "file-explorer:reveal-active-file";
var EXPLORER_ROW = ".nav-buttons-container";
var REVEAL_ICON = "navigation";
var REVEAL_LABEL = "Show the open note in the file tree";
var COLLAPSE_ICON = "chevrons-down-up";
var EXPAND_ICON = "chevrons-up-down";
var COLLAPSE_LABEL = "Collapse all folders";
var RIBBON_BOTTOM = [COLLAPSE_LABEL, REVEAL_LABEL];
var RIBBON_BOTTOM_KEYS = RIBBON_BOTTOM.map((t) => `icor-for-life-interface:${t}`);
var EXPAND_LABEL = "Expand all folders";

// src/ribbon.js
var RIBBON_HOME_PLUGIN = "icor-for-life-focus";
var FOCUS_TODAY_COMMAND = "icor-for-life-focus:open-focus-today";
var FOCUS_MAP_COMMAND = "icor-for-life-focus:open-focus-map";
var RIBBON_HOME_PREFIX = "Home · ";
var CHAT_KEY = "icor-for-life-chat:ICOR Agents";
var CHAT_KEY_OLD = "icor-for-life-chat:Holista AI";
var SAME_ICON = [[CHAT_KEY, CHAT_KEY_OLD]];
var sameIcon = (a, b) => a === b || SAME_ICON.some((g) => g.includes(a) && g.includes(b));
var START_HERE = DEFAULT_SETTINGS.ribbonPinned.slice();
var OLD_DEFAULT_PINS = [
  "daily-notes:Open today's daily note",
  "icor-for-life-journal:Open the journal",
  "icor-for-life-planner:Open the Planner",
  CHAT_KEY_OLD,
  "canvas:Create new canvas"
];
var LEGACY_PINS = {
  "Open today's daily note": "daily-notes:Open today's daily note",
  "Open the journal": "icor-for-life-journal:Open the journal",
  "Open the Planner": "icor-for-life-planner:Open the Planner",
  "AI chat": CHAT_KEY,
  "ICOR AI Chat": CHAT_KEY,
  "ICOR AI chat": CHAT_KEY,
  "Open AI chat": CHAT_KEY,
  "Holista AI": CHAT_KEY,
  "ICOR Agents": CHAT_KEY,
  "Create new canvas": "canvas:Create new canvas",
  "Open Focus": "icor-for-life-focus:Open Focus",
  "Open the Focus map": "icor-for-life-focus:Open Focus",
  "New object": "icor-for-life-objects:New object",
  "Quick capture": "icor-for-life-scratchpad:Quick capture",
  "Open highlights panel": "icor-for-life-pdf-annotation:Open highlights panel",
  "New handwritten note": "icor-for-life-ink:New handwritten note",
  "Open database dashboards": "icor-for-life-sqlite-viewer:Open database dashboards",
  "Open dashboards": "icor-for-life-sqlite-viewer:Open database dashboards",
  Terminal: "icor-for-life-terminal:Terminal",
  "Open myICOR dashboard": "icor-for-life-connect:Open myICOR dashboard"
};
var ICOR_MORE_ORDER = ["canvas:Create new canvas", "icor-for-life-canvases", "icor-for-life-ink", "icor-for-life-pdf-annotation", "icor-for-life-sqlite-viewer", "icor-for-life-terminal", "icor-for-life-connect"];
var RIBBON_COMMANDS = Object.freeze({ "canvas:Create new canvas": "canvas:new-file" });
var ICOR_CORE_KEYS = ["daily-notes:Open today's daily note", "canvas:Create new canvas"];
var CORE_PLUGINS = [
  "switcher",
  "graph",
  "canvas",
  "daily-notes",
  "templates",
  "command-palette",
  "zk-prefixer",
  "bases",
  "random-note",
  "audio-recorder",
  "slides",
  "publish",
  "sync",
  "workspaces",
  "markdown-importer",
  "file-explorer",
  "global-search",
  "bookmarks",
  "webviewer"
];
var RIBBON_TONES = {
  "daily-notes": "input",
  "icor-for-life-scratchpad": "input",
  "icor-for-life-journal": "input",
  "icor-for-life-ink": "input",
  "icor-for-life-objects": "control",
  "icor-for-life-pdf-annotation": "control",
  "icor-for-life-sqlite-viewer": "control",
  canvas: "control",
  "icor-for-life-canvases": "control",
  "icor-for-life-outliner": "control",
  "icor-for-life-planner": "output",
  "icor-for-life-focus": "refine",
  "icor-for-life-chat": "refine",
  "icor-for-life-terminal": "refine",
  "icor-for-life-connect": "refine"
};
var PIN_KEY = /^[a-z0-9][a-z0-9._-]*:./;
var pluginOfKey = (k) => PIN_KEY.test(String(k)) ? String(k).slice(0, String(k).indexOf(":")) : null;
var titleOfKey = (k) => PIN_KEY.test(String(k)) ? String(k).slice(String(k).indexOf(":") + 1) : String(k);
function migratePins(list) {
  const out = [];
  for (const p of Array.isArray(list) ? list : []) {
    if (typeof p !== "string" || !p) continue;
    const k = PIN_KEY.test(p) ? p : LEGACY_PINS[p] || p;
    if (!out.includes(k)) out.push(k);
  }
  return out;
}
var samePins = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((k, i) => k === b[i]);
var pinsAlike = (a, b) => Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((k, i) => sameIcon(k, b[i]));
var sameMap = (a, b) => {
  const ka = Object.keys(a || {}).sort(), kb = Object.keys(b || {}).sort();
  return samePins(ka, kb) && ka.every((k) => a[k] === b[k]);
};
function resolvePins(items, pinned, icons) {
  const seen = icons && typeof icons === "object" ? icons : {};
  const used = /* @__PURE__ */ new Set();
  const match = pinned.map(() => -1);
  pinned.forEach((k, p) => {
    const i = items.findIndex((it, j) => !used.has(j) && it.id === k);
    if (i >= 0) {
      match[p] = i;
      used.add(i);
    }
  });
  pinned.forEach((k, p) => {
    if (match[p] >= 0) return;
    const i = items.findIndex((it, j) => !used.has(j) && it.present && sameIcon(it.id, k));
    if (i >= 0) {
      match[p] = i;
      used.add(i);
    }
  });
  pinned.forEach((k, p) => {
    if (match[p] >= 0 || PIN_KEY.test(k)) return;
    const i = items.findIndex((it, j) => !used.has(j) && it.present && it.title === k);
    if (i >= 0) {
      match[p] = i;
      used.add(i);
    }
  });
  pinned.forEach((k, p) => {
    if (match[p] >= 0) return;
    const plugin = pluginOfKey(k);
    if (!plugin) return;
    let cands = items.map((it, j) => j).filter((j) => !used.has(j) && items[j].present && pluginOfKey(items[j].id) === plugin && !pinned.includes(items[j].id));
    if (cands.length > 1 && seen[k]) cands = cands.filter((j) => items[j].icon === seen[k]);
    if (cands.length === 1) {
      match[p] = cands[0];
      used.add(cands[0]);
    }
  });
  const out = [];
  const outIcons = {};
  pinned.forEach((k, p) => {
    const key = match[p] >= 0 ? items[match[p]].id : k;
    if (out.includes(key)) return;
    out.push(key);
    if (match[p] >= 0 && items[match[p]].icon) outIcons[key] = items[match[p]].icon;
    else if (seen[k]) outIcons[key] = seen[k];
  });
  return { match, pinned: out, icons: outIcons, changed: !samePins(out, pinned) };
}
function ribbonFamily(id, core) {
  if (RIBBON_BOTTOM_KEYS.includes(id)) return "obsidian";
  if (ICOR_CORE_KEYS.includes(id)) return "icor";
  const plugin = pluginOfKey(id) || "";
  if (/^icor-for-life-/.test(plugin)) return "icor";
  if ((core || CORE_PLUGINS).includes(plugin)) return "obsidian";
  return "other";
}
function ribbonPlan(items, pinned, opts = {}) {
  const match = opts.match || resolvePins(items, pinned, {}).match;
  const pinAt = /* @__PURE__ */ new Map();
  match.forEach((i, p) => {
    if (i >= 0 && !pinAt.has(i)) pinAt.set(i, p);
  });
  const home = items.findIndex((it) => it.present && !it.hidden && pluginOfKey(it.id) === RIBBON_HOME_PLUGIN);
  const rank = (id) => {
    const at = ICOR_MORE_ORDER.findIndex((k) => k === id || k === pluginOfKey(id));
    return at < 0 ? ICOR_MORE_ORDER.length : at;
  };
  let firstObsidian = null;
  const plan = items.map((it, i) => {
    if (!it.present || it.hidden) return null;
    if (i === home) return { group: "home", order: 0 };
    if (pinAt.has(i)) return { group: "pinned", order: 10 + pinAt.get(i) };
    const fam = ribbonFamily(it.id, opts.core);
    if (fam === "icor") return { group: "more", family: "icor", order: 200 + rank(it.id) * 100 + Math.min(i, 99) };
    if (fam === "other") return { group: "more", family: "other", order: 1e3 + i };
    const b = RIBBON_BOTTOM_KEYS.indexOf(it.id);
    const p = { group: "more", family: "obsidian", order: b >= 0 ? 3e3 + b : 2e3 + i };
    if (!firstObsidian || p.order < firstObsidian.order) firstObsidian = p;
    return p;
  });
  if (firstObsidian && plan.some((p) => p && p.group === "more" && p.family !== "obsidian")) firstObsidian.firstObsidian = true;
  return plan;
}
function obsidianIconsPlan(items, mode, state = {}, core) {
  const hiddenByIcor = Array.isArray(state.hiddenByIcor) ? state.hiddenByIcor.slice() : [];
  const seen = Array.isArray(state.seen) ? state.seen.slice() : [];
  const hide = [];
  const show = [];
  if (mode === "hide") {
    for (const it of items) {
      if (!it.present || ribbonFamily(it.id, core) !== "obsidian" || seen.includes(it.id)) continue;
      seen.push(it.id);
      if (!it.hidden) {
        hide.push(it.id);
        hiddenByIcor.push(it.id);
      }
    }
    return { hide, show, hiddenByIcor, seen };
  }
  const pending = [];
  for (const id of hiddenByIcor) {
    const it = items.find((x) => x.id === id);
    if (!it) {
      pending.push(id);
      continue;
    }
    if (it.hidden) show.push(id);
  }
  return { hide, show, hiddenByIcor: pending, seen: [] };
}
var homeLabel = (title) => RIBBON_HOME_PREFIX + (String(title || "Focus").replace(/^Open\s+(the\s+)?/i, "") || "Focus");

// src/status-bar.js
var STATUS_COLLAPSED_CLASS = "icor-status-bar-collapsed";
var STATUS_HOVER_CLASS = "icor-status-bar-hover-reveal";
var STATUS_ITEM_CLASS = "icor-status-bar-collapse";
var STATUS_FAB_CLASS = "icor-status-bar-expand";
var STATUS_ZONE_CLASS = "icor-status-bar-zone";
var STATUS_FAB_ICON = "chevron-left";
var STATUS_ITEM_ICON = "chevron-right";
var STATUS_FAB_LABEL = "Unfold status bar to the left";
var STATUS_ITEM_LABEL = "Fold status bar to the right";

// src/theme-bridge.js
var ICOR_MARKERS = [/^00 /, /^06 /];
var INKLINE_THEME = "ICOR for Life - INKLINE";
var STYLE_SETTINGS_ID = "obsidian-style-settings";
var MANAGED = "data-icor-managed";
var KIND = "data-icor-kind";
var STAGE_ATTR = "data-icor-stage";
var PROPS = ["--room-color", "--room-color-paper", "--room-icon", "--room-label"];
var BRANCH = "data-icor-branch";
var BRANCH_PROPS = ["--room-branch", "--room-branch-paper"];
function branchOf(row) {
  const el = row && row.parentElement;
  return el && el.classList && el.classList.contains("nav-folder") ? el : null;
}
function iconUrl(iconId) {
  const svg = getIcon(iconId) || getIcon(`lucide-${iconId}`) || getIcon(String(iconId).replace(/^lucide-/, ""));
  if (!svg) return null;
  const el = svg.cloneNode(true);
  el.removeAttribute("class");
  el.setAttribute("stroke", "black");
  el.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const src = el.outerHTML.replace(/currentColor/g, "black");
  return `url("data:image/svg+xml,${encodeURIComponent(src)}")`;
}

// src/active-tab.js
var TAB_ROW = ".workspace-tab-header-container-inner";
var TAB_STACKED = ".mod-stacked";
var TAB_SLACK = 1;
function tabScrollDelta(head, row) {
  if (!head || !row) return 0;
  if (head.left < row.left - TAB_SLACK) return head.left - row.left;
  if (head.right > row.right + TAB_SLACK) return Math.min(head.right - row.right, head.left - row.left);
  return 0;
}
function keepTabInView(header) {
  if (!header || typeof header.closest !== "function") return false;
  const row = header.closest(TAB_ROW);
  if (!row || header.closest(TAB_STACKED)) return false;
  const delta = tabScrollDelta(header.getBoundingClientRect(), row.getBoundingClientRect());
  if (!delta) return false;
  const win = header.ownerDocument && header.ownerDocument.defaultView;
  const still = !!(win && typeof win.matchMedia === "function" && win.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const left = Math.max(0, (Number(row.scrollLeft) || 0) + delta);
  if (typeof row.scrollTo === "function") row.scrollTo({ left, behavior: still ? "auto" : "smooth" });
  else row.scrollLeft = left;
  return true;
}

// src/web-pages.js
var VIEW_HTML = "icor-html-view";
var HTML_EXTENSIONS = ["html", "htm"];
var HTML_SANDBOX = "allow-scripts";
var HTML_COPY = {
  open: "Open in browser",
  reveal: "Reveal in folder",
  reload: "Reload",
  fallbackTitle: "Web page",
  noFile: "This page is no longer in the vault.",
  openFailed: "The page could not open in your browser.",
  taken: (owner) => `Interface leaves .html files to ${owner}, which opens them already.`
};
function folderOfPath(p) {
  const s = String(p || "");
  const i = s.lastIndexOf("/");
  return i >= 0 ? s.slice(0, i) : "";
}
function htmlReloadsOn(page, changed) {
  if (typeof page !== "string" || typeof changed !== "string" || !page || !changed) return false;
  if (changed === page) return true;
  if (/\.md$/i.test(changed)) return false;
  const dir = folderOfPath(page);
  return dir ? changed.startsWith(`${dir}/`) : !changed.includes("/");
}
function htmlAssetPath(pageFolder, ref) {
  if (typeof ref !== "string") return null;
  const r = ref.trim();
  if (!r || r.startsWith("#") || r.startsWith("//") || /^[a-z][a-z0-9+.-]*:/i.test(r)) return null;
  let clean = r.replace(/[?#].*$/, "");
  try {
    clean = decodeURI(clean);
  } catch (e) {
  }
  const parts = clean.startsWith("/") ? [] : String(pageFolder || "").split("/").filter(Boolean);
  for (const seg of clean.split("/")) {
    if (!seg || seg === ".") continue;
    if (seg === "..") {
      if (!parts.length) return null;
      parts.pop();
    } else parts.push(seg);
  }
  return parts.length ? parts.join("/") : null;
}
var HTML_MIME = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  gif: "image/gif",
  webp: "image/webp",
  avif: "image/avif",
  svg: "image/svg+xml",
  ico: "image/x-icon",
  bmp: "image/bmp",
  woff: "font/woff",
  woff2: "font/woff2",
  ttf: "font/ttf",
  otf: "font/otf",
  mp3: "audio/mpeg",
  m4a: "audio/mp4",
  wav: "audio/wav",
  ogg: "audio/ogg",
  mp4: "video/mp4",
  webm: "video/webm",
  json: "application/json",
  css: "text/css",
  js: "text/javascript",
  txt: "text/plain"
};
function htmlMimeOf(path) {
  const m = /\.([a-z0-9]+)$/i.exec(String(path || ""));
  return m && HTML_MIME[m[1].toLowerCase()] || "application/octet-stream";
}
function base64Of(buffer) {
  const bytes = new Uint8Array(buffer);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 32768));
  return typeof btoa === "function" ? btoa(bin) : Buffer.from(bin, "binary").toString("base64");
}
async function cssWithDataUrls(css, cssFolder, io) {
  const text = typeof css === "string" ? css : "";
  const re = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;
  const found = [];
  let m;
  while (m = re.exec(text)) found.push({ at: m.index, len: m[0].length, ref: m[2] });
  let out = "";
  let last = 0;
  for (const f of found) {
    const path = htmlAssetPath(cssFolder, f.ref);
    const data = path ? await io.dataUrl(path) : null;
    out += text.slice(last, f.at) + (data ? `url("${data}")` : text.slice(f.at, f.at + f.len));
    last = f.at + f.len;
  }
  return out + text.slice(last);
}
async function inlinePageAssets(html, pageFolder, io, DOMParserImpl) {
  const Parser = DOMParserImpl || (typeof DOMParser === "function" ? DOMParser : null);
  if (!Parser) return html;
  const doc = new Parser().parseFromString(String(html || ""), "text/html");
  for (const link of Array.from(doc.querySelectorAll("link[href]"))) {
    const rel = (link.getAttribute("rel") || "").toLowerCase().split(/\s+/);
    const path = htmlAssetPath(pageFolder, link.getAttribute("href"));
    if (!path) continue;
    if (rel.includes("stylesheet")) {
      const css = await io.text(path);
      if (css === null) continue;
      const style = doc.createElement("style");
      if (link.getAttribute("media")) style.setAttribute("media", link.getAttribute("media"));
      style.textContent = await cssWithDataUrls(css, folderOfPath(path), io);
      link.replaceWith(style);
    } else if (rel.includes("icon")) {
      const data = await io.dataUrl(path);
      if (data) link.setAttribute("href", data);
    }
  }
  for (const script of Array.from(doc.querySelectorAll("script[src]"))) {
    const path = htmlAssetPath(pageFolder, script.getAttribute("src"));
    const code = path ? await io.text(path) : null;
    if (code === null) continue;
    script.removeAttribute("src");
    script.textContent = code.replace(/<\/script/gi, "<\\/script");
  }
  for (const el of Array.from(doc.querySelectorAll('img[src], audio[src], video[src], source[src], track[src], input[type="image"][src], video[poster]'))) {
    for (const attr of ["src", "poster"]) {
      const path = el.hasAttribute(attr) ? htmlAssetPath(pageFolder, el.getAttribute(attr)) : null;
      const data = path ? await io.dataUrl(path) : null;
      if (data) el.setAttribute(attr, data);
    }
  }
  for (const style of Array.from(doc.querySelectorAll("style"))) {
    if (/url\(/i.test(style.textContent || "")) style.textContent = await cssWithDataUrls(style.textContent, pageFolder, io);
  }
  const doctype = doc.doctype ? `<!DOCTYPE ${doc.doctype.name}>` : "";
  return doctype + doc.documentElement.outerHTML;
}
function fileUrlOf(abs) {
  if (typeof abs !== "string" || !abs) return "";
  const p = abs.replace(/\\/g, "/");
  const parts = (p.startsWith("/") ? p : `/${p}`).split("/");
  return `file://${parts.map((seg, i) => i === 1 && /^[A-Za-z]:$/.test(seg) ? seg : encodeURIComponent(seg)).join("/")}`;
}
function electronShell() {
  if (!Platform || !Platform.isDesktopApp) return null;
  try {
    const req = typeof window !== "undefined" && window.require;
    const el = typeof req === "function" ? req("electron") : null;
    return el && el.shell || null;
  } catch (e) {
    return null;
  }
}
function htmlViewClass(FileViewBase) {
  return class IcorHtmlView extends FileViewBase {
    constructor(leaf, plugin) {
      super(leaf);
      this.plugin = plugin;
      this.frame = null;
      this.nameEl = null;
      this.reloadTimer = null;
      this.loads = 0;
    }
    getViewType() {
      return VIEW_HTML;
    }
    getIcon() {
      return "globe";
    }
    getDisplayText() {
      return this.file ? this.file.basename : HTML_COPY.fallbackTitle;
    }
    canAcceptExtension(ext) {
      return HTML_EXTENSIONS.includes(String(ext || "").toLowerCase());
    }
    async onOpen() {
      if (super.onOpen) await super.onOpen();
      this.contentEl.addClass("icor-html-view");
      const changed = (f) => {
        if (f && this.file && htmlReloadsOn(this.file.path, f.path)) this.scheduleReload();
      };
      this.registerEvent(this.app.vault.on("modify", changed));
      this.registerEvent(this.app.vault.on("create", changed));
      this.registerEvent(this.app.vault.on("delete", (f) => {
        if (f && this.file && f.path !== this.file.path) changed(f);
      }));
    }
    async onClose() {
      if (this.reloadTimer) window.clearTimeout(this.reloadTimer);
      this.reloadTimer = null;
      this.frame = null;
      this.body = null;
      if (super.onClose) await super.onClose();
    }
    async onLoadFile(file) {
      this.draw(file);
    }
    async onUnloadFile() {
      this.loads += 1;
      this.contentEl.empty();
      this.frame = null;
      this.body = null;
    }
    async onRename(file) {
      if (super.onRename) await super.onRename(file);
      if (this.nameEl) {
        this.nameEl.setText(file.name);
        this.nameEl.setAttribute("title", file.path);
      }
      if (this.frame) this.frame.setAttribute("title", file.name);
    }
    draw(file) {
      const el = this.contentEl;
      el.empty();
      const head = el.createDiv({ cls: "icor-html-head" });
      this.nameEl = head.createDiv({ cls: "icor-html-name", text: file.name, attr: { title: file.path } });
      const actions2 = head.createDiv({ cls: "icor-html-actions" });
      const button = (icon, label2, run) => {
        const b = actions2.createEl("button", { cls: "icor-html-btn", attr: { type: "button", "aria-label": label2 } });
        const ic = b.createSpan({ cls: "icor-html-btn-icon" });
        if (typeof setIcon === "function") setIcon(ic, icon);
        b.createSpan({ cls: "icor-html-btn-label", text: label2 });
        b.addEventListener("click", () => {
          void run();
        });
        return b;
      };
      button("rotate-cw", HTML_COPY.reload, () => this.reload()).addClass("icor-html-btn-icon-only");
      if (this.plugin.canOpenHtmlInBrowser()) button("globe", HTML_COPY.open, () => this.plugin.openHtmlInBrowser(this.file));
      if (this.plugin.canRevealHtml()) button("folder-open", HTML_COPY.reveal, () => this.plugin.revealHtml(this.file));
      this.body = el.createDiv({ cls: "icor-html-body" });
      this.frame = null;
      this.mountFrame(0);
    }
    /* A new frame for every load, made once the view is in the window, with the page as its srcdoc and the page's
       own pieces inside it (inlinePageAssets). Not the file's app:// address as src: Obsidian serves the vault's
       files only to Obsidian's own origin, so a sandboxed frame with an origin of its own gets Chromium's error page
       instead (seen 2026-12-04, Obsidian 1.15, in the Demo vault), and its stylesheet and script would not arrive
       either. The sandbox goes on before the page, so it never runs outside it. */
    async mountFrame(tries) {
      const body = this.body;
      const file = this.file;
      if (!body || !file) return;
      if (body.isConnected === false) {
        if (tries < 50) window.setTimeout(() => {
          if (this.body === body) void this.mountFrame(tries + 1);
        }, 20);
        return;
      }
      const load = ++this.loads;
      let page;
      try {
        page = await inlinePageAssets(await this.app.vault.read(file), folderOfPath(file.path), this.assetReader());
      } catch (e) {
        page = `<p>${HTML_COPY.noFile}</p>`;
      }
      if (load !== this.loads || this.body !== body || this.file !== file) return;
      const frame = body.createEl("iframe", {
        cls: "icor-html-frame",
        attr: { sandbox: HTML_SANDBOX, referrerpolicy: "no-referrer", title: file.name }
      });
      if (!this.plugin.settings?.externalAssets) {
        const policy = "default-src 'none'; script-src 'unsafe-inline' data: blob:; style-src 'unsafe-inline' data:; img-src data: blob:; font-src data:; media-src data: blob:; base-uri 'none'; form-action 'none'";
        page = '<!doctype html><meta http-equiv="Content-Security-Policy" content="' + policy + '">' + page;
      }
      frame.setAttribute("srcdoc", page);
      const old = this.frame;
      this.frame = frame;
      if (old) old.remove();
    }
    /* Reads the page's pieces from the vault, through Obsidian (never Node), each at most once per load. */
    assetReader() {
      const vault = this.app.vault;
      const adapter = vault.adapter;
      const MAX = 20 * 1024 * 1024;
      return {
        text: async (path) => {
          try {
            return await adapter.exists(path) ? await adapter.read(path) : null;
          } catch (e) {
            return null;
          }
        },
        dataUrl: async (path) => {
          try {
            if (!await adapter.exists(path)) return null;
            const bytes = await adapter.readBinary(path);
            if (!bytes || bytes.byteLength > MAX) return null;
            return `data:${htmlMimeOf(path)};base64,${base64Of(bytes)}`;
          } catch (e) {
            return null;
          }
        }
      };
    }
    scheduleReload() {
      if (this.reloadTimer) window.clearTimeout(this.reloadTimer);
      this.reloadTimer = window.setTimeout(() => {
        this.reloadTimer = null;
        this.reload();
      }, 150);
    }
    reload() {
      if (this.file && this.body) void this.mountFrame(0);
    }
  };
}

// src/inklinerl.js
var NAV_DENSE_CLASS = "icor-nav-dense";
var QUICK_BAR_CLASS = "icor-k-bar";
var MENU_KEYS_CLASS = "icor-menu-keys";
var NAV_HEAD_CLASS = "icor-nav-head";
var MYICOR_MARK = {
  viewBox: "0 0 240 155.5",
  stroke: 20,
  d: "M10 75.4C9.9 82.5 10.7 90.8 12.1 97.3C13.6 103.8 16 110.1 18.8 114.4C21.5 118.8 25.1 121.8 28.6 123.5C32.2 125.1 36.2 125.2 40.2 124.3C44.3 123.5 48.4 121.4 52.8 118.5C57.2 115.6 61.7 111.8 66.8 107.1C71.9 102.3 77.3 96.6 83.5 90.2C89.7 83.7 96.6 76.1 103.9 68.6C111.2 61.2 119.4 52.7 127.4 45.5C135.5 38.3 144.1 30.8 152.1 25.4C160.1 20 168.2 15.4 175.3 12.9C182.5 10.4 189.2 9.5 195.1 10.3C200.9 11.1 206.1 13.8 210.5 17.6C214.9 21.5 218.5 27 221.4 33.2C224.3 39.4 226.5 46.9 227.9 54.6C229.4 62.2 230.1 70.8 230 78.8C229.9 86.9 229.1 95.4 227.6 102.9C226.1 110.4 223.8 117.7 220.8 123.6C217.9 129.5 214.3 134.8 210 138.4C205.7 142 200.7 144.5 195 145.2C189.3 146 182.9 145.2 175.9 142.9C169 140.5 161.2 136.3 153.4 131.1C145.6 125.9 137.1 118.8 129.1 111.7C121.1 104.6 112.8 96.1 105.4 88.5C97.9 80.9 90.7 72.9 84.3 66.3C77.9 59.6 72.1 53.5 66.8 48.6C61.5 43.8 56.9 39.9 52.5 37C48 34.1 44 32.1 40.1 31.2C36.2 30.2 32.5 30.1 29.1 31.4C25.6 32.7 22.3 35.1 19.6 38.9C16.8 42.8 14.3 48.2 12.7 54.3C11.2 60.4 10.1 68.2 10 75.4Z"
};
function drawMyIcorMark(parent) {
  const doc = parent && parent.ownerDocument;
  if (!doc || typeof doc.createElementNS !== "function") return null;
  const NS = "http://www.w3.org/2000/svg";
  const svg = doc.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", MYICOR_MARK.viewBox);
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("class", "icor-myicor-mark");
  const path = doc.createElementNS(NS, "path");
  path.setAttribute("d", MYICOR_MARK.d);
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", String(MYICOR_MARK.stroke));
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg.appendChild(path);
  parent.appendChild(svg);
  return svg;
}
var GROUP_GAP_ATTR = "data-icor-group-gap";
var STAGE_HEAD_ATTR = "data-icor-stage-head";
var STAGE_TRAIL_ATTR = "data-icor-stage-trail";
var NAV_STYLES = [["dense", "Dense"], ["rooms", "Rooms"]];
var QUICK_HEADS = { recent: "Recent", commands: "Commands", notes: "Notes", create: "Create" };
function groupGaps(rows) {
  const out = /* @__PURE__ */ new Map();
  const seen = /* @__PURE__ */ new Set();
  let group = null, loose = false;
  for (const r of rows) {
    if (!r || !r.path) continue;
    if (!r.stage) {
      const gap = seen.size && !loose ? "loose" : null;
      if (seen.size) loose = true;
      out.set(r.path, { gap, trail: false });
      continue;
    }
    loose = false;
    if (!seen.has(r.stage)) {
      out.set(r.path, { gap: seen.size ? "stage" : "first", trail: false });
      seen.add(r.stage);
      group = r.stage;
    } else out.set(r.path, { gap: null, trail: r.stage !== group });
  }
  return out;
}
function indentStale(inline, want) {
  if (typeof want !== "number" || !Number.isFinite(want) || !Array.isArray(inline)) return "";
  const written = inline.map((v) => String(v == null ? "" : v).trim());
  const off = written.some((v) => v !== "" && parseFloat(v) !== want);
  return off ? `${want}|${written.join(",")}` : "";
}
function folderWord(folderPath) {
  const parts = String(folderPath || "").split("/").filter(Boolean);
  for (let i = parts.length - 1; i >= 0; i--) {
    if (/^\d+$/.test(parts[i])) continue;
    return parts[i].replace(/^\d{2}\s+/, "");
  }
  return "";
}
function groupHeads(groups) {
  const out = [];
  const named = /* @__PURE__ */ new Set();
  let prev = null;
  groups.forEach((g, i) => {
    if (!g || g === prev) {
      prev = g || prev;
      return;
    }
    if (!named.has(g)) {
      out.push({ at: i, key: g });
      named.add(g);
    }
    prev = g;
  });
  return out;
}
function recentLeads(groups, base) {
  let lead = true;
  return groups.map((g) => {
    if (g !== "recent") {
      if (g !== "create") lead = false;
      return g;
    }
    return lead ? g : base;
  });
}
function hotkeyCaps(hk, mac) {
  if (!hk || typeof hk.key !== "string" || !hk.key) return null;
  const mods = Array.isArray(hk.modifiers) ? hk.modifiers : [];
  const has = (m) => mods.includes(m);
  const caps = [];
  if (mac) {
    if (has("Mod") || has("Meta")) caps.push("⌘");
    if (has("Ctrl")) caps.push("⌃");
    if (has("Alt")) caps.push("⌥");
    if (has("Shift")) caps.push("⇧");
  } else {
    if (has("Mod") || has("Ctrl")) caps.push("Ctrl");
    if (has("Meta")) caps.push("Win");
    if (has("Alt")) caps.push("Alt");
    if (has("Shift")) caps.push("Shift");
  }
  const named = { ArrowUp: "↑", ArrowDown: "↓", ArrowLeft: "←", ArrowRight: "→", Enter: "↵", Backspace: "⌫", Delete: "Del", Escape: "esc", " ": "Space" };
  caps.push(named[hk.key] || (hk.key.length === 1 ? hk.key.toUpperCase() : hk.key));
  return caps;
}
var MENU_KEYS = [
  { title: "Open in new tab", click: ["Mod"] },
  { title: "Open to the right", click: ["Mod", "Alt"] },
  { title: "Open in new window", click: ["Mod", "Alt", "Shift"] },
  { title: "Rename...", command: "workspace:edit-file-title" },
  { title: "Rename…", command: "workspace:edit-file-title" },
  { title: "Delete", command: "app:delete-file" },
  { title: "Move file to...", command: "file-explorer:move-file" },
  { title: "Move file to…", command: "file-explorer:move-file" },
  { title: "Bookmark...", command: "bookmarks:bookmark-current-view" },
  { title: "Bookmark…", command: "bookmarks:bookmark-current-view" },
  { title: "Make a copy", command: "file-explorer:duplicate-file" }
];
function menuKeyFor(title, hotkeyOf, mac) {
  const t = String(title || "").trim();
  const spec = MENU_KEYS.find((k) => k.title === t);
  if (!spec) return null;
  if (spec.click) {
    const caps = hotkeyCaps({ modifiers: spec.click, key: "x" }, mac);
    return caps ? caps.slice(0, -1).concat(mac ? "click" : "Click") : null;
  }
  const hk = typeof hotkeyOf === "function" ? hotkeyOf(spec.command) : null;
  return hk ? hotkeyCaps(hk, mac) : null;
}

// src/folders.js
function isFolder(node) {
  return node instanceof TFolder || Array.isArray(node.children);
}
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
  const tops = root.children.filter((c) => isFolder(c) && map.byFolder.has(c.name)).sort((a, b) => a.name.localeCompare(b.name));
  const out = [];
  for (const top of tops) {
    const look = stageLook(map, top.path);
    if (!look) continue;
    out.push({ path: top.path, stage: look.stage, type: look.type, words: lookWords(look), description: map.descriptions[top.name] || "", defaults: look.defaults });
    for (const name of Object.keys(subfolderIcons(map))) {
      const sub = findSub(top, name);
      if (!sub) continue;
      const subLook = stageLook(map, sub.path);
      if (subLook) out.push({ path: sub.path, stage: subLook.stage, type: subLook.type, words: lookWords(subLook), description: "", defaults: subLook.defaults });
    }
  }
  return out;
}

// src/pickers.js
var IconPicker = class extends FuzzySuggestModal {
  constructor(app, onPick) {
    super(app);
    this.onPick = onPick;
    this.setPlaceholder("Type to search icons");
  }
  getItems() {
    return getIconIds();
  }
  getItemText(id) {
    return id.replace(/^lucide-/, "");
  }
  renderSuggestion(match, el) {
    el.addClass("icor-if-icon-suggestion");
    const glyph = el.createSpan({ cls: "icor-if-icon-suggestion-glyph" });
    setIcon(glyph, match.item);
    el.createSpan({ text: this.getItemText(match.item) });
  }
  onChooseItem(id) {
    this.onPick(id);
  }
};
function enterCloses(el) {
  if (!el || typeof el.tagName !== "string") return true;
  const tag = el.tagName.toUpperCase();
  if (tag === "BUTTON" || tag === "SELECT" || tag === "TEXTAREA" || tag === "A") return false;
  if (tag === "INPUT") {
    const type = String(el.getAttribute && el.getAttribute("type") || el.type || "text").toLowerCase();
    return type === "text" || type === "search" || type === "";
  }
  const role = el.getAttribute ? el.getAttribute("role") : null;
  if (role === "button") return false;
  if (el.classList && typeof el.classList.contains === "function" && el.classList.contains("clickable-icon")) return false;
  return true;
}

// src/folder-look.js
var FolderLookModal = class extends Modal {
  constructor(app, plugin, path) {
    super(app);
    this.plugin = plugin;
    this.path = path;
  }
  onOpen() {
    if (this.modalEl && typeof this.modalEl.addClass === "function") this.modalEl.addClass("icor-if-look-modal");
    if (this.scope && typeof this.scope.register === "function") this.scope.register([], "Enter", (evt) => this.onEnter(evt));
    if (this.titleEl && typeof this.titleEl.setText === "function") this.titleEl.setText("Colour, icon and label");
    this.render();
    window.setTimeout(() => {
      if (this.labelInput && typeof this.labelInput.focus === "function") this.labelInput.focus();
    }, 0);
  }
  onClose() {
    if (this.contentEl) this.contentEl.empty();
  }
  async change(patch) {
    await this.plugin.setFolderLook(this.path, patch);
    this.render();
  }
  render() {
    const c = this.contentEl;
    if (!c) return;
    c.empty();
    const { cfg, words } = this.plugin.folderLook(this.path);
    const kind = cfg ? cfg.kind : "none";
    const name = this.path.split("/").pop();
    c.createDiv({
      cls: "icor-if-look-intro",
      text: `${this.path}${words ? ` · ${words}` : ""}. Changes show in the file tree right away.`
    });
    const colour = new Setting(c).setName("Colour").setDesc("Pick one. The light theme gets a darker shade of it, so it stays readable.");
    const row = (colour.infoEl || c).createDiv({ cls: "icor-if-swatches", attr: { role: "group", "aria-label": "Colours" } });
    const current = cfg && kind !== "none" ? cfg.color : null;
    for (const p of this.plugin.palette()) {
      const on = !!current && current.toLowerCase() === p.ink.toLowerCase();
      const b = row.createEl("button", {
        cls: `icor-if-swatch${on ? " is-selected" : ""}`,
        attr: { type: "button", "aria-label": p.name, "aria-pressed": on ? "true" : "false", "data-swatch": p.key }
      });
      b.style.setProperty("--icor-swatch", p.ink);
      b.style.setProperty("--icor-swatch-paper", p.paper);
      if (typeof setTooltip === "function" && b.addEventListener) setTooltip(b, p.name);
      b.addEventListener("click", () => {
        void this.change({ color: p.ink, colorPaper: p.paper });
      });
    }
    new Setting(c).setName("Another colour").setDesc("Any colour at all.").addColorPicker((cp) => cp.setValue(current || "#888888").onChange((v) => {
      const hex = hexColor(v);
      if (hex) void this.change({ color: hex, colorPaper: paperTone(hex) });
    }));
    const icon = cfg && cfg.icon || "folder";
    new Setting(c).setName("Icon").setDesc(`Now: ${icon.replace(/^lucide-/, "")}.`).addExtraButton((b) => b.setIcon(icon).setTooltip("The icon now")).addButton((b) => b.setButtonText("Choose icon").onClick(() => new IconPicker(this.app, (id) => {
      void this.change({ icon: id.replace(/^lucide-/, "") });
    }).open()));
    new Setting(c).setName("Label").setDesc("Shown in the file tree instead of the folder's name. A label makes the folder a block.").addText((t) => {
      t.setPlaceholder(this.plugin.defaultLabel(this.path) || name).setValue(cfg && cfg.label || "");
      this.labelInput = t.inputEl;
      t.onChange(async (v) => {
        await this.plugin.setFolderLook(this.path, { label: v });
        this.sync();
      });
    });
    new Setting(c).setName("Look").addDropdown((d) => {
      for (const [k, label2] of LOOKS) d.addOption(k, label2);
      d.setValue(kind || "none").onChange((v) => {
        void this.change({ kind: v });
      });
      this.lookDropdown = d;
    });
    const footer = c.createDiv({ cls: "modal-button-container icor-if-look-footer" });
    this.resetButton = new ButtonComponent(footer).setButtonText("Reset to default").onClick(async () => {
      await this.plugin.resetFolder(this.path);
      this.render();
    });
    this.doneButton = new ButtonComponent(footer).setButtonText("Done").setCta().onClick(() => this.close());
    if (this.doneButton.buttonEl && typeof this.doneButton.buttonEl.createSpan === "function") {
      this.doneButton.buttonEl.createSpan({ cls: "ik-key", text: "↵", attr: { "aria-hidden": "true" } });
      this.doneButton.buttonEl.setAttribute("aria-keyshortcuts", "Enter");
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
    if (this.lookDropdown) this.lookDropdown.setValue(cfg ? cfg.kind : "none");
    if (this.resetButton && typeof this.resetButton.setDisabled === "function") this.resetButton.setDisabled(!changed);
  }
};

// src/workflow.js
var lessons = {
  capture: ["The Capturing Beast", "pkm/the-capturing-beast-18"],
  quick: ["Catch it in seconds", "digital-note-taking-like-a-pro/catch-it-in-seconds-i-nt-1"],
  process: ["Workflow 3 · Process", "pkm/workflow-3-process-21"],
  think: ["Shallow Thinking vs. Deep Thinking", "pkm/shallow-thinking-vs-deep-thinking-14"],
  plan: ["Weekly Goals and Highlight of the Day", "task-management/weekly-goals-and-highlight-of-the-day-29"],
  reflect: ["What is Journaling?", "digital-note-taking-like-a-pro/what-is-journaling-2505"],
  refine: ["What Does Optimization Really Mean?", "automation/what-does-optimization-really-mean-48"],
  share: ["Workflow 5 · Share", "pkm/workflow-5-share-23"]
};
var actions = {
  line: ["Quick capture", "scratchpad:quick-capture"],
  write: ["Focus this note", "interface:write-this"],
  inbox: ["Review the Inbox", "focus:open-inbox"],
  today: ["Open Today", "focus:open-focus-today"],
  task: ["Add a task", "planner:add-manual-task"],
  week: ["Plan this week", "planner:open-week"],
  habit: ["Open the Agenda", "planner:open-tray"],
  board: ["Open the board", "planner:open-board"],
  connect: ["Link this note", "objects:add-link"],
  journal: ["Write a journal entry", "journal:new-entry"],
  note: ["New object", "objects:new-object"],
  map: ["Review the Map", "focus:open-focus-map"]
};
var routes = {
  daily: ["Input", "Catch one thought", "Type @ to link people and companies. End a promise with a space and #task. Keep writing on the next line. Use #review for a loose end.", "quick", ["line", "write", "inbox"]],
  today: ["Output", "What matters today?", "Today shows your plan. Daily notes hold your words. Use #review for a loose end. Plan a Weekly Goal on today to see your Highlight here.", "plan", ["board", "line", "inbox"]],
  clip: ["Input", "Will this help me now?", "Use the Capturing Beast before saving. Which current project, Key Element or topic in focus will this help? If nothing fits, let it pass. For web clips, set the Web Clipper template folder to 06 Sources and type to source.", "capture", ["inbox", "note"]],
  ink: ["Input", "Keep the page or use part of it?", "Lasso only what you want to send for transcription. Review the text, then connect it to the project or person it serves.", "quick", ["inbox"]],
  inbox: ["Control", "What deserves a next step?", "Choose a line and open it in context. Keep your own idea as a note, someone else’s work as a source, or a commitment as a task. Nothing to do sets it aside.", "process", ["inbox", "write"]],
  source: ["Control", "What changed after reading?", "This source belongs to your Outer World. Mark it read when finished. Keep your own response separately and link it back to the source and what it helps.", "process", ["connect", "note", "task"]],
  note: ["Control", "Where will you need this again?", "Connect this thought to a project, topic, person or Key Element. If it needs more thought, set aside time for Deep Thinking.", "think", ["connect", "task", "write"]],
  project: ["Control", "What moves this project forward?", "Identify the next visible result. Add one task and choose this project in the link field. Star it only if it belongs among this week’s goals.", "plan", ["task", "week"]],
  habit: ["Control", "When will you practise?", "Open Agenda → Habits. Choose Weekly and select each weekday you want. A flexible number of times per week has no automatic target. Record check-ins on the days you practise.", "plan", ["board", "habit"]],
  week: ["Output", "Choose the week’s priorities", "Star up to five Weekly Goals as a guide. Link each to a project or habit. The first goal in board order on each day becomes its Highlight. Move a card to change it.", "plan", ["board", "today", "task"]],
  work: ["Output", "What will you finish?", "Keep the draft with the work. When it is useful to someone else, decide who needs it and what you want them to take away.", "share", ["task", "week"]],
  journal: ["Refine", "What did you learn?", "Capture what happened in your own words. Connect the entry to the people or projects involved. Decide what to change next time.", "reflect", ["journal", "map"]],
  review: ["Refine", "What would you change next week?", "Compare activity with your priorities. Opens and mentions show activity. They cannot tell you how much time you spent or whether a goal advanced.", "refine", ["journal", "week"]],
  agents: ["Refine", "Which decision needs your judgment?", "Name the outcome and the files the bot may use. Check the session, provider and permissions before sending. Review the result before filing it.", "refine", ["journal", "week"]],
  start: ["Input", "Where do I start?", "Use Today in ICOR Focus for your overview. Daily notes are where you write. If Today is missing, check that Focus is enabled and that your vault matches the course version. Migrating? Try one small set of notes first.", "quick", ["today", "line", "write", "inbox"]]
};
function routeFor(plugin, view) {
  const name = view?.getViewType?.() || "";
  if (name === "icor-focus-inbox") return "inbox";
  if (name === "icor-html-view") return "work";
  if (name === "icor-focus-view") return view.getState?.().tab === "today" ? "today" : "review";
  if (name === "icor-for-life-planner-tray" && view.activeTab === "habits") return "habit";
  if (name.includes("icor-for-life-planner")) return "week";
  if (name.includes("icor-chat")) return "agents";
  if (name.includes("icor-sqlite") || name === "myicor-dashboard") return "review";
  if (name.includes("icor-for-life-journal")) return "journal";
  if (name === "icor-for-life-ink") return "ink";
  if (name === "icor-for-life-terminal") return "work";
  if (name === "pdf") return "clip";
  if (name === "canvas" || name === "icor-canvases") return "note";
  const file = view?.file;
  if (!file) return "start";
  const type = plugin.app.metadataCache.getFileCache(file)?.frontmatter?.type;
  if (["habit", "source", "project", "journal"].includes(type)) return type;
  if (type === "handwriting") return "ink";
  const folder = file.path.split("/")[0];
  if (/Daily Notes$/i.test(folder)) return "daily";
  if (/Inbox$/i.test(folder)) return "inbox";
  if (/Clippings$/i.test(folder)) return "clip";
  if (/Planner$/i.test(folder)) return "week";
  const stage = plugin.stageMap?.byFolder.get(folder)?.key;
  return { input: "daily", output: "work", refine: "agents" }[stage] || "note";
}
function label(el, stage, plugin) {
  el.addClass("icor-step-label");
  el.setText(stage);
  if (plugin.settings.workflowColour) el.dataset.icorStep = stage;
}
function lesson(parent, key) {
  const [text, path] = lessons[key];
  parent.createEl("a", { text: "ICOR Journey · " + text + " ↗", attr: {
    href: "https://app.myicor.com/courses/" + path,
    target: "_blank",
    rel: "noopener noreferrer"
  } });
}
var Guide = class extends Modal {
  constructor(plugin, view) {
    super(plugin.app);
    this.plugin = plugin;
    this.view = view;
  }
  buttons(parent, ids) {
    const commands = this.app.commands;
    const row = parent.createDiv("icor-step-actions");
    for (const id of ids) {
      const [text, command] = actions[id];
      const key = "icor-for-life-" + command;
      if (!commands?.commands?.[key]) continue;
      const button = row.createEl("button", { text, attr: { type: "button" } });
      button.addEventListener("click", () => {
        this.close();
        if (!commands.executeCommandById(key)) new Notice("This action is unavailable in the current view.");
      });
    }
  }
  // Read only after the person opens this question. No vault titles in lesson URLs.
  captureFilter(root) {
    const filter = root.createEl("details");
    filter.createEl("summary", { text: "Capturing Beast · What would this help?" });
    filter.addEventListener("toggle", () => {
      if (!filter.open || filter.querySelector("p")) return;
      filter.createEl("p", { text: "Would you use this in your current work? If you cannot say why, leave it where you found it." });
      const plugins = this.app.plugins?.plugins;
      const focus = plugins?.["icor-for-life-focus"]?.api?.captureFocus?.();
      const projects = plugins?.["icor-for-life-planner"]?.api?.projects?.({ status: "active" });
      for (const [heading, rows] of [["Current projects", projects], ["Key Elements", focus?.areas], ["Topics in focus", focus?.topics], ["Goals this quarter", focus?.goals]]) {
        if (!Array.isArray(rows) || !rows.length) continue;
        const group = filter.createEl("details");
        group.createEl("summary", { text: heading + " · " + rows.length });
        const list = group.createDiv("icor-step-actions");
        for (const row of rows) {
          list.createEl("button", { text: row.name || row.title, attr: { type: "button" } }).addEventListener("click", () => {
            this.close();
            this.app.workspace.openLinkText(row.path, "", true);
          });
        }
      }
      lesson(filter, "capture");
    });
  }
  onOpen() {
    const route = routeFor(this.plugin, this.view);
    const [stage, title, copy, course, ids] = routes[route];
    const root = this.contentEl;
    root.addClass("icor-step-guide");
    label(this.titleEl.createSpan(), stage, this.plugin);
    root.createEl("h3", { text: title });
    root.createEl("p", { text: copy });
    const selected = route === "inbox" && this.app.plugins?.plugins?.["icor-for-life-focus"]?.api?.inboxSelection?.();
    if (selected) {
      root.createDiv({ cls: "icor-step-selection", text: selected.title });
      const row = root.createDiv("icor-step-actions");
      for (const action of selected.actions) {
        const label2 = action.id.startsWith("carry-") ? "Create " + action.id.slice(6) + " and link" : action.label;
        row.createEl("button", { text: label2, attr: { type: "button" } }).addEventListener("click", () => {
          this.close();
          action.run();
        });
      }
    } else this.buttons(root, ids);
    lesson(root, course);
    if (["source", "inbox", "daily", "today", "start"].includes(route)) this.captureFilter(root);
    if (route === "review") {
      const planner = this.app.plugins?.plugins?.["icor-for-life-planner"]?.api;
      if (planner?.week) {
        const summary = root.createEl("p");
        Promise.resolve(planner.week()).then((data) => {
          const goals = data?.weeklyGoals;
          if (!Array.isArray(goals) || !summary.isConnected) return;
          const done = goals.filter((g) => g.done).length;
          summary.setText("This week · " + done + " of " + goals.length + " Weekly Goals complete. What will you change?");
        }).catch(() => summary.remove());
      }
    }
    if (["source", "note", "inbox", "clip"].includes(route)) {
      const lab = root.createEl("details", { cls: "icor-step-lab" });
      lab.createEl("summary", { text: "Thought Lab · Is this worth acting on?" });
      const questions = ["Does it significantly change what I know?", "Is it worth exploring in depth?", "Does it affect a current or upcoming project?", "Is there an immediate next step?"];
      const result = root.createDiv("icor-step-result");
      const boxes = questions.map((text) => {
        const row = lab.createEl("label");
        const box = row.createEl("input", { attr: { type: "checkbox" } });
        row.createSpan({ text });
        box.addEventListener("change", () => {
          result.empty();
          const yes = boxes.some((b) => b.checked);
          const act = boxes[3].checked;
          result.createEl("p", { text: act ? "Name the next action. Link it to the work it serves." : yes ? "Schedule Deep Thinking. Write down the question you want to answer." : "Let it go or keep it with a link and a reason to return." });
          this.buttons(result, yes ? ["task", "write"] : ["connect", "inbox"]);
        });
        return box;
      });
      lab.append(result);
      result.createEl("p", { text: "If all four answers are no, let it go or keep it with context." });
      lesson(lab, course === "think" ? "process" : "think");
    }
    const nav = root.createEl("details");
    nav.createEl("summary", { text: "How the four stages fit together" });
    for (const [s, explanation, id] of [["Input", "Catch a thought", "line"], ["Control", "Decide what to keep", "inbox"], ["Output", "Plan and do the work", "week"], ["Refine", "Review what changed", "journal"]]) {
      const row = nav.createDiv("icor-step-path");
      label(row.createSpan(), s, this.plugin);
      row.createSpan({ text: explanation });
      this.buttons(row, [id]);
    }
    if (!this.app.commands?.commands?.["icor-for-life-focus:open-focus-today"]) nav.createEl("p", { text: routes.start[2] });
  }
  onClose() {
    this.contentEl.empty();
  }
};
function startGuide(plugin) {
  const ws = plugin.app.workspace;
  const open = () => new Guide(plugin, ws.activeLeaf?.view).open();
  plugin.addCommand({ id: "workflow-guide", name: "What next? Open the ICOR workflow guide", icon: "compass", callback: open });
  let button, active;
  const refresh = () => {
    const view = ws.activeLeaf?.view;
    if (button && (active !== view || !button.isConnected || !plugin.settings.workflowBadge)) {
      button.remove();
      button = null;
    }
    if (!plugin.settings.workflowBadge || !view?.addAction) return;
    if (!button) {
      active = view;
      button = view.addAction("compass", "What next?", open);
      if (!button) return;
      button.setAttribute("role", "button");
      button.tabIndex = 0;
      button.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.stopPropagation();
          open();
        }
      });
    }
    const stage = routes[routeFor(plugin, view)][0];
    delete button.dataset.icorStep;
    label(button, stage, plugin);
    button.setAttribute("aria-label", stage + " · What next?");
  };
  plugin.refreshGuide = refresh;
  for (const event of ["active-leaf-change", "file-open", "icor-focus-tab-change"]) plugin.registerEvent(ws.on(event, refresh));
  ws.onLayoutReady(refresh);
  plugin.register?.(() => button?.remove());
}

// src/settings.js
var INTERFACE_COPY = {
  head: { title: "Interface", lede: "How your vault looks, in one place." },
  links: [
    { label: "How it works", href: "https://myicor.com/obsidian" },
    { label: "What's new", href: "https://github.com/myICOR/icor-for-life-interface/releases" }
  ],
  start: { name: "Start here" },
  look: {
    name: "Look",
    sub: "How the INKLINE theme draws your vault.",
    info: "Flat: ink and paper with one orange marker. Gradient: lit plates and glass cards with depth. Both need the INKLINE theme, chosen under Settings, Appearance."
  },
  roomIcons: {
    name: "Folder colours",
    sub: "Each folder wears the colour and icon of its ICOR stage.",
    info: "Off, every folder has Obsidian's own look. Each folder's colour, icon and label are set under Folder colours, further down."
  },
  styleSettings: {
    name: "Set in Style Settings",
    sub: "The banner, ribbon, folder colours and handwriting are set there.",
    info: "Style Settings is installed, so it owns these switches and Interface steps aside: the two never disagree."
  },
  sidebar: { name: "Sidebar" },
  appNav: {
    name: "App navigation",
    sub: "A tab beside Files: your places, tools and myICOR.",
    info: 'Your places in the order of the method, then every other ribbon icon under Tools. Off closes the tab and gives the ribbon back; the command "App navigation: open" brings a closed tab back.'
  },
  ribbonInNav: {
    name: "Ribbon in navigation",
    sub: "The ribbon hides while the App navigation is open.",
    info: "Fold the sidebar and the ribbon is back as a slim rail. Show another tab, close the App navigation or turn Interface off, and the ribbon is back at once. Obsidian's own Show ribbon setting stays as you set it."
  },
  appNavOnStart: { name: "Sidebar on start", sub: "The tab the left sidebar shows when Obsidian opens." },
  appNavCounts: { name: "Show counts", sub: "A number beside every place: how many there are, or what waits." },
  narrowFold: { name: "Fold sidebars when narrow", sub: "Too narrow for the note: they fold, and open again when it widens." },
  appNavHidden: { name: "Hidden rows", sub: "Rows you hid from the App navigation." },
  writeHideHint: {
    name: "Hide hint in Write",
    sub: 'No "esc to leave" line at the foot of the page.',
    info: 'Write shows a note in full screen with nothing but its text (the command "Write: new note in full screen"). Before you type, a faint line fades in after two seconds: esc to leave, # to make a line an object. On, it never shows.'
  },
  write: { hintLeave: "to leave", hintType: "type", hintObject: "to make this an object", done: "Done" },
  hideMarks: {
    name: "Hide formatting marks",
    sub: "Stars and brackets stay hidden, even on the word you edit.",
    info: 'Stars, underscores, ==, ~~, backticks and link brackets stay hidden in Live Preview, also on the word you edit. Source mode shows them all. The command "Show formatting marks" shows them in the note in front, and hides them again.'
  },
  chapters: {
    name: "Chapter navigation",
    sub: "A rail of headings in the margin of longer notes.",
    info: `One tick per heading, the section you read in the text colour. Point at it to see the headings and jump; the command "Jump to a heading" does it by keyboard. Where the margin is too narrow, a button in the note's header opens the list.`
  },
  treeButtons: {
    name: "File tree buttons",
    sub: "Hidden: Collapse all and the open note are in the left ribbon.",
    info: "ICOR's: the row above the file tree keeps Collapse all and Show the open note. Obsidian's: the whole row, with New note, New folder and Sort order, and the vault switcher."
  },
  ribbon: {
    name: "Left ribbon",
    sub: "The icons on the far left, where every ICOR plugin keeps one.",
    info: "In sections: Home and your pinned icons on top, every other icon folded under More. Right-click an icon to pin, unpin or move it. Obsidian's: the ribbon as Obsidian draws it."
  },
  ribbonIcons: {
    name: "Ribbon icons",
    info: "The ribbon is the strip of icons on the far left: one click to what you use most. Home opens Focus, your pinned icons sit under it, and More folds away every other tool."
  },
  home: {
    name: "Home",
    sub: "The first icon: Focus, open on Today.",
    off: "Turn on ICOR Focus to have a Home icon.",
    info: "Home always sits at the top of the ribbon, above your pinned icons. A click opens Focus on Today, in the Focus tab you already have open."
  },
  pinned: {
    name: "Pinned icons",
    sub: "Under Home, in this order. Each row's menu moves it.",
    info: "Start here pins what you need first: today's daily note, Quick capture, the journal, the Planner, ICOR Agents and New object. You can also right-click an icon in the ribbon to pin or unpin it."
  },
  obsidianIcons: {
    name: "Obsidian's own icons",
    sub: "In More after the ICOR tools, or hidden.",
    info: "Hide uses Obsidian's own ribbon setting, so Obsidian keeps them hidden even without Interface. Show them again here, or right-click the ribbon's empty space."
  },
  showBanner: { name: "ICOR for Life banner", sub: "The banner above the folder tree." },
  navStyle: {
    name: "Left navigation",
    sub: "Dense: 30 px rows, the stage colour in the icon.",
    info: "Dense: calm 30 px rows (44 px on touch), each stage's colour in its icons, groups set apart by space, and a small header with the myICOR mark and your vault's name instead of the banner. Rooms keeps the coloured blocks and the banner."
  },
  menus: { name: "Palette and menus" },
  quickBar: {
    name: "Grouped palette and switcher",
    sub: "Recent first, the plugin and folder as quiet words.",
    info: "Obsidian's own palette and switcher, with heads for Recent, Commands and Notes, each command's plugin and each note's folder after its name, the note's type glyph and the keys shown quietly. Obsidian's keys, order and choices stay its own."
  },
  menuKeys: {
    name: "Keys on file menu",
    sub: "The key or click that does the same, beside each item.",
    info: "Right-click a note or folder: an item with a shortcut in this vault shows it, quietly, on the right, and Delete is in the text colour. Nothing in the menu is added, moved or removed."
  },
  showSystem: {
    name: "Show system folder",
    sub: "The folder of templates, skills and tools your AI uses.",
    info: "It is the folder called _System. Hidden, it is still there, synced and used by your AI and the ICOR plugins."
  },
  notes: { name: "Notes" },
  keepActiveTabInView: {
    name: "Keep active tab visible",
    sub: "With many tabs open, the row scrolls to the tab you switch to.",
    info: "INKLINE keeps tab titles readable, so a row of many tabs scrolls sideways. On, the row scrolls just far enough to show the tab you open or switch to. Stacked tabs stay as they are."
  },
  workflowBadge: { name: "Show the ICOR stage", sub: "Choose a stage in the tab header for next steps and lessons.", info: "The What next? command works even with the label hidden." },
  workflowColour: { name: "Use stage colours", sub: "Add a coloured dot beside the stage name.", info: "Task status and object colours stay the same." },
  externalAssets: { name: "Online page resources", sub: "Allow web pages to load images, scripts and data online.", info: "Keep this off unless you trust the pages in this vault. Reload the page after changing this." },
  openHtml: {
    name: "Open HTML in Obsidian",
    sub: "Web pages show in the file tree and open in a tab.",
    info: "Pages show in the file tree, the quick switcher and search, and open in a tab. Their scripts run in a sandbox that cannot reach your notes or Obsidian. Off takes effect after a restart: a plugin cannot take a file type back while it runs."
  },
  properties: {
    name: "Properties",
    sub: "Where a note's properties show.",
    info: "On top is Obsidian's way. Folded keeps them one click away. Under the note puts your writing first. Hidden in notes uses Obsidian's own switch and shows them in the right sidebar."
  },
  handwriting: {
    name: "Handwriting font for quotes",
    sub: "Quotes, note boxes and comments in a handwritten face.",
    info: "Blockquotes, note, tip and quote callouts and %%comments%% render in handwriting. Off, they use the body face."
  },
  outline: {
    name: "Outline depth",
    sub: "How many heading levels the Outline pane lists.",
    info: "Obsidian nests each heading under the one above it, so a note that skips a level (H1 straight to H3) counts the H3 as the second level."
  },
  diagrams: {
    name: "Fullscreen button on diagrams",
    sub: "Open a diagram edge to edge, to zoom and pan.",
    info: "Every rendered diagram gets a small button beside its edit control. Wheel or pinch to zoom, drag to pan, double-click to reset, Esc to close."
  },
  status: { name: "Status bar" },
  statusBar: {
    name: "Collapsible status bar",
    sub: "The status bar folds away to a small round button.",
    info: `The button, the bar's left edge and the command "Toggle status bar" flip it, and the fold is remembered. Folded, plugin indicators are out of sight too. Off, the bar is as Obsidian draws it.`
  },
  folders: {
    name: "Folder colours",
    lede: "Each ICOR stage gives its folders one colour.",
    info: "Fill is a block with its own label, Outline a coloured name and icon, Plain Obsidian's look. Goals and Projects are purple and Habits pink, the colours of their types. Right-click a folder for the same choices."
  },
  advanced: { sub: "The file tree and the status bar, in detail" },
  details: { name: "File tree, status bar", adv: true },
  autoReveal: { name: "Auto-reveal current file", sub: "The file tree highlights the note you are reading.", adv: true },
  foldHover: { name: "Fold button on hover", sub: "Folded, the round button shows when the pointer comes near.", adv: true }
};
IcorKit.useObsidian({ Setting, Modal, setIcon, setTooltip, FuzzySuggestModal, Menu, Platform });
var FOLDER_KINDS = [["room", "Fill"], ["family", "Outline"], ["none", "Plain"]];
function treeButtonsValue(s, styleOwned) {
  if (!s.showExplorerButtons) return "hidden";
  return !styleOwned && !s.showControls ? "icor" : "obsidian";
}
function treeButtonsPatch(v, styleOwned) {
  if (v === "hidden") return styleOwned ? { showExplorerButtons: false } : { showExplorerButtons: false, showControls: true };
  if (v === "icor" && !styleOwned) return { showExplorerButtons: true, showControls: false };
  return styleOwned ? { showExplorerButtons: true } : { showExplorerButtons: true, showControls: true };
}
function ribbonValue(s, styleOwned) {
  if (!styleOwned && !s.showRibbon && !s.appNav) return "off";
  return s.ribbonSections ? "sections" : "obsidian";
}
function ribbonPatch(v, styleOwned) {
  if (v === "off" && !styleOwned) return { showRibbon: false };
  const p = { ribbonSections: v !== "obsidian" };
  if (!styleOwned) p.showRibbon = true;
  return p;
}
var COLOUR_WORDS = { teams: "purple", "icor ai": "teal", gold: "gold" };
var colourWord = (name) => COLOUR_WORDS[String(name || "").toLowerCase()] || String(name || "").toLowerCase();
var LOOK_CHOICES = [["flat", "Flat"], ["gradient", "Gradient"]];
var treeButtonsChoices = (styleOwned) => styleOwned ? [["hidden", "Hidden"], ["obsidian", "Obsidian's"]] : [["hidden", "Hidden"], ["icor", "ICOR's"], ["obsidian", "Obsidian's"]];
var OBSIDIAN_ICON_CHOICES = [["more", "Show in More"], ["hide", "Hide"]];
var ribbonChoices = (styleOwned, appNav) => styleOwned || appNav ? [["sections", "In sections"], ["obsidian", "Obsidian's"]] : [["off", "Off"], ["sections", "In sections"], ["obsidian", "Obsidian's"]];
var PROPERTY_CHOICES = [["top", "On top"], ["collapsed", "On top, folded"], ["bottom", "Under the note"], ["sidebar", "Hidden in notes"]];
function outlineChoices() {
  const depths = [["0", "All levels"]];
  for (let i = 1; i <= 6; i++) depths.push([String(i), i === 1 ? "H1 only" : `H1 to H${i}`]);
  return depths;
}
var SEARCH_TOGGLES = ["quickBar", "menuKeys", "roomIcons", "showBanner", "showSystem", "keepActiveTabInView", "workflowBadge", "workflowColour", "externalAssets", "openHtml", "handwriting", "diagramsEnabled", "statusBarCollapsible", "statusBarButtonOnHover", "writeHideHint"];
function searchRows({ styleOwned = false, autoReveal = null, sections = true, homeSub = INTERFACE_COPY.home.sub, appNav = false } = {}) {
  const C = INTERFACE_COPY;
  const toggle = (c, key) => ({ name: c.name, sub: c.sub, control: { type: "toggle", key } });
  const dropdown = (c, key, choices) => ({ name: c.name, sub: c.sub, control: { type: "dropdown", key, options: Object.fromEntries(choices) } });
  return [
    dropdown(C.look, "look", LOOK_CHOICES),
    { ...toggle(C.roomIcons, "roomIcons"), visible: !styleOwned },
    { name: C.styleSettings.name, sub: C.styleSettings.sub, visible: styleOwned },
    { ...toggle(C.appNav, "appNav"), aliases: ["navigation", "sidebar", "ribbon", "app"] },
    { ...toggle(C.narrowFold, "narrowFold"), aliases: ["narrow", "small window", "split screen", "sidebars"] },
    { ...toggle(C.ribbonInNav, "ribbonInNav"), aliases: ["ribbon", "hide ribbon"] },
    dropdown(C.appNavOnStart, "appNavOnStart", APP_NAV_START_CHOICES),
    toggle(C.appNavCounts, "appNavCounts"),
    dropdown(C.treeButtons, "treeButtons", treeButtonsChoices(styleOwned)),
    dropdown(C.ribbon, "ribbon", ribbonChoices(styleOwned, appNav)),
    { ...toggle(C.showBanner, "showBanner"), visible: !styleOwned },
    { ...dropdown(C.navStyle, "navStyle", NAV_STYLES), aliases: ["file tree", "folders", "sidebar"] },
    toggle(C.showSystem, "showSystem"),
    { name: C.home.name, sub: homeSub, aliases: ["Focus", "ribbon"], visible: sections },
    { name: C.pinned.name, sub: C.pinned.sub, aliases: ["Start here", "ribbon"], visible: sections },
    { ...dropdown(C.obsidianIcons, "ribbonObsidianIcons", OBSIDIAN_ICON_CHOICES), visible: sections },
    { ...toggle(C.keepActiveTabInView, "keepActiveTabInView"), aliases: ["tabs", "scroll"] },
    { ...toggle(C.openHtml, "openHtml"), aliases: ["html", "web page", "artifact"] },
    { ...toggle(C.hideMarks, "hideMarks"), aliases: ["formatting", "markdown", "syntax", "while you write", "live preview", "typora", "stars", "asterisks", "brackets"] },
    { ...toggle(C.chapters, "chapters"), aliases: ["headings", "outline", "table of contents", "toc"] },
    { ...toggle(C.writeHideHint, "writeHideHint"), aliases: ["write", "full screen", "focus mode", "distraction free"] },
    ...["workflowBadge", "workflowColour", "externalAssets"].map((key) => toggle(C[key], key)),
    dropdown(C.properties, "properties", PROPERTY_CHOICES),
    { ...toggle(C.handwriting, "handwriting"), visible: !styleOwned },
    dropdown(C.outline, "outlineDepth", outlineChoices()),
    toggle(C.diagrams, "diagramsEnabled"),
    { ...toggle(C.quickBar, "quickBar"), aliases: ["command palette", "quick switcher", "cmd k"] },
    { ...toggle(C.menuKeys, "menuKeys"), aliases: ["context menu", "right-click", "shortcuts"] },
    toggle(C.statusBar, "statusBarCollapsible"),
    { name: C.folders.name, sub: C.folders.lede, aliases: ["folder icons", "folder labels"] },
    autoReveal === null ? { name: C.autoReveal.name, sub: AUTO_REVEAL_OFF } : toggle(C.autoReveal, "autoReveal"),
    toggle(C.foldHover, "statusBarButtonOnHover")
  ];
}
var APP_NAV_START_CHOICES = [["last", "As you left it"], ["nav", "App navigation"], ["files", "Files"]];
var AUTO_REVEAL_OFF = "The File explorer is off, or Obsidian is older than 1.8.3.";
var IcorInterfaceSettingTab = class extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  /* Obsidian 1.13 and newer: the page, and every setting beside it for the settings search (kit 1.1.4). */
  getSettingDefinitions() {
    const rows = searchRows({ styleOwned: this.plugin.styleSettingsActive(), autoReveal: this.plugin.autoRevealState(), sections: this.ribbonInSections(), homeSub: this.homeSub(), appNav: !!this.plugin.settings.appNav });
    return IcorKit.searchableSettings(this, { name: INTERFACE_COPY.head.title, draw: (el) => this.drawPage(el), rows });
  }
  getControlValue(key) {
    const plugin = this.plugin, s = plugin.settings, styleOwned = plugin.styleSettingsActive();
    if (key === "look") return s.look === "flat" ? "flat" : "gradient";
    if (key === "treeButtons") return treeButtonsValue(s, styleOwned);
    if (key === "ribbon") return ribbonValue(s, styleOwned);
    if (key === "ribbonObsidianIcons") return s.ribbonObsidianIcons === "hide" ? "hide" : "more";
    if (key === "properties") return this.propertiesValue();
    if (key === "outlineDepth") return String(s.outlineDepth || 0);
    if (key === "navStyle") return s.navStyle === "rooms" ? "rooms" : "dense";
    if (key === "quickBar" || key === "menuKeys" || key === "appNavCounts" || key === "chapters" || key === "hideMarks") return s[key] !== false;
    if (key === "appNavOnStart") return ["nav", "files"].includes(s.appNavOnStart) ? s.appNavOnStart : "last";
    if (key === "autoReveal") return plugin.autoRevealState() === true;
    return !!s[key];
  }
  /* A change from a search result, through the same setters the page's controls use. */
  async setControlValue(key, value) {
    const styleOwned = this.plugin.styleSettingsActive();
    if (key === "look") return this.setLook(value);
    if (key === "treeButtons") return this.set(treeButtonsPatch(String(value), styleOwned));
    if (key === "ribbon") return this.setRibbon(String(value), styleOwned);
    if (key === "ribbonObsidianIcons") return this.plugin.setObsidianIcons(String(value));
    if (key === "properties") return this.setProperties(String(value));
    if (key === "outlineDepth") return this.set({ outlineDepth: Number(value) });
    if (key === "navStyle") return this.set({ navStyle: value === "rooms" ? "rooms" : "dense" });
    if (key === "autoReveal") return this.plugin.setAutoReveal(value === true);
    if (key === "appNav") return this.plugin.setAppNav(value === true);
    if (key === "ribbonInNav") {
      await this.set({ ribbonInNav: value === true, appNavOffer: this.plugin.settings.appNavOffer === "pending" ? "done" : this.plugin.settings.appNavOffer });
      this.plugin.refreshNav();
      return;
    }
    if (key === "appNavOnStart") return this.set({ appNavOnStart: ["nav", "files"].includes(value) ? value : "last" });
    if (key === "appNavCounts") {
      await this.set({ appNavCounts: value === true });
      this.plugin.navCountsReset();
      this.plugin.refreshNav();
      return;
    }
    if (key === "chapters") {
      await this.set({ chapters: value === true });
      this.plugin.syncChapters();
      return;
    }
    if (key === "hideMarks") {
      await this.set({ hideMarks: value === true });
      this.plugin.refreshMarks();
      return;
    }
    if (key === "openHtml") {
      await this.set({ openHtml: value === true });
      if (value === true) this.plugin.registerHtmlView();
      return;
    }
    if (key === "workflowBadge" || key === "workflowColour") {
      await this.set({ [key]: value === true });
      this.plugin.refreshGuide?.();
      return;
    }
    if (SEARCH_TOGGLES.includes(key)) return this.set({ [key]: value === true });
  }
  /* Obsidian before 1.13: the page alone. */
  display() {
    this.containerEl.empty();
    this.drawPage(this.containerEl);
  }
  /* The page again (a folder changed), in place: on Obsidian 1.13+ its rows for the search stay in the tab. */
  redraw() {
    const el = this.containerEl;
    const old = Array.from(el.children).find((c) => c.classList.contains("ik-set"));
    if (old) old.remove();
    this.drawPage(el);
  }
  /* The page, into the tab (never emptying it: on Obsidian 1.13+ its own rows for the search are there too). */
  drawPage(containerEl) {
    const page = IcorKit.settingsPage(containerEl, this.plugin.manifest.id);
    const C = INTERFACE_COPY;
    const plugin = this.plugin;
    const styleOwned = plugin.styleSettingsActive();
    IcorKit.header(page, { title: C.head.title, lede: C.head.lede, icon: "palette", version: plugin.manifest.version, links: C.links });
    const start = IcorKit.group(page, { name: C.start.name });
    const look = IcorKit.setRow(start.body, C.look);
    IcorKit.segmented(look, {
      options: LOOK_CHOICES,
      value: plugin.settings.look === "flat" ? "flat" : "gradient",
      label: "Look",
      onChange: (v) => this.setLook(v)
    });
    if (styleOwned) {
      const ss = IcorKit.setRow(start.body, C.styleSettings);
      IcorKit.obsidianTabButton(ss, { app: this.app, tab: STYLE_SETTINGS_ID, label: "Open Style Settings" });
    } else {
      this.switchRow(start.body, "roomIcons");
    }
    const side = IcorKit.group(page, { name: C.sidebar.name });
    IcorKit.toggleRow(side.body, { ...C.appNav, value: !!plugin.settings.appNav, onChange: async (v) => {
      await plugin.setAppNav(v);
      this.redraw();
    } });
    IcorKit.toggleRow(side.body, { ...C.narrowFold, value: plugin.settings.narrowFold !== false, onChange: (v) => this.set({ narrowFold: v }) });
    if (plugin.settings.appNav) {
      IcorKit.toggleRow(side.body, { ...C.ribbonInNav, value: !!plugin.settings.ribbonInNav, onChange: (v) => this.setControlValue("ribbonInNav", v) });
      const start2 = IcorKit.setRow(side.body, C.appNavOnStart);
      IcorKit.select(start2, { options: APP_NAV_START_CHOICES, value: this.getControlValue("appNavOnStart"), label: C.appNavOnStart.name, onChange: (v) => this.setControlValue("appNavOnStart", v) });
      IcorKit.toggleRow(side.body, { ...C.appNavCounts, value: plugin.settings.appNavCounts !== false, onChange: (v) => this.setControlValue("appNavCounts", v) });
      const hidden = Array.isArray(plugin.settings.appNavHidden) ? plugin.settings.appNavHidden : [];
      if (hidden.length) {
        const row = IcorKit.setRow(side.body, { ...C.appNavHidden, sub: `${hidden.length} hidden. Right-click a row in the navigation to hide it.` });
        row.addButton((b) => b.setButtonText("Show all again").onClick(async () => {
          await this.set({ appNavHidden: [] });
          plugin.refreshNav();
          this.redraw();
        }));
      }
    }
    const tree = IcorKit.setRow(side.body, C.treeButtons);
    IcorKit.select(tree, {
      options: treeButtonsChoices(styleOwned),
      value: treeButtonsValue(plugin.settings, styleOwned),
      label: C.treeButtons.name,
      onChange: (v) => this.set(treeButtonsPatch(v, styleOwned))
    });
    const ribbon = IcorKit.setRow(side.body, { ...C.ribbon, sub: this.ribbonSub() });
    IcorKit.select(ribbon, {
      options: ribbonChoices(styleOwned, !!plugin.settings.appNav),
      value: ribbonValue(plugin.settings, styleOwned),
      label: C.ribbon.name,
      onChange: async (v) => {
        const was = this.ribbonInSections();
        await this.setRibbon(v, styleOwned);
        ribbon.setDesc(this.ribbonSub());
        if (was !== this.ribbonInSections()) this.redraw();
      }
    });
    if (!styleOwned) this.switchRow(side.body, "showBanner");
    const nav = IcorKit.setRow(side.body, C.navStyle);
    IcorKit.select(nav, {
      options: NAV_STYLES,
      value: plugin.settings.navStyle === "rooms" ? "rooms" : "dense",
      label: C.navStyle.name,
      onChange: (v) => this.set({ navStyle: v === "rooms" ? "rooms" : "dense" })
    });
    IcorKit.toggleRow(side.body, { ...C.showSystem, value: !!plugin.settings.showSystem, onChange: (v) => this.set({ showSystem: v }) });
    if (this.ribbonInSections()) this.renderRibbonIcons(page);
    const notes = IcorKit.group(page, { name: C.notes.name });
    IcorKit.toggleRow(notes.body, {
      ...C.keepActiveTabInView,
      value: plugin.settings.keepActiveTabInView !== false,
      onChange: async (v) => {
        await this.set({ keepActiveTabInView: v });
        if (v) plugin.activeTabInView();
      }
    });
    IcorKit.toggleRow(notes.body, {
      ...C.openHtml,
      value: plugin.settings.openHtml !== false,
      onChange: async (v) => {
        await this.set({ openHtml: v });
        if (v) plugin.registerHtmlView();
      }
    });
    IcorKit.toggleRow(notes.body, { ...C.hideMarks, value: plugin.settings.hideMarks !== false, onChange: (v) => this.setControlValue("hideMarks", v) });
    IcorKit.toggleRow(notes.body, { ...C.chapters, value: plugin.settings.chapters !== false, onChange: (v) => this.setControlValue("chapters", v) });
    IcorKit.toggleRow(notes.body, { ...C.writeHideHint, value: !!plugin.settings.writeHideHint, onChange: (v) => this.set({ writeHideHint: v }) });
    for (const key of ["workflowBadge", "workflowColour", "externalAssets"]) {
      IcorKit.toggleRow(notes.body, { ...C[key], value: !!plugin.settings[key], onChange: (v) => this.setControlValue(key, v) });
    }
    const props = IcorKit.setRow(notes.body, C.properties);
    IcorKit.select(props, {
      options: PROPERTY_CHOICES,
      value: this.propertiesValue(),
      label: C.properties.name,
      onChange: (v) => this.setProperties(v)
    });
    if (!styleOwned) this.switchRow(notes.body, "handwriting");
    const outline = IcorKit.setRow(notes.body, C.outline);
    IcorKit.select(outline, {
      options: outlineChoices(),
      value: String(plugin.settings.outlineDepth || 0),
      label: C.outline.name,
      onChange: (v) => this.set({ outlineDepth: Number(v) })
    });
    IcorKit.toggleRow(notes.body, { ...C.diagrams, value: !!plugin.settings.diagramsEnabled, onChange: (v) => this.set({ diagramsEnabled: v }) });
    const menus = IcorKit.group(page, { name: C.menus.name });
    IcorKit.toggleRow(menus.body, { ...C.quickBar, value: plugin.settings.quickBar !== false, onChange: (v) => this.set({ quickBar: v }) });
    IcorKit.toggleRow(menus.body, { ...C.menuKeys, value: plugin.settings.menuKeys !== false, onChange: (v) => this.set({ menuKeys: v }) });
    const status = IcorKit.group(page, { name: C.status.name });
    IcorKit.toggleRow(status.body, { ...C.statusBar, value: !!plugin.settings.statusBarCollapsible, onChange: (v) => this.set({ statusBarCollapsible: v }) });
    this.renderFolders(page);
    const adv = IcorKit.advanced(page, { pluginId: plugin.manifest.id, sub: C.advanced.sub });
    const details = IcorKit.group(adv.body, { name: C.details.name });
    this.renderAutoReveal(details.body);
    IcorKit.toggleRow(details.body, { ...C.foldHover, value: !!plugin.settings.statusBarButtonOnHover, onChange: (v) => this.set({ statusBarButtonOnHover: v }) });
  }
  async set(patch) {
    Object.assign(this.plugin.settings, patch);
    await this.plugin.saveSettings();
  }
  setLook(v) {
    return this.set({ look: v === "flat" ? "flat" : "gradient" });
  }
  async setRibbon(v, styleOwned) {
    await this.set(ribbonPatch(v, styleOwned));
    this.plugin.arrangeRibbon();
  }
  /* The ribbon is drawn in sections: shown, and not Obsidian's own. */
  ribbonInSections() {
    return ribbonValue(this.plugin.settings, this.plugin.styleSettingsActive()) === "sections";
  }
  homeSub() {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (rib && Array.isArray(rib.items) && !this.plugin.homeItem()) return INTERFACE_COPY.home.off;
    return INTERFACE_COPY.home.sub;
  }
  /* Home, fixed first; the pinned icons, a list to reorder, add to and reset; Obsidian's own icons in More or hidden. */
  renderRibbonIcons(page) {
    const C = INTERFACE_COPY;
    const plugin = this.plugin;
    const grp = IcorKit.group(page, { name: C.ribbonIcons.name, info: C.ribbonIcons.info, id: "ribbon-icons" });
    const home = plugin.homeItem();
    const homeRow = IcorKit.setRow(grp.body, { ...C.home, sub: this.homeSub(), cls: "icor-set-ribbon-home" });
    homeRow.settingEl.setAttribute("data-icor-home", home ? home.id : "");
    const pinRow = IcorKit.setRow(grp.body, { ...C.pinned, cls: "icor-set-ribbon-pins" });
    pinRow.addButton((b) => b.setButtonText("Reset to Start here").onClick(async () => {
      await plugin.useStartHere();
      this.redraw();
    }));
    const view = plugin.ribbonView();
    const pinned = plugin.settings.ribbonPinned;
    const { match } = resolvePins(view, pinned, plugin.settings.ribbonPinIcons);
    const items = pinned.map((k, p) => {
      const it = match[p] >= 0 ? view[match[p]] : null;
      const menu = [];
      if (p > 0) menu.push({ label: "Move up", run: async () => {
        await plugin.movePin(p, -1);
        this.redraw();
      } });
      if (p < pinned.length - 1) menu.push({ label: "Move down", run: async () => {
        await plugin.movePin(p, 1);
        this.redraw();
      } });
      menu.push({ label: "Unpin, into More", run: async () => {
        await plugin.unpinIcon(p);
        this.redraw();
      } });
      const off = !it || !it.present;
      return { name: it ? it.title : titleOfKey(k), icon: it && it.icon ? it.icon : "pin", status: off ? "Not on" : it.hidden ? "Hidden" : "", menu };
    });
    IcorKit.list(grp.body, {
      items,
      max: 12,
      empty: { text: "Nothing pinned yet." },
      add: { label: "Pin an icon", run: () => this.pickRibbonIcon() }
    });
    const own = IcorKit.setRow(grp.body, C.obsidianIcons);
    IcorKit.select(own, {
      options: OBSIDIAN_ICON_CHOICES,
      value: plugin.settings.ribbonObsidianIcons === "hide" ? "hide" : "more",
      label: C.obsidianIcons.name,
      onChange: (v) => plugin.setObsidianIcons(v)
    });
  }
  /* The ribbon's icons not pinned yet (Home aside), to pin one. */
  pickRibbonIcon() {
    const plugin = this.plugin;
    const view = plugin.ribbonView();
    const { match } = resolvePins(view, plugin.settings.ribbonPinned, plugin.settings.ribbonPinIcons);
    const home = plugin.homeItem();
    const taken = new Set(match.filter((i) => i >= 0));
    const free = view.filter((it, i) => it.present && !taken.has(i) && (!home || it.id !== home.id));
    const tab = this;
    class PickIcon extends FuzzySuggestModal {
      getItems() {
        return free;
      }
      getItemText(it) {
        return it.title;
      }
      async onChooseItem(it) {
        await plugin.pinIcon(it.id);
        tab.redraw();
      }
    }
    const m = new PickIcon(this.app);
    if (typeof m.setPlaceholder === "function") m.setPlaceholder("Pin an icon from the ribbon");
    if (typeof m.open === "function") m.open();
    return m;
  }
  /* Where a note's properties show: Obsidian's own "hidden" switch reads as Hidden in notes. */
  propertiesValue() {
    const plugin = this.plugin;
    return plugin.nativeProperties() === "hidden" ? "sidebar" : PROPERTY_PLACES.includes(plugin.settings.properties) ? plugin.settings.properties : "top";
  }
  async setProperties(v) {
    const plugin = this.plugin;
    plugin.settings.properties = PROPERTY_PLACES.includes(v) ? v : "top";
    plugin.folded = /* @__PURE__ */ new WeakMap();
    await plugin.saveSettings();
    if (plugin.settings.properties === "sidebar") await plugin.showPropertiesPanel(true);
  }
  /* One of the theme's switches (the keys Style Settings would own), as a toggle row in the settings' words. */
  switchRow(body, key) {
    const s = SWITCHES.find((x) => x.key === key);
    return IcorKit.toggleRow(body, { ...INTERFACE_COPY[key], value: !!this.plugin.settings[s.key], onChange: (v) => this.set({ [s.key]: v }) });
  }
  /* The ribbon's subline, or the hint when the ribbon is off on another theme (a warning: in the subline, never an "i"). */
  ribbonSub() {
    return this.plugin.ribbonThemeHint() || INTERFACE_COPY.ribbon.sub;
  }
  /* The mirror, not a second copy: it reads the live file-explorer leaf when the tab opens and writes straight back to
     it. Nothing is stored here, so this switch and Obsidian's own toolbar button can never disagree. */
  renderAutoReveal(body) {
    const C = INTERFACE_COPY.autoReveal;
    const state = this.plugin.autoRevealState();
    if (state === null) {
      IcorKit.setRow(body, { ...C, sub: AUTO_REVEAL_OFF });
      return;
    }
    IcorKit.toggleRow(body, { ...C, value: state, onChange: (v) => this.plugin.setAutoReveal(v) });
  }
  /* ---------------------------------------------------- the folder list */
  renderFolders(page) {
    const C = INTERFACE_COPY.folders;
    const plugin = this.plugin;
    const g = IcorKit.group(page, { name: C.name, lede: C.lede, info: C.info, id: "folder-colours" });
    const icorFolders = resolveIcorFolders(this.app, plugin.stageMap);
    const icorPaths = new Set(icorFolders.map((f) => f.path));
    const doc = IcorKit.docOf(g.body);
    const stageRow = (f, into) => {
      const override = plugin.folderConfig(f.path);
      this.folderRow(into, override || f.defaults, {
        path: f.path,
        isOverride: !!override,
        words: f.words,
        description: f.description,
        onChange: (patch) => plugin.overrideFolder(f.defaults, patch),
        onReset: () => plugin.resetFolder(f.path)
      });
    };
    const tops = icorFolders.filter((f) => !f.path.includes("/"));
    const subs = icorFolders.filter((f) => f.path.includes("/"));
    for (const f of tops) stageRow(f, g.body);
    for (const cfg of plugin.settings.folders) {
      if (icorPaths.has(cfg.path)) continue;
      this.folderRow(g.body, cfg, {
        path: cfg.path,
        isOverride: true,
        own: true,
        words: "Your folder",
        onChange: async (patch) => {
          Object.assign(cfg, patch);
          await plugin.saveSettings();
        },
        onReset: async () => {
          plugin.settings.folders.splice(plugin.settings.folders.indexOf(cfg), 1);
          await plugin.saveSettings();
        }
      });
    }
    if (subs.length) {
      const fold = doc.createElement("details");
      fold.className = "icor-set-subs";
      const sum = doc.createElement("summary");
      sum.className = "icor-set-subs__summary";
      sum.textContent = `Subfolders (${subs.length})`;
      fold.appendChild(sum);
      g.body.appendChild(fold);
      for (const f of subs) stageRow(f, fold);
    }
    const foot = doc.createElement("div");
    foot.className = "ik-set-list__foot icor-set-folders__foot";
    g.body.appendChild(foot);
    const add = doc.createElement("button");
    add.type = "button";
    add.className = "ik-btn ik-btn--ghost ik-btn--sm";
    add.textContent = "Add folder";
    foot.appendChild(add);
    add.addEventListener("click", () => IcorKit.pickFolder(this.app, (path) => this.addFolder(path, icorPaths)));
  }
  async addFolder(path, icorPaths) {
    const plugin = this.plugin;
    if (!path) return;
    if (icorPaths.has(path) || plugin.folderConfig(path)) {
      plugin.openFolderLook(path);
      return;
    }
    plugin.settings.folders.push({ path, kind: "family", color: SAGE.ink, colorPaper: SAGE.paper, icon: "folder", label: "" });
    await plugin.saveSettings();
    this.redraw();
  }
  /* One row per folder: its icon (a click picks another), its name, its stage, one swatch (both shades in its
     tooltip; a click offers the palette), the look (Fill, Outline, Plain), a pencil for a Fill's label, and Reset or
     Remove once the member changed it. */
  folderRow(into, cfg, { path, isOverride, own = false, words = "", description = "", onChange, onReset }) {
    const plugin = this.plugin;
    const change = async (patch) => {
      await onChange(patch);
      this.redraw();
    };
    const parts = String(path || "").split("/").filter(Boolean);
    const name = parts.length ? parts[parts.length - 1] : "New folder";
    const where = parts.length > 1 ? `in ${plugin.defaultLabel(parts[parts.length - 2])}` : "";
    const sub = [this.folderWords(words), where, isOverride && !own ? "changed by you" : ""].filter(Boolean).join(" · ");
    const s = IcorKit.setRow(into, { name, sub, info: description ? { text: description.charAt(0).toUpperCase() + description.slice(1) + "." } : void 0, cls: "icor-set-folder" });
    s.settingEl.setAttribute("data-path", path || "");
    const doc = IcorKit.docOf(s.settingEl);
    const iconBtn = doc.createElement("button");
    iconBtn.type = "button";
    iconBtn.className = "icor-set-folder__icon";
    iconBtn.setAttribute("aria-label", `Icon of ${name}: ${cfg.icon || "none"}. Change`);
    setIcon(iconBtn, String(cfg.icon || "folder").replace(/^lucide-/, ""));
    s.settingEl.insertBefore(iconBtn, s.infoEl);
    iconBtn.addEventListener("click", () => new IconPicker(this.app, (id) => change({ icon: id.replace(/^lucide-/, "") })).open());
    if (own && !path) {
      s.addButton((b) => {
        b.setButtonText("Pick folder");
        b.buttonEl.classList.add("ik-btn", "ik-btn--ghost", "ik-btn--sm");
        b.onClick(() => IcorKit.pickFolder(this.app, (p) => change({ path: p })));
      });
    }
    const ink = cfg.color || "#888888", paper = cfg.colorPaper || cfg.color || "#888888";
    const swatch = doc.createElement("button");
    swatch.type = "button";
    swatch.className = "icor-set-swatch";
    swatch.style.setProperty("--icor-swatch-ink", ink);
    swatch.style.setProperty("--icor-swatch-paper", paper);
    const known = plugin.palette().find((p) => p.ink === cfg.color && p.paper === cfg.colorPaper);
    const shades = `${known ? colourWord(known.name.replace(/ \(ICOR stage\)$/, "")) + ": " : ""}${ink} in ink, ${paper} on paper`;
    swatch.setAttribute("aria-label", `Colour of ${name}, ${shades}. Change`);
    setTooltip(swatch, shades);
    s.controlEl.appendChild(swatch);
    swatch.addEventListener("click", (ev) => this.swatchMenu(ev, path, change));
    IcorKit.select(s, {
      options: FOLDER_KINDS,
      value: cfg.kind || "family",
      label: `Look of ${name}`,
      onChange: (v) => change({ kind: v })
    });
    if ((cfg.kind || "family") === "room" && path) {
      const pencil = doc.createElement("button");
      pencil.type = "button";
      pencil.className = "icor-set-folder__btn";
      pencil.setAttribute("aria-label", `Label of ${name}: ${cfg.label || plugin.defaultLabel(path)}. Edit`);
      setIcon(pencil, "pencil");
      setTooltip(pencil, `Label: ${cfg.label || plugin.defaultLabel(path)}`);
      s.controlEl.appendChild(pencil);
      pencil.addEventListener("click", () => this.editLabel(s, cfg, path, onChange));
    }
    if (isOverride) {
      const reset = doc.createElement("button");
      reset.type = "button";
      reset.className = "icor-set-folder__btn";
      reset.setAttribute("aria-label", own ? `Remove ${name}` : `Reset ${name} to its own colour`);
      setIcon(reset, own ? "trash-2" : "rotate-ccw");
      setTooltip(reset, own ? "Remove" : "Reset to its own colour");
      s.controlEl.appendChild(reset);
      reset.addEventListener("click", async () => {
        await onReset();
        this.redraw();
      });
    }
    return s;
  }
  /* "Control stage · the colour of goals, purple": the stage words without INKLINE's place names. */
  folderWords(words) {
    const stages = new Set((this.plugin.stageMap && this.plugin.stageMap.stages || []).map((st) => String(st.label).toLowerCase()));
    return String(words || "").replace(/, in the colour of ([^()]+) \(([^)]+)\)/, (m, noun, nameOf) => stages.has(nameOf.toLowerCase()) ? ` · the colour of ${noun} (${nameOf})` : ` · the colour of ${noun}, ${colourWord(nameOf)}`);
  }
  swatchMenu(ev, path, change) {
    const plugin = this.plugin;
    if (typeof Menu !== "function") {
      if (path) plugin.openFolderLook(path);
      return;
    }
    const menu = new Menu();
    for (const p of plugin.palette()) {
      menu.addItem((i) => {
        i.setTitle(p.name.replace(/ \(ICOR stage\)$/, " stage").replace(/^Teams$/, "Purple").replace(/^ICOR AI$/, "Teal"));
        i.setIcon("circle");
        i.onClick(() => change({ color: p.ink, colorPaper: p.paper }));
      });
    }
    if (path) menu.addItem((i) => {
      i.setTitle("Both shades…");
      i.setIcon("palette");
      i.onClick(() => plugin.openFolderLook(path));
    });
    menu.showAtMouseEvent(ev);
  }
  /* The pencil: the name gives way to a field; Enter or leaving keeps the label, Escape keeps the old one. */
  editLabel(s, cfg, path, onChange) {
    const doc = IcorKit.docOf(s.nameEl);
    const wrap = doc.createElement("div");
    wrap.className = "ik-field icor-set-label";
    const input = doc.createElement("input");
    input.type = "text";
    input.value = cfg.label || "";
    input.placeholder = this.plugin.defaultLabel(path);
    input.setAttribute("aria-label", `Label of ${path}`);
    wrap.appendChild(input);
    s.infoEl.insertBefore(wrap, s.descEl);
    s.nameEl.hidden = true;
    let done = false;
    const finish = async (keep) => {
      if (done) return;
      done = true;
      if (keep && input.value.trim() !== (cfg.label || "")) await onChange({ label: input.value.trim() });
      this.redraw();
    };
    input.addEventListener("keydown", (k) => {
      if (k.key === "Enter") {
        k.preventDefault();
        void finish(true);
      }
      if (k.key === "Escape") {
        k.preventDefault();
        k.stopPropagation();
        void finish(false);
      }
    });
    input.addEventListener("blur", () => {
      void finish(true);
    });
    input.focus();
  }
};

// src/plugin.js
var BREAKING_CHANGES = [];
var IcorInterfacePlugin = class extends Plugin {
  async onload() {
    this.guard = IcorKit.updateGuard(this, { changes: BREAKING_CHANGES, views: [VIEW_HTML] });
    await this.guard.check();
    const saved = await this.loadData();
    this.settings = Object.assign({}, DEFAULT_SETTINGS, this.migrate(saved || {}));
    this.settings.folders = Array.isArray(this.settings.folders) ? this.settings.folders : [];
    this.settings.ribbonPinned = migratePins(this.settings.ribbonPinned);
    if (!this.settings.ribbonPinIcons || typeof this.settings.ribbonPinIcons !== "object" || Array.isArray(this.settings.ribbonPinIcons)) this.settings.ribbonPinIcons = {};
    for (const k of ["ribbonHiddenByIcor", "ribbonObsidianSeen"]) this.settings[k] = Array.isArray(this.settings[k]) ? this.settings[k].slice() : [];
    if (this.settings.ribbonObsidianIcons !== "hide") this.settings.ribbonObsidianIcons = "more";
    if (saved && Array.isArray(saved.ribbonPinned) && !samePins(saved.ribbonPinned, this.settings.ribbonPinned)) await this.saveData(this.settings);
    if (saved === null || saved === void 0) this.applyFirstRunDefaults();
    else if (!saved.ribbonBack) {
      this.settings.showRibbon = true;
      this.settings.ribbonBack = true;
      await this.saveData(this.settings);
    }
    if (!saved || FROM_OBJECTS.some((k) => !(k in saved))) await this.importFromObjects(saved || {});
    this.rememberNativeProperties(saved);
    if (this.nativeProperties() === "hidden" && this.settings.properties !== "sidebar") this.settings.properties = "sidebar";
    this.kit = IcorKit.kitFor(this.app, this);
    await this.loadStages();
    this.stopSchema = this.kit.onChange((schema) => {
      this.setStages(schema);
      this.applyFolders();
    });
    this.addSettingTab(new IcorInterfaceSettingTab(this.app, this));
    this.startAppNav(saved);
    this.startChapters();
    this.startWrite();
    this.startMarks();
    this.registerHtmlView();
    startGuide(this);
    this.addCommand({
      id: "toggle-status-bar",
      name: "Toggle status bar",
      checkCallback: (checking) => {
        if (!this.statusBarFeatureActive()) return false;
        if (!checking) this.toggleStatusBar();
        return true;
      }
    });
    this.addCommand({
      id: "toggle-auto-reveal",
      name: "Toggle auto-reveal current file in the file explorer",
      checkCallback: (checking) => {
        if (this.autoRevealState() === null) return false;
        if (!checking) this.toggleAutoReveal();
        return true;
      }
    });
    this.collapseRibbonEl = this.addRibbonIcon(COLLAPSE_ICON, COLLAPSE_LABEL, () => {
      void this.toggleCollapseAll({ fromRibbon: true });
    });
    this.addRibbonIcon(REVEAL_ICON, REVEAL_LABEL, () => this.revealActiveFile());
    if (this.app.workspace && typeof this.app.workspace.onLayoutReady === "function") this.app.workspace.onLayoutReady(() => this.startRibbonSections());
    this.addCommand({
      id: "collapse-all-folders",
      name: "Collapse or expand all folders in the file tree",
      checkCallback: (checking) => {
        if (!this.fileExplorerLeaf()) return false;
        if (!checking) void this.toggleCollapseAll();
        return true;
      }
    });
    this.addCommand({
      id: "toggle-look",
      name: "Switch the look between flat and gradient",
      callback: async () => {
        this.settings.look = this.settings.look === "flat" ? "gradient" : "flat";
        await this.saveSettings();
      }
    });
    this.addCommand({
      id: "show-file-properties",
      name: "Show the note's properties in the right sidebar",
      callback: () => {
        void this.showPropertiesPanel(true);
      }
    });
    this.addCommand({
      id: "toggle-system",
      name: "Show or hide _System in the file tree",
      callback: async () => {
        this.settings.showSystem = !this.settings.showSystem;
        await this.saveSettings();
      }
    });
    this.registerEvent(this.app.workspace.on("file-menu", (menu, file) => this.addFolderMenuItem(menu, file)));
    this.registerEvent(this.app.workspace.on("file-menu", () => this.addMenuKeys()));
    this.registerEvent(this.app.workspace.on("files-menu", () => this.addMenuKeys()));
    this.app.workspace.onLayoutReady(() => this.startQuickBar());
    this.app.workspace.onLayoutReady(() => IcorKit.nameSleepingTabs(this.app, { [IcorKit.NAV_VIEW_TYPE]: { title: "App navigation", icon: "compass" } }));
    this.addCommand({
      id: "folder-look",
      name: "Colour, icon and label of this folder",
      checkCallback: (checking) => {
        const folder = this.activeFolder();
        if (!folder) return false;
        if (!checking) this.openFolderLook(folder.path);
        return true;
      }
    });
    this.registerEvent(this.app.workspace.on("file-open", () => window.setTimeout(() => this.foldProperties(), 0)));
    this.registerEvent(this.app.workspace.on("layout-change", () => this.foldProperties()));
    this.registerEvent(this.app.metadataCache.on("changed", () => this.countProperties()));
    this.registerDomEvent(document, "click", (e) => {
      const t = e.target;
      if (!t || typeof t.closest !== "function" || !e.detail || !t.closest(".metadata-container")) return;
      window.setTimeout(() => {
        const a = document.activeElement;
        if (a && typeof a.closest === "function" && a.closest(".metadata-properties-heading") && typeof a.blur === "function") a.blur();
      }, 0);
    });
    this.registerDomEvent(document, "click", (e) => {
      const t = e.target;
      if (!t || typeof t.closest !== "function" || !document.body.classList.contains(PROPS_FOLD_CLASS)) return;
      const box = t.closest(".metadata-container");
      if (!box || !box.classList.contains("is-collapsed") || t.closest(".metadata-properties-heading")) return;
      const head = box.querySelector(".metadata-properties-heading");
      if (head) head.click();
    });
    this.app.workspace.onLayoutReady(() => {
      this.applyChrome();
      this.syncCollapseRibbon();
      this.foldProperties();
      this.applyFolders();
      this.observeExplorer();
    });
    this.registerEvent(this.app.workspace.on("layout-change", () => {
      this.applyChrome();
      this.syncCollapseRibbon();
      this.applyFolders();
      this.observeExplorer();
    }));
    this.registerEvent(this.app.workspace.on("css-change", () => {
      this.navIndentKey = "";
      this.checkNavIndent(this.explorerEl());
    }));
    this.registerEvent(this.app.workspace.on("active-leaf-change", (leaf) => this.activeTabInView(leaf)));
    this.registerEvent(this.app.workspace.on("layout-change", () => this.activeTabInView()));
    this.app.workspace.onLayoutReady(() => this.activeTabInView());
    this.app.workspace.onLayoutReady(() => this.startNarrowFit());
    this.registerMarkdownPostProcessor((el) => {
      if (!this.settings.diagramsEnabled) return;
      if (!el.querySelector("code.language-mermaid, .mermaid")) return;
      this.waitAndWireDiagram(el, 0);
    });
    this.registerDomEvent(document, "pointerover", (e) => {
      if (!this.settings.diagramsEnabled) return;
      const t = e.target && typeof e.target.closest === "function" ? e.target.closest(".mermaid") : null;
      if (t) this.wireDiagram(t);
    });
  }
  /* --------------------------------------------------------------- INKLINERL (1.7.0) -- */
  /* The vault's own hotkey for a command, read only (Obsidian lists hotkeys nowhere in its API): the member's own when
     they set one (an empty list: they took it away), else Obsidian's default. Null when there is none, or no way to ask. */
  hotkeyOf(id) {
    const hm = this.app.hotkeyManager;
    if (!hm || !id) return null;
    try {
      const own = typeof hm.getHotkeys === "function" ? hm.getHotkeys(id) : void 0;
      const list = Array.isArray(own) ? own : typeof hm.getDefaultHotkeys === "function" ? hm.getDefaultHotkeys(id) : null;
      return Array.isArray(list) && list.length ? list[0] : null;
    } catch (e) {
      return null;
    }
  }
  isMac() {
    return !!(Platform && (Platform.isMacOS || Platform.isIosApp));
  }
  /* Keys quietly on Obsidian's file menu, once it is drawn (the event comes before the menu shows): each item that has
     a key in this vault gets it, right-aligned and bare. Nothing is added, moved or taken away. */
  addMenuKeys() {
    if (!this.settings.menuKeys) return;
    const docs = /* @__PURE__ */ new Set([document]);
    if (typeof activeDocument !== "undefined" && activeDocument) docs.add(activeDocument);
    window.setTimeout(() => {
      for (const doc of docs) {
        const menus = doc.querySelectorAll(".menu:not([data-icor-keys])");
        const menu = menus[menus.length - 1];
        if (menu) this.keyMenu(menu);
      }
    }, 0);
  }
  keyMenu(menu) {
    menu.setAttribute("data-icor-keys", "");
    const mac = this.isMac();
    for (const item of menu.querySelectorAll(".menu-item")) {
      const title = item.querySelector(".menu-item-title");
      if (!title || item.querySelector(".icor-menu-key")) continue;
      const caps = menuKeyFor(title.textContent, (id) => this.hotkeyOf(id), mac);
      if (!caps) continue;
      const end = item.ownerDocument.createElement("div");
      end.className = "icor-menu-key";
      end.setAttribute("aria-hidden", "true");
      for (const c of caps) {
        const k = item.ownerDocument.createElement("kbd");
        k.className = "ik-key ik-key--bare";
        k.textContent = c;
        end.appendChild(k);
      }
      title.after(end);
      item.setAttribute("aria-keyshortcuts", caps.join("+"));
    }
  }
  /* -- the command palette and the quick switcher, Obsidian's own, grouped --
     A modal that opens is looked at once: Obsidian's command palette or quick switcher gets a class, and its list is
     dressed each time Obsidian draws it (every key typed). The rows stay Obsidian's, in Obsidian's order, so ↑ ↓, ↵,
     ⌘↵ and the mouse do exactly what they did. */
  startQuickBar() {
    if (this.quickObserver || typeof MutationObserver === "undefined" || !document.body) return;
    const watch = (doc) => {
      const mo = new MutationObserver((records) => {
        if (!this.settings.quickBar) return;
        for (const r of records) for (const n of r.addedNodes) {
          if (n && n.nodeType === 1 && n.classList && n.classList.contains("modal-container")) this.dressPrompt(n);
        }
      });
      mo.observe(doc.body, { childList: true });
      return mo;
    };
    try {
      this.quickObserver = watch(document);
    } catch (e) {
      this.quickObserver = null;
      return;
    }
    const stop = () => {
      if (this.quickObserver) this.quickObserver.disconnect();
      this.quickObserver = null;
    };
    if (typeof this.register === "function") this.register(stop);
    else this.stopQuickBar = stop;
  }
  /* Which of Obsidian's prompts this is: 'palette', 'switcher' or null. By the core plugin's own modal when it says
     (read only), else by the rows Obsidian draws. */
  promptKind(prompt) {
    const ip = this.app.internalPlugins;
    const inst = (id) => {
      const p = ip && ip.plugins && ip.plugins[id];
      return p && p.enabled !== false ? p.instance : null;
    };
    const cp = inst("command-palette");
    if (cp && cp.modal && cp.modal.modalEl === prompt) return "palette";
    const sw = inst("switcher");
    if (sw && sw.activeModal && sw.activeModal.modalEl === prompt) return "switcher";
    const input = prompt.querySelector(".prompt-input");
    const ph = input ? String(input.getAttribute("placeholder") || "") : "";
    if (/command/i.test(ph)) return "palette";
    if (/note/i.test(ph) && /find|create/i.test(ph)) return "switcher";
    return null;
  }
  dressPrompt(container) {
    const prompt = container.querySelector(".prompt");
    const results = prompt && prompt.querySelector(".prompt-results");
    if (!results) return;
    const kind = this.promptKind(prompt);
    if (!kind) return;
    prompt.classList.add("icor-k", `icor-k--${kind}`);
    if (kind === "palette" && !prompt.querySelector(".prompt-instructions")) {
      const doc = prompt.ownerDocument;
      const foot = doc.createElement("div");
      foot.className = "prompt-instructions icor-k-foot";
      const mac = this.isMac();
      for (const [keys, label2] of [["↑ ↓", "to choose"], ["↵", "to run"], [mac ? "esc" : "Esc", "to close"]]) {
        const ins = doc.createElement("div");
        ins.className = "prompt-instruction";
        const k = doc.createElement("span");
        k.className = "prompt-instruction-command";
        k.textContent = keys;
        const t = doc.createElement("span");
        t.textContent = label2;
        ins.append(k, t);
        foot.appendChild(ins);
      }
      results.after(foot);
    }
    const ctx = kind === "palette" ? this.paletteContext() : null;
    const dress = () => {
      mo.disconnect();
      try {
        if (kind === "palette") this.dressPalette(results, ctx);
        else this.dressSwitcher(results);
      } catch (e) {
        console.warn("ICOR Interface: could not dress the list", e);
      }
      mo.observe(results, { childList: true });
    };
    const mo = new MutationObserver(() => {
      if (this.settings.quickBar) dress();
    });
    dress();
    const gone = new MutationObserver(() => {
      if (!container.isConnected) {
        mo.disconnect();
        gone.disconnect();
      }
    });
    gone.observe(container.ownerDocument.body, { childList: true });
  }
  /* The commands by the name the palette shows ("ICOR Ink: New handwritten note"), with their icon, and the ones used
     last (the palette's own list, read only). */
  paletteContext() {
    const byName = /* @__PURE__ */ new Map();
    const cmds = this.app.commands;
    const list = cmds && typeof cmds.listCommands === "function" ? cmds.listCommands() : [];
    for (const c of list) if (c && c.name) byName.set(c.name, c);
    const ip = this.app.internalPlugins;
    const cp = ip && ip.plugins && ip.plugins["command-palette"];
    const recent = cp && cp.instance && Array.isArray(cp.instance.recentCommands) ? cp.instance.recentCommands.slice() : [];
    return { byName, recent: new Set(recent) };
  }
  clearHeads(results) {
    for (const h of results.querySelectorAll(":scope > .icor-k-head")) h.remove();
  }
  addHeads(results, rows, groups) {
    this.clearHeads(results);
    for (const { at, key } of groupHeads(groups)) {
      const h = results.ownerDocument.createElement("div");
      h.className = "icor-k-head";
      h.setAttribute("role", "presentation");
      h.textContent = QUICK_HEADS[key] || key;
      rows[at].before(h);
    }
  }
  dressPalette(results, ctx) {
    const rows = Array.from(results.querySelectorAll(":scope > .suggestion-item"));
    const groups = rows.map((row) => {
      const title = row.querySelector(".suggestion-title");
      if (!title) return "commands";
      const prefixEl = title.querySelector(".suggestion-prefix");
      const prefix = prefixEl ? prefixEl.textContent.trim() : "";
      const full = title.textContent.trim();
      const name = prefix && full.startsWith(prefix) ? full.slice(prefix.length).trim() : full;
      const known = row.getAttribute("data-icor-cmd");
      const cmd = known ? { id: known, icon: null } : ctx.byName.get(prefix ? `${prefix}: ${name}` : name);
      if (cmd && !known) row.setAttribute("data-icor-cmd", cmd.id);
      if (prefixEl && /^ICOR\s+\S/.test(prefix) && prefixEl.childElementCount === 0) prefixEl.textContent = prefix.replace(/^ICOR\s+/, "");
      if (!row.querySelector(":scope > .icor-k-ico")) {
        const ico = row.ownerDocument.createElement("span");
        ico.className = "icor-k-ico";
        ico.setAttribute("aria-hidden", "true");
        setIcon(ico, cmd && cmd.icon || "command");
        if (!ico.firstChild) setIcon(ico, "command");
        row.prepend(ico);
      }
      return cmd && ctx.recent.has(cmd.id) ? "recent" : "commands";
    });
    this.addHeads(results, rows, recentLeads(groups, "commands"));
  }
  dressSwitcher(results) {
    const rows = Array.from(results.querySelectorAll(":scope > .suggestion-item"));
    const ws = this.app.workspace;
    const recent = new Set(ws && typeof ws.getLastOpenFiles === "function" ? ws.getLastOpenFiles() : []);
    const active = ws && typeof ws.getActiveFile === "function" ? ws.getActiveFile() : null;
    if (active) recent.add(active.path);
    const groups = rows.map((row) => {
      const title = row.querySelector(".suggestion-title");
      if (!title) return "notes";
      if (row.querySelector(".suggestion-action")) {
        if (!row.querySelector(":scope > .icor-k-ico")) {
          const ico = row.ownerDocument.createElement("span");
          ico.className = "icor-k-ico";
          ico.setAttribute("aria-hidden", "true");
          setIcon(ico, "plus");
          row.prepend(ico);
        }
        return "create";
      }
      const note = row.querySelector(".suggestion-note");
      let path;
      if (row.getAttribute("data-icor-path")) path = row.getAttribute("data-icor-path");
      else if (note) path = note.textContent.trim();
      else path = title.textContent.trim();
      const file = this.fileOfSwitcherPath(path);
      if (file) row.setAttribute("data-icor-path", file.path);
      if (!row.querySelector(".icor-k-meta")) {
        let folder = "";
        if (note) {
          folder = file && file.parent ? file.parent.path : path.split("/").slice(0, -1).join("/");
        } else folder = this.splitTitle(title);
        const word = folderWord(folder);
        if (note) note.classList.add("icor-k-note");
        if (word) {
          const meta = row.ownerDocument.createElement("span");
          meta.className = "icor-k-meta";
          meta.textContent = word;
          title.after(meta);
        }
      }
      if (!row.querySelector(":scope > .ik-badge")) this.switcherBadge(row, file, path);
      return file && recent.has(file.path) ? "recent" : "notes";
    });
    this.addHeads(results, rows, recentLeads(groups, "notes"));
  }
  /* Takes the folder part off the title (up to its last "/"), highlights and all, and returns it as text. */
  splitTitle(title) {
    const text = title.textContent;
    const cut = text.lastIndexOf("/");
    if (cut < 0) return "";
    const doc = title.ownerDocument;
    const walker = doc.createTreeWalker(
      title,
      4
      /* NodeFilter.SHOW_TEXT */
    );
    let seen = 0, node;
    while (node = walker.nextNode()) {
      const len = node.nodeValue.length;
      if (seen + len > cut) {
        const range = doc.createRange();
        range.setStart(title, 0);
        range.setEnd(node, cut - seen + 1);
        const frag = range.extractContents();
        return frag.textContent.replace(/\/$/, "");
      }
      seen += len;
    }
    return "";
  }
  fileOfSwitcherPath(path) {
    const v = this.app.vault;
    if (!v || !path) return null;
    const clean = path.replace(/\s+\([^)]*\)$/, "");
    for (const p of [path + ".md", path, clean + ".md", clean]) {
      const f = v.getAbstractFileByPath(p);
      if (f && !Array.isArray(f.children)) return f;
    }
    return null;
  }
  /* The note's type glyph, in its type's colour (the kit's badge); a file with no type keeps a quiet glyph of its kind. */
  switcherBadge(row, file, path) {
    const cache = file && this.app.metadataCache ? this.app.metadataCache.getFileCache(file) : null;
    const fm = cache && cache.frontmatter;
    const type = fm && typeof fm.type === "string" ? fm.type.trim() : "";
    const ext = file ? String(file.extension || "").toLowerCase() : (/\.([a-z0-9]+)$/i.exec(path || "") || [])[1] || "md";
    const kindIcon = { canvas: "layout-dashboard", pdf: "file", html: "globe", htm: "globe", base: "database", png: "image", jpg: "image", jpeg: "image", gif: "image", webp: "image", svg: "image", mp4: "film", mov: "film", mp3: "music", m4a: "music" }[ext];
    const schema = this.schema || IcorKit.defaultSchema();
    const known = type && schema.types && schema.types[type];
    const badge = IcorKit.typeBadge(row, { schema, type: known ? type : void 0, size: 24, label: false, icon: known ? void 0 : kindIcon || "file-text", cls: "icor-k-badge" });
    row.prepend(badge);
  }
  /* The small header over the left navigation (in place of the banner): the myICOR mark and the vault's name, in the
     text colour (the mark spends no marker), on the rows' own grid: the mark in the icon column, the name in the label
     column, as tall as the note's header beside it (styles.css). Only in the dense navigation, while the banner switch
     is on. 1.7.2: the generic lucide infinity in a tile gave way to the myICOR mark, bare. */
  syncNavHead() {
    const explorer = this.explorerEl();
    const want = this.settings.navStyle !== "rooms" && !!this.settings.showBanner && !this.styleSettingsActive() && this.isIcorVault();
    let had = explorer && typeof explorer.querySelector === "function" ? explorer.querySelector(`:scope > .${NAV_HEAD_CLASS}`) : null;
    if (had && typeof had.querySelector === "function" && !had.querySelector(".icor-myicor-mark")) {
      had.remove();
      had = null;
    }
    if (typeof document.querySelectorAll === "function") {
      for (const el of document.querySelectorAll(`.${NAV_HEAD_CLASS}`)) if (el !== had || !want) el.remove();
    }
    if (!explorer || !want) return;
    const vault = typeof this.app.vault.getName === "function" ? this.app.vault.getName() : "ICOR for Life";
    if (had && had.isConnected) {
      const name2 = had.querySelector(".icor-nav-head__name");
      if (name2 && name2.textContent !== vault) name2.textContent = vault;
      return;
    }
    const doc = explorer.ownerDocument || document;
    if (!doc || typeof doc.createElement !== "function" || typeof explorer.prepend !== "function") return;
    const head = doc.createElement("div");
    head.className = NAV_HEAD_CLASS;
    const mark = doc.createElement("span");
    mark.className = "icor-nav-head__mark";
    mark.setAttribute("aria-hidden", "true");
    head.appendChild(mark);
    drawMyIcorMark(mark);
    const name = doc.createElement("span");
    name.className = "icor-nav-head__name";
    name.textContent = vault;
    head.appendChild(name);
    head.setAttribute("aria-label", `${vault} · ICOR for Life`);
    explorer.prepend(head);
  }
  /* The gaps between the groups of top-level rows, and the folders that sit in the group above (see groupGaps). */
  applyStageHeads(explorer) {
    if (!explorer || typeof explorer.querySelectorAll !== "function") return;
    const dense = this.settings.navStyle !== "rooms" && !!this.settings.roomIcons;
    const tops = Array.from(explorer.querySelectorAll(".nav-files-container :is(.nav-folder-title, .nav-file-title)[data-path]")).filter((r) => !String(r.getAttribute("data-path")).includes("/"));
    const plan = dense ? groupGaps(tops.map((r) => ({
      path: r.getAttribute("data-path"),
      stage: r.getAttribute(STAGE_ATTR),
      file: r.classList ? r.classList.contains("nav-file-title") : false
    }))) : /* @__PURE__ */ new Map();
    for (const r of tops) {
      const item = r.parentElement;
      const p = plan.get(r.getAttribute("data-path"));
      if (item) {
        item.removeAttribute(STAGE_HEAD_ATTR);
        if (p && p.gap) item.setAttribute(GROUP_GAP_ATTR, p.gap);
        else item.removeAttribute(GROUP_GAP_ATTR);
      }
      if (p && p.trail) r.setAttribute(STAGE_TRAIL_ATTR, "");
      else r.removeAttribute(STAGE_TRAIL_ATTR);
    }
  }
  /* More as a menu (1.7.0): ICOR's other tools, a rule, Obsidian's own, and "Show all in the ribbon" to unfold them in
     place as before. A click on an entry is the icon's own click. */
  openMoreMenu(ev) {
    const rib = this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return;
    const items = rib.items.filter((i) => i.buttonEl && i.buttonEl.getAttribute("data-icor-ribbon") === "more").sort((a, b) => Number(a.buttonEl.style.order || 0) - Number(b.buttonEl.style.order || 0));
    const menu = new Menu();
    let added = 0;
    for (const it of items) {
      if (added && it.buttonEl.classList.contains("icor-ribbon-obsidian-first")) menu.addSeparator();
      added++;
      menu.addItem((m) => m.setTitle(it.title).setIcon(it.icon).onClick((e) => {
        const toTab = !!(e && (e.metaKey || e.ctrlKey));
        if (RIBBON_COMMANDS[it.id] && !toTab && this.runCommand(RIBBON_COMMANDS[it.id])) return;
        if (typeof it.callback === "function") it.callback(e || ev);
        else it.buttonEl.click();
      }));
    }
    menu.addSeparator();
    menu.addItem((m) => m.setTitle("Show all in the ribbon").setIcon("chevrons-down").onClick(async () => {
      this.settings.ribbonMoreOpen = true;
      await this.saveData(this.settings);
      this.arrangeRibbon();
    }));
    const r = this.ribbonMoreEl.getBoundingClientRect();
    menu.showAtPosition({ x: r.right + 4, y: r.top });
  }
  /* ---------------------------------------------------------- web pages --
     Registers the view and the two extensions once, while "Open HTML files in Obsidian" is on. Another plugin that
     opens .html already keeps them: two owners of one extension is an error in Obsidian, and theirs was first. */
  registerHtmlView() {
    if (!this.settings.openHtml || this.htmlRegistered) return false;
    if (typeof FileView !== "function" || typeof this.registerView !== "function" || typeof this.registerExtensions !== "function") return false;
    const reg = this.app.viewRegistry;
    const owner = reg && typeof reg.getTypeByExtension === "function" ? HTML_EXTENSIONS.map((e) => reg.getTypeByExtension(e)).find((t) => t && t !== VIEW_HTML) : null;
    if (owner) {
      console.info(`ICOR Interface: ${HTML_COPY.taken(owner)}`);
      return false;
    }
    const View = htmlViewClass(FileView);
    try {
      this.registerView(VIEW_HTML, (leaf) => new View(leaf, this));
      this.registerExtensions(HTML_EXTENSIONS, VIEW_HTML);
    } catch (e) {
      console.warn("ICOR Interface: could not register .html files", e);
      return false;
    }
    this.htmlRegistered = true;
    return true;
  }
  /* The absolute path of a vault file on the desktop, or null (a phone, or a vault not on a disk). */
  htmlFullPath(file) {
    const a = this.app.vault && this.app.vault.adapter;
    return file && a && typeof a.getFullPath === "function" ? a.getFullPath(file.path) : null;
  }
  canOpenHtmlInBrowser() {
    return !!electronShell() || typeof this.app.openWithDefaultApp === "function";
  }
  /* The system's default browser: Electron's openExternal with the file's address (a file:// link goes to the
     default browser, unlike window.open, which Obsidian may send to its own Web viewer); Obsidian's own "open in the
     default app" as the fallback. */
  async openHtmlInBrowser(file) {
    if (!file) return;
    const shell = electronShell();
    const full = this.htmlFullPath(file);
    try {
      if (shell && typeof shell.openExternal === "function" && full) {
        await shell.openExternal(fileUrlOf(full));
        return;
      }
      if (shell && typeof shell.openPath === "function" && full) {
        const problem = await shell.openPath(full);
        if (!problem) return;
      }
      if (typeof this.app.openWithDefaultApp === "function") {
        await this.app.openWithDefaultApp(file.path);
        return;
      }
    } catch (e) {
      console.warn("ICOR Interface: open in browser", e);
    }
    new Notice(HTML_COPY.openFailed);
  }
  canRevealHtml() {
    return !!(Platform && Platform.isDesktopApp) && typeof this.app.showInFolder === "function";
  }
  revealHtml(file) {
    if (file && this.canRevealHtml()) this.app.showInFolder(file.path);
  }
  onunload() {
    this.cancelTabInView();
    if (this.stopQuickBar) {
      this.stopQuickBar();
      this.stopQuickBar = null;
    }
    if (this.stopSchema) {
      this.stopSchema();
      this.stopSchema = null;
    }
    if (this.observer) this.observer.disconnect();
    this.observer = null;
    window.clearTimeout(this.navIndentTimer);
    for (const s of SWITCHES) document.body.classList.remove(s.cls);
    document.body.classList.remove(
      ...Object.values(LOOK_CLASSES),
      HIDE_SYSTEM_CLASS,
      PROPS_BOTTOM_CLASS,
      PROPS_FOLD_CLASS,
      EXPLORER_BUTTONS_CLASS,
      NAV_DENSE_CLASS,
      QUICK_BAR_CLASS,
      MENU_KEYS_CLASS
    );
    for (const el of document.querySelectorAll(`.${NAV_HEAD_CLASS}, .icor-k-head, .icor-menu-key`)) el.remove();
    for (const el of document.querySelectorAll(`[${STAGE_HEAD_ATTR}]`)) el.removeAttribute(STAGE_HEAD_ATTR);
    for (const el of document.querySelectorAll(`[${GROUP_GAP_ATTR}]`)) el.removeAttribute(GROUP_GAP_ATTR);
    for (const el of document.querySelectorAll(`[${STAGE_TRAIL_ATTR}]`)) el.removeAttribute(STAGE_TRAIL_ATTR);
    this.remeasureExplorer();
    this.applyOutline(0);
    this.teardownStatusBar();
    for (const row of document.querySelectorAll(`[${MANAGED}]`)) this.releaseRow(row);
    this.removeDiagramButtons();
    this.restoreNativeProperties();
    this.stopAppNav();
    this.stopChapters();
  }
  /* The active leaf's tab header scrolled into its row, a frame later (once Obsidian has drawn the switch), in the
     header's own window. One pending frame at a time; the latest leaf wins. Off, nothing is read or scrolled. */
  activeTabInView(leaf) {
    if (!this.settings.keepActiveTabInView) return;
    const ws = this.app.workspace;
    const target = leaf || ws && ws.activeLeaf || null;
    const header = target && target.tabHeaderEl;
    if (!header) return;
    this.tabInViewHeader = header;
    if (this.tabInViewFrame) return;
    const win = header.ownerDocument && header.ownerDocument.defaultView || null;
    if (!win) return;
    const run = () => {
      this.tabInViewFrame = null;
      const h = this.tabInViewHeader;
      this.tabInViewHeader = null;
      if (this.settings.keepActiveTabInView && h && h.isConnected !== false) keepTabInView(h);
    };
    this.tabInViewFrame = typeof win.requestAnimationFrame === "function" ? { win, id: win.requestAnimationFrame(run), raf: true } : { win, id: win.setTimeout(run, 0), raf: false };
  }
  cancelTabInView() {
    const f = this.tabInViewFrame;
    this.tabInViewFrame = null;
    this.tabInViewHeader = null;
    if (!f) return;
    if (f.raf && typeof f.win.cancelAnimationFrame === "function") f.win.cancelAnimationFrame(f.id);
    else if (!f.raf && typeof f.win.clearTimeout === "function") f.win.clearTimeout(f.id);
  }
  async saveSettings() {
    await this.saveData(this.settings);
    this.applyChrome();
    this.applyFolders();
    if (!this.settings.diagramsEnabled) this.removeDiagramButtons();
  }
  /* Old negative keys become their positive successors by inversion. The
     old key is dropped so the file never carries both answers. */
  migrate(saved) {
    const out = Object.assign({}, saved);
    for (const [oldKey, newKey] of Object.entries(LEGACY_KEYS)) {
      if (oldKey in out) {
        if (!(newKey in out)) out[newKey] = !out[oldKey];
        delete out[oldKey];
      }
    }
    for (const k of ["tocEnabled", "tocSticky", "tocDepth"]) delete out[k];
    return out;
  }
  /* ---------------------------------------------------------- first run -- */
  isIcorVault() {
    const root = this.app.vault.getRoot && this.app.vault.getRoot();
    if (!root || !root.children) return false;
    const names = root.children.filter((c) => c instanceof TFolder || c.children).map((c) => c.name);
    return ICOR_MARKERS.every((re) => names.some((n) => re.test(n)));
  }
  /* The three settings Objects held before 0.9.0, taken once from its saved settings; what this plugin already has
     wins. Objects stops writing them, so the two can never disagree after this. */
  async importFromObjects(saved) {
    const adapter = this.app.vault.adapter;
    if (!adapter || typeof adapter.exists !== "function") return;
    try {
      const path = `${this.app.vault.configDir}/plugins/icor-for-life-objects/data.json`;
      if (!await this.app.vault.adapter.exists(path)) return;
      const o = JSON.parse(await this.app.vault.adapter.read(path)) || {};
      let changed = false;
      for (const k of FROM_OBJECTS) if (!(k in saved) && k in o) {
        this.settings[k] = o[k];
        changed = true;
      }
      if (!PROPERTY_PLACES.includes(this.settings.properties)) this.settings.properties = "top";
      if (changed) await this.saveData(this.settings);
    } catch (e) {
      console.warn("ICOR Interface: the settings from Objects could not be read", e);
    }
  }
  /* ------------------------------------------------------ the ribbon in sections --
     2026-11-29: "a dedicated ICOR for Life section with a More that unfolds any other items; pin icons to always
     show". 1.5.0 (2026-12-03): Home first (ICOR Focus's own button, its tooltip "Home · Focus", a click opens Focus on
     Today in the Focus tab already open), then Start here (pinned by key), then More, folded; inside More ICOR's tools
     come first, a hairline, then Obsidian's own. Nothing is removed or re-added: each of Obsidian's ribbon buttons gets
     a group and a CSS order (styles.css draws the rest), and the More button is the one element this adds. Obsidian's
     own hide-and-reorder (right-click the ribbon's empty space) still works; a right-click on an icon pins or unpins
     it. With Interface off, every button is as Obsidian made it. */
  startRibbonSections() {
    const rib = this.app.workspace.leftRibbon;
    const el = rib && rib.ribbonItemsEl;
    if (!el || !Array.isArray(rib.items)) return;
    this.offerStartHere();
    this.arrangeRibbon();
    let timer = 0;
    const again = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => this.arrangeRibbon(), 50);
    };
    const mo = new MutationObserver((records) => {
      const moreGone = !!this.ribbonMoreEl && this.ribbonMoreEl.parentElement !== el;
      if (moreGone || records.some((r) => [...r.addedNodes, ...r.removedNodes].some((n) => n !== this.ribbonMoreEl))) again();
    });
    mo.observe(el, { childList: true });
    this.register(() => {
      mo.disconnect();
      window.clearTimeout(timer);
      this.clearRibbon(rib);
    });
    this.registerDomEvent(el, "contextmenu", (ev) => {
      if (!this.settings.ribbonSections) return;
      const btn = ev.target && ev.target.closest ? ev.target.closest(".side-dock-ribbon-action") : null;
      if (!btn || btn === this.ribbonMoreEl || btn.getAttribute("data-icor-ribbon") === "home") return;
      const item = rib.items.find((i) => i.buttonEl === btn);
      if (!item) return;
      ev.preventDefault();
      ev.stopPropagation();
      const key = item.id || item.title;
      const at = this.settings.ribbonPinned.indexOf(key);
      const menu = new Menu();
      if (at < 0) menu.addItem((m) => m.setTitle("Pin to the top").setIcon("pin").onClick(() => this.pinIcon(key)));
      else {
        menu.addItem((m) => m.setTitle("Unpin, into More").setIcon("pin-off").onClick(() => this.unpinIcon(at)));
        if (at > 0) menu.addItem((m) => m.setTitle("Move up").setIcon("arrow-up").onClick(() => this.movePin(at, -1)));
        if (at < this.settings.ribbonPinned.length - 1) menu.addItem((m) => m.setTitle("Move down").setIcon("arrow-down").onClick(() => this.movePin(at, 1)));
      }
      menu.showAtMouseEvent(ev);
    });
  }
  /* The ribbon's items as the pure functions read them. Obsidian keys each `<plugin id>:<title>`; `present` is false
     for an icon whose plugin is off (Obsidian keeps the item and drops its button). */
  ribbonView() {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return [];
    return rib.items.map((i) => ({ id: i.id || i.title, title: i.title, icon: i.icon, hidden: !!i.hidden, present: !!i.buttonEl }));
  }
  /* The host's core plugins, or the known list when it does not say (app.internalPlugins is not in obsidian.d.ts). */
  corePlugins() {
    const ip = this.app.internalPlugins;
    const ids = ip && ip.plugins && typeof ip.plugins === "object" ? Object.keys(ip.plugins) : [];
    return ids.length ? ids : CORE_PLUGINS;
  }
  /* The stage colour an ICOR icon wears, from the vault's own palette. */
  ribbonTone(id) {
    const key = RIBBON_TONES[pluginOfKey(id) || ""];
    if (!key) return null;
    const map = this.stageMap || buildStageMap(null);
    const c = map.palette && map.palette.get(key);
    return c ? { key, ink: c.ink, paper: c.paper } : null;
  }
  arrangeRibbon() {
    const rib = this.app.workspace.leftRibbon;
    const el = rib && rib.ribbonItemsEl;
    if (!el || !Array.isArray(rib.items)) return;
    this.applyObsidianIcons();
    const on = !!this.settings.ribbonSections;
    el.toggleClass("icor-ribbon-sections", on);
    el.toggleClass("icor-ribbon-quiet", on);
    if (!on) {
      this.clearRibbon(rib);
      return;
    }
    const items = this.ribbonView();
    const res = resolvePins(items, this.settings.ribbonPinned, this.settings.ribbonPinIcons);
    if (res.changed || !sameMap(res.icons, this.settings.ribbonPinIcons)) {
      this.settings.ribbonPinned = res.pinned;
      this.settings.ribbonPinIcons = res.icons;
      void this.saveData(this.settings);
    }
    const plan = ribbonPlan(items, this.settings.ribbonPinned, { match: res.match, core: this.corePlugins() });
    rib.items.forEach((item, i) => {
      if (item.buttonEl) this.dressRibbonButton(item, plan[i]);
    });
    let more = this.ribbonMoreEl;
    if (!more) {
      more = this.ribbonMoreEl = el.createDiv({ cls: "clickable-icon side-dock-ribbon-action icor-ribbon-more" });
      more.addEventListener("click", async (ev) => {
        if (!this.settings.ribbonMoreOpen) {
          this.openMoreMenu(ev);
          return;
        }
        this.settings.ribbonMoreOpen = false;
        await this.saveData(this.settings);
        this.arrangeRibbon();
      });
    } else if (more.parentElement !== el) el.appendChild(more);
    const open = !!this.settings.ribbonMoreOpen;
    const count = plan.filter((p) => p && p.group === "more").length;
    more.style.setProperty("order", "100");
    more.classList.toggle("is-empty", count === 0);
    setIcon(more, open ? "chevrons-up" : "more-horizontal");
    more.setAttribute("aria-label", open ? "Fewer icons" : `More icons (${count})`);
    more.setAttribute("data-tooltip-position", "right");
    el.toggleClass("is-open", open);
    if (this.navSoon) this.navSoon(80);
  }
  /* One button, as the plan says: its group and order, the hairline above Obsidian's own, its stage colour, and for
     Home the "Home · " tooltip and the click that opens Focus on Today. */
  dressRibbonButton(item, p) {
    const b = item.buttonEl;
    if (!p) {
      this.undressRibbonButton(item);
      return;
    }
    b.setAttribute("data-icor-ribbon", p.group);
    b.style.setProperty("order", String(p.order));
    b.classList.toggle("icor-ribbon-obsidian-first", !!p.firstObsidian);
    const tone = this.ribbonTone(item.id || "");
    if (tone) {
      b.setAttribute("data-icor-tone", tone.key);
      b.style.setProperty("--icor-ribbon-ink", tone.ink);
      b.style.setProperty("--icor-ribbon-paper", tone.paper);
    } else this.untone(b);
    if (p.group === "home") {
      b.setAttribute("data-icor-home", "");
      b.setAttribute("aria-label", homeLabel(item.title));
      this.hookHome(b);
    } else if (b.hasAttribute("data-icor-home")) {
      b.removeAttribute("data-icor-home");
      b.setAttribute("aria-label", item.title);
    }
  }
  untone(b) {
    b.removeAttribute("data-icor-tone");
    b.style.removeProperty("--icor-ribbon-ink");
    b.style.removeProperty("--icor-ribbon-paper");
  }
  undressRibbonButton(item) {
    const b = item.buttonEl;
    if (!b) return;
    b.removeAttribute("data-icor-ribbon");
    b.style.removeProperty("order");
    b.classList.remove("icor-ribbon-obsidian-first");
    this.untone(b);
    if (b.hasAttribute("data-icor-home")) {
      b.removeAttribute("data-icor-home");
      b.setAttribute("aria-label", item.title);
    }
  }
  /* Every button back as Obsidian made it, and More gone. */
  clearRibbon(rib) {
    const el = rib && rib.ribbonItemsEl;
    if (el) {
      el.classList.remove("icor-ribbon-sections", "icor-ribbon-quiet", "is-open");
    }
    if (this.ribbonMoreEl) {
      this.ribbonMoreEl.remove();
      this.ribbonMoreEl = null;
    }
    for (const item of rib && Array.isArray(rib.items) ? rib.items : []) this.undressRibbonButton(item);
  }
  /* Home's click: Focus on Today, in the Focus tab already open (Focus's own command). Caught before Focus's own click,
     which opens the view Focus showed last; an older Focus without the command keeps its own click. */
  hookHome(b) {
    if (!this.homeHooked) this.homeHooked = /* @__PURE__ */ new WeakSet();
    if (this.homeHooked.has(b)) return;
    this.homeHooked.add(b);
    const fn = (ev) => {
      this.homeClick(ev, b);
    };
    b.addEventListener("click", fn, true);
    this.register(() => {
      if (typeof b.removeEventListener === "function") b.removeEventListener("click", fn, true);
    });
  }
  homeClick(ev, b) {
    if (!this.settings.ribbonSections || b.getAttribute("data-icor-ribbon") !== "home") return false;
    const cmds = this.app.commands;
    if (!cmds || typeof cmds.executeCommandById !== "function") return false;
    if (typeof cmds.findCommand === "function" && !cmds.findCommand(FOCUS_TODAY_COMMAND)) return false;
    if (ev) {
      ev.preventDefault();
      if (typeof ev.stopImmediatePropagation === "function") ev.stopImmediatePropagation();
      ev.stopPropagation();
    }
    cmds.executeCommandById(FOCUS_TODAY_COMMAND);
    return true;
  }
  /* Obsidian's own icons shown in More or hidden, through Obsidian's own hidden flag (see obsidianIconsPlan). */
  applyObsidianIcons() {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return false;
    const s = this.settings;
    const r = obsidianIconsPlan(this.ribbonView(), s.ribbonObsidianIcons, { hiddenByIcor: s.ribbonHiddenByIcor, seen: s.ribbonObsidianSeen }, this.corePlugins());
    if (r.hide.length || r.show.length) {
      for (const it of rib.items) {
        if (r.hide.includes(it.id)) it.hidden = true;
        if (r.show.includes(it.id)) it.hidden = false;
      }
      if (typeof rib.onChange === "function") rib.onChange(true);
      else {
        for (const it of rib.items) if (it.buttonEl && typeof it.buttonEl.toggle === "function") it.buttonEl.toggle(!it.hidden);
        if (typeof this.app.workspace.requestSaveLayout === "function") this.app.workspace.requestSaveLayout();
      }
    }
    if (!samePins(r.hiddenByIcor, s.ribbonHiddenByIcor) || !samePins(r.seen, s.ribbonObsidianSeen)) {
      s.ribbonHiddenByIcor = r.hiddenByIcor;
      s.ribbonObsidianSeen = r.seen;
      void this.saveData(s);
    }
    return r.hide.length + r.show.length > 0;
  }
  async setObsidianIcons(mode) {
    this.settings.ribbonObsidianIcons = mode === "hide" ? "hide" : "more";
    if (mode === "hide") this.settings.ribbonObsidianSeen = [];
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }
  /* A member still on the pins from before 1.5.0 is offered Start here, once, in a notice they can act on. */
  offerStartHere() {
    const s = this.settings;
    if (s.ribbonStartHereOffered || !pinsAlike(s.ribbonPinned, OLD_DEFAULT_PINS)) return false;
    s.ribbonStartHereOffered = true;
    void this.saveData(s);
    const text = "Your left ribbon has a new Start here set: Focus as Home, then the daily note, Quick capture, the journal, the Planner, ICOR Agents and New object.";
    let msg = text;
    if (typeof createFragment === "function") {
      msg = createFragment((f) => {
        f.createDiv({ text });
        const row = f.createDiv({ cls: "icor-ribbon-offer" });
        row.createEl("button", { text: "Use Start here" }).addEventListener("click", () => {
          void this.useStartHere();
        });
        row.createEl("button", { text: "Keep mine" });
      });
    }
    new Notice(msg, 0);
    return true;
  }
  async useStartHere() {
    this.settings.ribbonPinned = START_HERE.slice();
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }
  async pinIcon(key) {
    const pinned = this.settings.ribbonPinned;
    if (!key || pinned.includes(key)) return;
    pinned.push(key);
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }
  async unpinIcon(at) {
    this.settings.ribbonPinned.splice(at, 1);
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }
  async movePin(at, by) {
    const pinned = this.settings.ribbonPinned;
    const to = at + by;
    if (at < 0 || at >= pinned.length || to < 0 || to >= pinned.length) return;
    const [k] = pinned.splice(at, 1);
    pinned.splice(to, 0, k);
    await this.saveData(this.settings);
    this.arrangeRibbon();
  }
  /* Home's icon on the ribbon now (Focus on, its icon not hidden), or null. */
  homeItem() {
    return this.ribbonView().find((it) => it.present && !it.hidden && pluginOfKey(it.id) === RIBBON_HOME_PLUGIN) || null;
  }
  /* Every ICOR for Life plugin keeps its launcher in Obsidian's ribbon (2026-11-23), and nothing reroutes the
     file controls any more: a first run hides neither, in any vault. */
  applyFirstRunDefaults() {
    if (!this.isIcorVault()) return;
    this.firstRunApplied = true;
  }
  /* ------------------------------------------------------------- chrome -- */
  styleSettingsActive() {
    const plugins = this.app.plugins;
    return !!(plugins && plugins.enabledPlugins && plugins.enabledPlugins.has(STYLE_SETTINGS_ID));
  }
  /* The active theme's name, '' for Obsidian's default, null when this build
     does not say. Neither read is in obsidian.d.ts, so both are checked. */
  activeThemeName() {
    const { vault, customCss } = this.app;
    const config = vault && typeof vault.getConfig === "function" ? vault.getConfig("cssTheme") : void 0;
    if (typeof config === "string") return config;
    return customCss && typeof customCss.theme === "string" ? customCss.theme : null;
  }
  /* Said in the switch's own description, never in a notice. Empty unless
     the ribbon is hidden and the theme is known not to be INKLINE. */
  ribbonThemeHint() {
    if (this.settings.showRibbon) return "";
    const theme = this.activeThemeName();
    if (theme === null || theme === INKLINE_THEME) return "";
    return "INKLINE is not the active theme, so Interface hides the ribbon itself.";
  }
  /* Style Settings owns the same five classes when it is installed. Two
     things writing one class on their own schedules is a fight the user
     watches and cannot referee, so this plugin steps aside entirely and the
     settings tab says so. */
  applyChrome() {
    this.applyOutline(this.settings.outlineDepth);
    this.applyStatusBar();
    this.applyNotes();
    document.body.toggleClass(EXPLORER_BUTTONS_CLASS, !this.settings.showExplorerButtons);
    const dense = this.settings.navStyle !== "rooms";
    const navBefore = this.navClassKey();
    document.body.toggleClass(NAV_DENSE_CLASS, dense);
    document.body.toggleClass(QUICK_BAR_CLASS, this.settings.quickBar !== false);
    document.body.toggleClass(MENU_KEYS_CLASS, this.settings.menuKeys !== false);
    this.syncNavHead();
    if (!this.styleSettingsActive()) {
      for (const s of SWITCHES) {
        const on = s.key === "showRibbon" && this.settings.appNav ? true : !!this.settings[s.key];
        document.body.classList.toggle(s.cls, s.on === "present" ? on : !on);
      }
      if (dense && this.settings.showBanner && this.isIcorVault()) document.body.classList.add("icor-hide-banner");
    }
    if (this.navClassKey() !== navBefore) {
      this.navIndentKey = "";
      this.remeasureExplorer();
    }
  }
  navClassKey() {
    const b = document.body;
    return b ? `${b.classList.contains(NAV_DENSE_CLASS)}|${b.classList.contains("icor-rooms-off")}` : "";
  }
  /* The Look, _System and the properties: classes on <body>. The Look is the theme's (INKLINE reads the class; Style
     Settings can set it too, whichever ran last wins); _System and the properties work on any theme (styles.css). */
  applyNotes() {
    const b = document.body.classList;
    const look = this.settings.look === "flat" ? "flat" : "gradient";
    for (const [k, cls] of Object.entries(LOOK_CLASSES)) b.toggle(cls, k === look);
    b.toggle(HIDE_SYSTEM_CLASS, !this.settings.showSystem);
    b.toggle(PROPS_BOTTOM_CLASS, this.settings.properties === "bottom");
    b.toggle(PROPS_FOLD_CLASS, this.settings.properties === "collapsed");
    this.syncNativeProperties();
    this.foldProperties();
  }
  /* "Hidden in notes" is Obsidian's own switch (Settings, Editor, Properties in document), so it is set there, not
     imitated: Hidden while this plugin says sidebar, back to Visible when it says anything else (only if Obsidian is
     on Hidden, so its Source mode is left alone). The note's properties then live in the File properties panel. */
  nativeProperties() {
    const v = this.app.vault.getConfig ? this.app.vault.getConfig("propertiesInDocument") : null;
    return typeof v === "string" ? v : "visible";
  }
  syncNativeProperties() {
    if (!this.app.vault.setConfig) return;
    const native = this.nativeProperties();
    if (this.settings.properties === "sidebar") {
      if (native !== "hidden") this.app.vault.setConfig("propertiesInDocument", "hidden");
      this.app.workspace.onLayoutReady(() => {
        void this.showPropertiesPanel(false);
      });
    } else if (native === "hidden") {
      this.app.vault.setConfig("propertiesInDocument", this.nativeBefore() === "hidden" ? "visible" : this.nativeBefore());
    }
  }
  /* What Obsidian's own Properties in document said before this plugin set it (1.5.3), kept in data.json so it is put
     back when the plugin is turned off: without Interface, a note shows its properties the way plain Obsidian would.
     Found Hidden while this plugin already said sidebar means an earlier Interface set it, so Obsidian's own was
     Visible; found Hidden otherwise is the member's own choice and stays. A record from a run whose unload never came
     (Obsidian quit) is kept. */
  rememberNativeProperties(saved) {
    const found = this.nativeProperties();
    const prior = saved && typeof saved.nativePropertiesBefore === "string" ? saved.nativePropertiesBefore : null;
    const ours = !!saved && saved.properties === "sidebar";
    let before = found;
    if (found === "hidden" && ours) before = prior || "visible";
    this.settings.nativePropertiesBefore = before;
    if (prior !== before) void this.saveData(this.settings);
  }
  nativeBefore() {
    const v = this.settings && this.settings.nativePropertiesBefore;
    return typeof v === "string" ? v : "visible";
  }
  /* On the way out: Obsidian's own switch back to what it was before this plugin, if this plugin changed it. */
  restoreNativeProperties() {
    if (!this.app.vault.setConfig || !this.settings || typeof this.settings.nativePropertiesBefore !== "string") return;
    const before = this.settings.nativePropertiesBefore;
    if (this.nativeProperties() !== before) this.app.vault.setConfig("propertiesInDocument", before);
  }
  /* Obsidian's File properties panel (the open note's properties; "All properties" is the vault's list) in the right
     sidebar: made if it is not there, brought forward when asked. */
  async showPropertiesPanel(reveal) {
    const ws = this.app.workspace;
    let leaf = ws.getLeavesOfType("file-properties")[0];
    if (!leaf) {
      leaf = ws.getRightLeaf(false);
      if (!leaf) return;
      await leaf.setViewState({ type: "file-properties", active: false });
      reveal = true;
    }
    if (reveal) await ws.revealLeaf(leaf);
  }
  /* Folds the properties of every open note once per note, through Obsidian's own toggle so it keeps its state, and
     hands the keyboard back to the note (the toggle takes focus, and the theme would draw a focus ring). */
  foldProperties() {
    if (this.settings.properties !== "collapsed") return;
    if (!this.folded) this.folded = /* @__PURE__ */ new WeakMap();
    this.app.workspace.iterateAllLeaves((leaf) => {
      const view = leaf.view;
      if (!view || !view.file || view.getViewType() !== "markdown") return;
      const box = view.containerEl.querySelector(".metadata-container");
      if (!box || this.folded.get(box) === view.file.path) return;
      this.folded.set(box, view.file.path);
      if (!box.classList.contains("is-collapsed")) {
        const head = box.querySelector(".metadata-properties-heading");
        if (head) head.click();
        if (box.contains(document.activeElement) && view.editor) view.editor.focus();
      }
    });
    this.countProperties();
  }
  /* How many properties a folded bar holds, shown at its right end. */
  countProperties() {
    this.app.workspace.iterateAllLeaves((leaf) => {
      const view = leaf.view;
      if (!view || !view.file || view.getViewType() !== "markdown") return;
      const head = view.containerEl.querySelector(".metadata-properties-heading");
      if (!head) return;
      const fm = (this.app.metadataCache.getFileCache(view.file) || {}).frontmatter || {};
      const n = Object.keys(fm).filter((k) => k !== "position").length;
      head.setAttribute("data-icor-count", n ? String(n) : "");
    });
  }
  /* The core Outline has no API, but it is a tree of nested .tree-item
     elements, and a body class plus one CSS rule per depth is enough to stop
     it at a nesting level. 0 means every level. Only ever one depth class on
     body at a time. */
  applyOutline(depth) {
    const d = Math.max(0, Math.min(6, Number(depth) || 0));
    for (const cls of [...document.body.classList]) {
      if (cls.startsWith(OUTLINE_DEPTH_PREFIX)) document.body.classList.remove(cls);
    }
    if (d > 0) document.body.classList.add(OUTLINE_DEPTH_PREFIX + d);
  }
  /* --------------------------------------------------------- status bar --
     Obsidian docks the status bar at the bottom right of the MAIN window;
     pop-out windows have none, so there is nothing to fold there and the
     round button exists only in the main window. Mobile has no status bar
     either, and the feature stays out of the way there entirely. */
  statusBarFeatureActive() {
    return !!this.settings.statusBarCollapsible && !Platform.isMobile;
  }
  statusBarEl() {
    return document.querySelector(".status-bar");
  }
  /* Idempotent: called on layout-ready, on every layout change and after
     every save. Builds the two controls once, then only moves the class. */
  applyStatusBar() {
    const bar = this.statusBarEl();
    if (!this.statusBarFeatureActive() || !bar) {
      this.teardownStatusBar();
      return;
    }
    if (!this.statusItem || !this.statusItem.parentElement) {
      const item = this.addStatusBarItem();
      item.addClass("mod-clickable");
      item.addClass(STATUS_ITEM_CLASS);
      item.setAttribute("role", "button");
      item.setAttribute("tabindex", "0");
      item.setAttribute("aria-label", STATUS_ITEM_LABEL);
      item.setAttribute("data-tooltip-position", "top");
      setIcon(item, STATUS_ITEM_ICON);
      item.addEventListener("click", () => this.toggleStatusBar());
      item.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        this.toggleStatusBar();
      });
      bar.prepend(item);
      this.statusItem = item;
    }
    if (!this.statusFab || !this.statusFab.parentElement) {
      const zone = document.body.createDiv({ cls: STATUS_ZONE_CLASS });
      const fab = zone.createEl("button", {
        cls: STATUS_FAB_CLASS,
        attr: { "aria-label": STATUS_FAB_LABEL, "data-tooltip-position": "top", type: "button" }
      });
      setIcon(fab, STATUS_FAB_ICON);
      fab.addEventListener("click", () => this.toggleStatusBar());
      this.statusZone = zone;
      this.statusFab = fab;
    }
    document.body.classList.toggle(STATUS_COLLAPSED_CLASS, !!this.settings.statusBarCollapsed);
    document.body.classList.toggle(STATUS_HOVER_CLASS, !!this.settings.statusBarButtonOnHover);
  }
  /* Everything the feature put in place comes off: the classes, the item,
     the zone with its button. Obsidian's own bar is exactly as it was. */
  teardownStatusBar() {
    document.body.classList.remove(STATUS_COLLAPSED_CLASS);
    document.body.classList.remove(STATUS_HOVER_CLASS);
    if (this.statusItem) this.statusItem.remove();
    if (this.statusZone) this.statusZone.remove();
    this.statusItem = null;
    this.statusZone = null;
    this.statusFab = null;
  }
  async toggleStatusBar() {
    this.settings.statusBarCollapsed = !this.settings.statusBarCollapsed;
    await this.saveSettings();
    const next = this.settings.statusBarCollapsed ? this.statusFab : this.statusItem;
    if (next && typeof next.focus === "function") next.focus();
  }
  /* -------------------------------------------------------- auto-reveal --
   * "Auto-reveal current file" is Obsidian's own switch: with it on, opening
   * a note highlights it in the folder tree. The host offers exactly one way
   * to flip it - a button on the file-explorer toolbar - and registers no
   * command for it, so it cannot be bound to a hotkey and cannot be reached
   * from the command palette. Measured against the Obsidian 1.13.7 bundle on
   * 2026-09-17: eight `file-explorer:` command ids and not one touches
   * autoReveal. A suite that reduces that toolbar has to put the switch back
   * somewhere, and this plugin is where the host's own controls live.
   *
   * THE STATE IS NOT COPIED INTO data.json, and that is the design. It
   * belongs to Obsidian's workspace layout, which is where the host reads it
   * from on the next start; a second copy here would be a second writer on
   * one setting, the same fight `applyChrome` steps out of when Style
   * Settings is installed. So this reads and writes the live leaf and keeps
   * nothing.
   *
   * Through the public leaf API only: `getViewState()` to read, and
   * `setViewState()` with the SAME view type to write, which the host
   * forwards straight to the view's `setState` without rebuilding the view -
   * so the tree keeps its scroll position and its open folders. `active` is
   * deliberately absent from the object: it would pull focus into the
   * sidebar, and this command is meant to be usable from the note you are
   * writing. `requestSaveLayout` is the host's own call for "this is worth
   * persisting", and it is needed because a same-type setViewState does not
   * trigger a layout save on its own. */
  fileExplorerLeaf() {
    const ws = this.app.workspace;
    const leaves = ws && typeof ws.getLeavesOfType === "function" ? ws.getLeavesOfType("file-explorer") : null;
    return leaves && leaves.length ? leaves[0] : null;
  }
  /* true, false, or null for "there is nothing to ask". The three answers are
       distinct on purpose: null is what makes the command withdraw instead of
       reporting a state it invented.
  
       THE KEY IS THE CAPABILITY PROBE, not a default. Auto-reveal arrived in
       Obsidian 1.8.3 (desktop, 2025-01-30) and this manifest floors at 1.5.0,
       because every API used here predates that and raising the floor would shut
       members out of the whole plugin for one toggle. On 1.5.0 to 1.8.2 the file
       explorer emits no `autoReveal` and ignores one on write, so reading an
       absent key as `false` would offer a switch that writes nowhere and a
       notice that says ON while nothing happened. From 1.8.3 the host always
       emits it as a boolean, so `typeof === 'boolean'` is an exact probe for
       "this Obsidian has the setting". (Flint, review of 0.7.0, 2026-09-17.) */
  autoRevealState() {
    const leaf = this.fileExplorerLeaf();
    if (!leaf || typeof leaf.getViewState !== "function") return null;
    const view = leaf.getViewState();
    const state = view && view.state || {};
    return typeof state.autoReveal === "boolean" ? state.autoReveal : null;
  }
  async setAutoReveal(on) {
    const leaf = this.fileExplorerLeaf();
    if (!leaf || typeof leaf.getViewState !== "function") return null;
    const view = leaf.getViewState();
    await leaf.setViewState({
      type: view.type,
      state: Object.assign({}, view.state, { autoReveal: !!on })
    });
    const ws = this.app.workspace;
    if (ws && typeof ws.requestSaveLayout === "function") ws.requestSaveLayout();
    return !!on;
  }
  /* The notice names the state it landed in rather than the act, because
     "Toggled auto-reveal" leaves the user to guess which way it went. */
  async toggleAutoReveal() {
    const current = this.autoRevealState();
    if (current === null) return null;
    const next = await this.setAutoReveal(!current);
    if (next === null) return null;
    new Notice(`Auto-reveal current file is ${next ? "ON" : "OFF"}`);
    return next;
  }
  /* ------------------------------------------------ the explorer's buttons --
   * Collapse all is not in Obsidian's API and has no command, so the ribbon
   * icon presses the host's OWN button, as ICOR Connect's command does: one
   * implementation, the folds saved by the host, and the host's button (when
   * shown) flipping with it. The button is found by its glyph, which the host
   * swaps between `chevrons-down-up` (collapse) and `chevrons-up-down` (all
   * folded, so expand); a hidden button still takes a click. The row is only
   * read and clicked, never written: no class, attribute or child of it is
   * changed here. A sidebar tab Obsidian has not loaded since start
   * (`isDeferred`) is loaded first, through the public `loadIfDeferred`. */
  collapseButton() {
    const leaf = this.fileExplorerLeaf();
    const root = leaf && leaf.view && leaf.view.containerEl;
    const row = root && typeof root.querySelector === "function" ? root.querySelector(EXPLORER_ROW) : null;
    if (!row) return null;
    for (const btn of row.querySelectorAll(".clickable-icon")) {
      if (btn.querySelector(".lucide-chevrons-down-up")) return { btn, folded: false };
      if (btn.querySelector(".lucide-chevrons-up-down")) return { btn, folded: true };
    }
    return null;
  }
  /* A press does what the icon said. Normally the host's button and the icon agree; but a tree Obsidian had not
     loaded yet could not tell the icon anything, so on the press that loads it, a tree already folded the way the icon
     offered is left as it is and only the icon catches up. */
  async toggleCollapseAll({ fromRibbon = false } = {}) {
    const leaf = this.fileExplorerLeaf();
    if (!leaf) {
      new Notice("The file tree is turned off: turn on the file explorer core plugin first.");
      return null;
    }
    const wasDeferred = !!leaf.isDeferred;
    if (wasDeferred && typeof leaf.loadIfDeferred === "function") await leaf.loadIfDeferred();
    const found = this.collapseButton();
    if (!found) {
      new Notice("This version of Obsidian has no collapse button in the file tree.");
      return null;
    }
    if (fromRibbon && wasDeferred && this.collapseRibbonEl) {
      const fold = this.collapseRibbonEl.getAttribute("aria-label") !== EXPAND_LABEL;
      if (found.folded === fold) {
        this.syncCollapseRibbon();
        return found.folded;
      }
    }
    found.btn.click();
    this.syncCollapseRibbon();
    return !found.folded;
  }
  /* The ribbon icon says what a press will do, read off the host's button: all folded, it offers to expand. */
  syncCollapseRibbon() {
    const el = this.collapseRibbonEl;
    if (!el) return;
    const found = this.collapseButton();
    const folded = !!(found && found.folded);
    setIcon(el, folded ? EXPAND_ICON : COLLAPSE_ICON);
    const label2 = folded ? EXPAND_LABEL : COLLAPSE_LABEL;
    if (typeof setTooltip === "function") setTooltip(el, label2);
    else el.setAttribute("aria-label", label2);
  }
  /* Obsidian's executeCommandById answers true whenever the command exists, even when its own check said no (1.15.1),
     so the two reasons it cannot run are asked first: no open note, or no File explorer to show it in. */
  revealActiveFile() {
    const ws = this.app.workspace;
    const file = ws && typeof ws.getActiveFile === "function" ? ws.getActiveFile() : null;
    if (!file) {
      new Notice("Open a note first, then this shows it in the file tree.");
      return false;
    }
    const cmds = this.app.commands;
    const known = cmds && typeof cmds.findCommand === "function" ? !!cmds.findCommand(REVEAL_COMMAND) : true;
    if (!known || !cmds || typeof cmds.executeCommandById !== "function" || !this.fileExplorerLeaf()) {
      new Notice("The file tree is turned off: turn on the file explorer core plugin first.");
      return false;
    }
    cmds.executeCommandById(REVEAL_COMMAND);
    return true;
  }
  /* ------------------------------------------------------------ folders -- */
  explorerEl() {
    return document.querySelector('.workspace-leaf-content[data-type="file-explorer"]');
  }
  observeExplorer() {
    const explorer = this.explorerEl();
    if (!explorer || this.observer) return;
    this.observer = new MutationObserver(() => {
      window.clearTimeout(this.observerTimer);
      this.observerTimer = window.setTimeout(() => {
        this.applyFolders();
        this.syncCollapseRibbon();
      }, 150);
    });
    this.observer.observe(explorer, { childList: true, subtree: true });
  }
  folderConfig(path) {
    return this.settings.folders.find((f) => f.path === path) || null;
  }
  /* The vault's schema, through the kit, and the stage map from it. No
     schema, or one that is not one: the kit's own; one without `stages`: the
     kit's stages. */
  async loadStages() {
    if (!this.kit) this.kit = IcorKit.kitFor(this.app, null);
    return this.setStages(await this.kit.load());
  }
  /* The schema the kit has: the vault's, or its own when the vault has none
     (then the stages are the kit's, a 2.x vault keeps its folders' stages and
     no folder wears a type's colour, as before the kit). */
  setStages(schema) {
    this.stageMap = buildStageMap(this.kit && this.kit.source() === "built in" ? null : schema);
    this.schema = schema && typeof schema === "object" ? schema : null;
    this.iconCache = /* @__PURE__ */ new Map();
    return this.stageMap;
  }
  stageLook(path) {
    if (!this.stageMap) this.stageMap = buildStageMap(null);
    return stageLook(this.stageMap, path);
  }
  /* The member's own settings for a folder win; otherwise its stage decides. */
  applyFolders() {
    const explorer = this.explorerEl();
    if (!explorer) return;
    for (const row of explorer.querySelectorAll(".nav-folder-title[data-path]")) {
      const path = row.getAttribute("data-path");
      const look = this.stageLook(path);
      const cfg = this.folderConfig(path);
      if (cfg && cfg.kind) this.claimRow(row, cfg, look && look.stage);
      else if (look) this.claimRow(row, look.defaults, look.stage);
      else if (row.hasAttribute(MANAGED)) this.releaseRow(row);
    }
    try {
      this.applyStageHeads(explorer);
      if (!explorer.querySelector(`:scope > .${NAV_HEAD_CLASS}`)) this.syncNavHead();
    } catch (e) {
    }
    this.checkNavIndent(explorer);
  }
  /* 1.7.1 (ICOR-62): every top-level row at the one indent the stylesheet gives (--icor-nav-indent), clicked or not.
     Obsidian keeps the indent it measured on each row; a row measured before the dense rule applied is asked to
     measure again, once per stale state. */
  checkNavIndent(explorer) {
    if (!explorer || typeof explorer.querySelectorAll !== "function" || typeof getComputedStyle !== "function") return;
    const raw = getComputedStyle(document.body).getPropertyValue("--icor-nav-indent");
    const want = raw && raw.trim() ? parseFloat(raw) : null;
    window.clearTimeout(this.navIndentTimer);
    const b = document.body;
    if (want === null && b && b.classList.contains(NAV_DENSE_CLASS) && !b.classList.contains("icor-rooms-off")) {
      this.navIndentTries = (this.navIndentTries || 0) + 1;
      if (this.navIndentTries <= 20) this.navIndentTimer = window.setTimeout(() => this.checkNavIndent(this.explorerEl()), 150);
      return;
    }
    this.navIndentTries = 0;
    const rows = Array.from(explorer.querySelectorAll(".nav-files-container > div > .tree-item > .tree-item-self")).filter((r) => r.offsetParent !== null);
    const key = indentStale(rows.map((r) => r.style ? r.style.getPropertyValue("padding-inline-start") : ""), want);
    if (!key) {
      this.navIndentKey = "";
      return;
    }
    if (key === this.navIndentKey) return;
    this.navIndentKey = key;
    this.remeasureExplorer();
  }
  /* Obsidian's own tree measures every row again and writes the indent the stylesheet gives now. Not public API: a
     build without it keeps its rows as they are. */
  remeasureExplorer() {
    try {
      const ws = this.app && this.app.workspace;
      const leaves = ws && typeof ws.getLeavesOfType === "function" ? ws.getLeavesOfType("file-explorer") : [];
      for (const leaf of leaves) {
        const scroll = leaf && leaf.view && leaf.view.tree && leaf.view.tree.infinityScroll;
        if (scroll && typeof scroll.invalidateAll === "function") scroll.invalidateAll();
      }
    } catch (e) {
    }
  }
  icon(id) {
    if (!id) return null;
    if (!this.iconCache) this.iconCache = /* @__PURE__ */ new Map();
    if (!this.iconCache.has(id)) this.iconCache.set(id, iconUrl(id));
    return this.iconCache.get(id);
  }
  claimRow(row, cfg, stage) {
    row.setAttribute(MANAGED, "1");
    row.setAttribute(KIND, cfg.kind);
    if (stage) row.setAttribute(STAGE_ATTR, stage.key);
    else row.removeAttribute(STAGE_ATTR);
    const set = (prop, value) => {
      if (value) row.style.setProperty(prop, value);
      else row.style.removeProperty(prop);
    };
    if (cfg.kind === "none") {
      for (const p of PROPS) row.style.removeProperty(p);
      this.releaseBranch(row);
      return;
    }
    set("--room-color", cfg.color);
    set("--room-color-paper", cfg.colorPaper);
    this.claimBranch(row, cfg);
    set("--room-icon", cfg.icon ? this.icon(cfg.icon) : null);
    set("--room-label", cfg.kind === "room" ? JSON.stringify(cfg.label || this.defaultLabel(cfg.path)) : null);
  }
  releaseRow(row) {
    row.removeAttribute(MANAGED);
    row.removeAttribute(KIND);
    row.removeAttribute(STAGE_ATTR);
    for (const p of PROPS) row.style.removeProperty(p);
    this.releaseBranch(row);
  }
  claimBranch(row, cfg) {
    const el = branchOf(row);
    if (!el) return;
    if (!cfg.color) {
      this.releaseBranch(row);
      return;
    }
    el.setAttribute(BRANCH, "1");
    el.style.setProperty("--room-branch", cfg.color);
    if (cfg.colorPaper) el.style.setProperty("--room-branch-paper", cfg.colorPaper);
    else el.style.removeProperty("--room-branch-paper");
  }
  releaseBranch(row) {
    const el = branchOf(row);
    if (!el || !el.hasAttribute(BRANCH)) return;
    el.removeAttribute(BRANCH);
    for (const p of BRANCH_PROPS) el.style.removeProperty(p);
  }
  /* An edit to a stage folder becomes an override: the other folders keep
     their stage colour, and this row is now the member's. Starting from the
     stage's own values, so changing one thing changes one thing. */
  async overrideFolder(defaults, patch) {
    let cfg = this.settings.folders.find((f) => f.path === defaults.path);
    if (!cfg) {
      cfg = Object.assign({}, defaults);
      this.settings.folders.push(cfg);
    }
    Object.assign(cfg, patch);
    await this.saveSettings();
    return cfg;
  }
  async resetFolder(path) {
    const i = this.settings.folders.findIndex((f) => f.path === path);
    if (i >= 0) this.settings.folders.splice(i, 1);
    await this.saveSettings();
  }
  /* ---------------------------------------- one folder, from the file tree --
     1.1.0 (the 3.0 release qualification): a member who works with the mouse
     right-clicks a folder and picks "Colour, icon and label…"; a member who
     works with the keyboard runs the command on the folder of the open note.
     Both open FolderLookModal, which writes the same `folders` setting as the
     settings tab, through the same overrideFolder / resetFolder. */
  /* What a folder looks like now: the member's own settings, else its stage's,
     else nothing (Obsidian's own look). `start` is what a first change starts
     from, so picking a colour on a plain folder changes the colour only. */
  folderLook(path) {
    const look = this.stageLook(path);
    const own = this.folderConfig(path);
    const start = look ? look.defaults : { path, kind: "family", color: SAGE.ink, colorPaper: SAGE.paper, icon: "folder", label: "" };
    return { cfg: own || (look ? look.defaults : null), start, stage: look ? look.stage : null, type: look ? look.type : null, words: lookWords(look), changed: !!own };
  }
  /* One change from the dialog. A colour or an icon on a folder set to
     Obsidian's own look brings the look back; a label turns it into a block,
     the one look that shows a label. */
  async setFolderLook(path, patch) {
    const { cfg, start, changed } = this.folderLook(path);
    if (!changed && Object.values(patch).every((v) => v === "" || v === null || v === void 0)) return cfg;
    const next = Object.assign({}, patch);
    const kind = cfg && cfg.kind || start.kind;
    if (kind === "none" && !("kind" in next) && (next.color || next.icon)) next.kind = start.kind === "none" ? "family" : start.kind;
    if (typeof next.label === "string" && next.label.trim() && (next.kind || kind) !== "room") next.kind = "room";
    return this.overrideFolder(cfg ? Object.assign({}, cfg, { path }) : start, next);
  }
  /* The folder the command acts on: the one the open note is in. None for a
     note at the top of the vault, or with no note open. */
  activeFolder() {
    const file = this.app.workspace.getActiveFile && this.app.workspace.getActiveFile();
    const folder = file && file.parent;
    if (!folder || !folder.path || folder.path === "/" || typeof folder.isRoot === "function" && folder.isRoot()) return null;
    return folder;
  }
  openFolderLook(path) {
    const modal = new FolderLookModal(this.app, this, path);
    modal.open();
    return modal;
  }
  /* The file tree's right-click menu, on a folder (not the vault itself). */
  addFolderMenuItem(menu, file) {
    if (!file || !isFolder(file) || !file.path || file.path === "/" || typeof file.isRoot === "function" && file.isRoot()) return;
    menu.addItem((item) => {
      item.setTitle(FOLDER_LOOK_TITLE).setIcon("palette").onClick(() => this.openFolderLook(file.path));
      if (typeof item.setSection === "function") item.setSection("action");
    });
  }
  /* The label a block shows when the user gave none: the folder's own name
     with a leading sort prefix ("00 ", "06 ") taken off, which is what the
     theme's defaults do for the stage folders. */
  palette() {
    const map = this.stageMap || buildStageMap(null);
    const stages = map.stages.map((st) => ({ key: `stage-${st.key}`, name: `${st.label} (ICOR stage)`, ink: st.color, paper: st.colorPaper }));
    const stageKeys = new Set(map.stages.map((st) => st.key));
    const own = [...map.palette ? map.palette.values() : []].filter((p) => !stageKeys.has(p.key));
    const seen = new Set(stages.concat(own).map((p) => p.ink));
    return stages.concat(own.map((p) => {
      const known = PALETTE.find((x) => x.ink === p.ink);
      return known ? Object.assign({}, known) : { key: `palette-${p.key}`, name: p.name, ink: p.ink, paper: p.paper };
    }), PALETTE.filter((p) => !seen.has(p.ink)));
  }
  defaultLabel(path) {
    const name = path.split("/").pop();
    return name.replace(/^\d{2}\s+/, "");
  }
};

// src/app-nav.js
var APP_NAV_VIEW = "icor-app-nav";
var NAV_EVENT = "icor:nav-changed";
var APP_NAV_RIBBON_CLASS = "icor-an-ribbon";
var APP_NAV_SEEN = "appNavSeen";
var NAV_PLACE_KEYS = { "daily-notes:Open today's daily note": "today", "switcher:Open quick switcher": "search", "icor-for-life-objects:New object": "new" };
var NAV_PLACE_PLUGINS = { "icor-for-life-focus": "home", "icor-for-life-journal": "journal", "icor-for-life-planner": "planner", "icor-for-life-connect": "myicor" };
function navPlaceOf(id) {
  if (NAV_PLACE_KEYS[id]) return NAV_PLACE_KEYS[id];
  const p = pluginOfKey(id);
  return p && NAV_PLACE_PLUGINS[p] || null;
}
function navTools(items, pinned, opts = {}) {
  const plan = ribbonPlan(items, pinned, opts);
  const hidden = Array.isArray(opts.hidden) ? opts.hidden : [];
  const pins = [], more = [];
  items.forEach((it, i) => {
    const p = plan[i];
    if (!p || p.group === "home" || navPlaceOf(it.id) || RIBBON_BOTTOM_KEYS.includes(it.id) || hidden.includes(it.id)) return;
    (p.group === "pinned" ? pins : more).push({ id: it.id, title: it.title, icon: it.icon, order: p.order, family: p.family || "icor" });
  });
  const byOrder = (a, b) => a.order - b.order;
  return { pins: pins.sort(byOrder), more: more.sort(byOrder) };
}
function navHidesRibbon(s) {
  return !!(s && s.enabled && s.ribbonInNav && s.readable && s.open && s.shown && !s.collapsed && !s.mobile);
}
function appNavFirstRun(saved, icor) {
  if (saved && saved[APP_NAV_SEEN]) return { patch: {}, open: false };
  const now = { [APP_NAV_SEEN]: "1.8.0" };
  if (!icor) return { patch: Object.assign(now, { appNav: !!(saved && saved.appNav) }), open: false };
  if (!saved) return { patch: Object.assign(now, { appNav: true, ribbonInNav: true, showRibbon: true, appNavOffer: "done" }), open: true };
  const hidden = saved.ribbonInNav === true || saved.showRibbon === false;
  return { patch: Object.assign(now, { appNav: true, ribbonInNav: hidden, showRibbon: true, appNavOffer: hidden ? "done" : "pending" }), open: true };
}
var NAV_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var navDayMeta = (d) => `${NAV_DAYS[d.getDay()]} ${d.getDate()}`;
function navToday(d) {
  const t = d && typeof d.getFullYear === "function" ? d : /* @__PURE__ */ new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
}
function navLinkTarget(v) {
  const x = Array.isArray(v) ? v[0] : v;
  if (typeof x !== "string" || !x.trim()) return null;
  const m = /^\[\[([^\]|#]+)(?:[#|][^\]]*)?\]\]$/.exec(x.trim());
  return ((m ? m[1] : x) || "").trim() || null;
}
function navMove(rows, at, key) {
  const n = rows.length;
  if (!n) return -1;
  if (key === "ArrowDown") return Math.min(n - 1, at + 1);
  if (key === "ArrowUp") return Math.max(0, at - 1);
  if (key === "Home") return 0;
  if (key === "End") return n - 1;
  return at;
}
function navLetter(rows, at, ch) {
  const c = String(ch || "").toLowerCase();
  if (!c) return -1;
  for (let k = 1; k <= rows.length; k++) {
    const i = (at + k) % rows.length;
    if (String(rows[i].label || "").toLowerCase().startsWith(c)) return i;
  }
  return -1;
}
function navMarkers(connectDot, bots) {
  if (connectDot === "marker") return { myicor: true, bot: null };
  const first = (Array.isArray(bots) ? bots : []).find((b) => b && b.state === "needs-you");
  return { myicor: false, bot: first ? first.id : null };
}
function navHasMarker(rows) {
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r) continue;
    if (r.marker) return true;
    if (r.children && r.open && navHasMarker(r.children)) return true;
  }
  return false;
}
function navSignature(m) {
  const out = [];
  const layout = [];
  const rows = [];
  const row = (r, level) => {
    if (!r) return;
    const kids = r.children && r.open ? r.children : [];
    const shape = [
      level,
      r.key,
      r.kind || "",
      r.label || "",
      r.icon || "",
      r.face || "",
      r.faceIcon || "",
      r.faceSrc || "",
      r.mark ? 1 : 0,
      r.metaFolded ? 1 : 0,
      r.state || "",
      r.slot || "",
      r.marker ? 1 : 0,
      r.dot || "",
      r.title || "",
      r.action ? r.action.label : "",
      r.children === void 0 || r.children === null ? "-" : (r.open ? "open" : "shut") + r.children.length
    ].join("");
    const meta = r.meta || "", metaLabel = r.metaLabel || "";
    out.push([shape, meta, metaLabel].join(""));
    layout.push(`${level}${r.key}`);
    rows.push({ key: r.key, shape, meta, metaLabel });
    for (const c of kids) row(c, level + 1);
  };
  let active = null;
  const find = (r) => {
    if (!r || active) return;
    if (r.active) active = r.key;
    for (const c of r.children && r.open ? r.children : []) find(c);
  };
  for (const g of m && m.groups || []) {
    if (!g.rows.length && !g.label) continue;
    out.push("group");
    layout.push("group");
    if (g.label) row(g.label, 0);
    for (const r of g.rows) {
      row(r, 0);
      find(r);
    }
  }
  if (m && m.foot) {
    out.push("foot");
    layout.push("foot");
    row(m.foot, 0);
    find(m.foot);
  }
  const tail = [`offer:${m && m.offer ? 1 : 0}`, `keys:${m && m.searchKeys ? m.searchKeys.join("") : ""}`, `new:${m && m.canNew ? 1 : 0}`];
  out.push(...tail);
  layout.push(...tail);
  return { struct: out.join(""), active, layout: layout.join(""), rows };
}
function navRowsByKey(m) {
  const map = /* @__PURE__ */ new Map();
  const add = (r) => {
    if (!r) return;
    map.set(r.key, r);
    for (const c of r.children || []) add(Object.assign({ parent: r.key }, c));
  };
  for (const g of m && m.groups || []) {
    if (g.label) add(g.label);
    for (const r of g.rows) add(r);
  }
  if (m && m.foot) add(m.foot);
  return map;
}
var NAV_FRAME_MS = 50;
function navFrames(o) {
  const late = typeof o.late === "number" ? o.late : 250;
  let frame = null, timer = null, later = null, held = false, pending = false;
  const clear = () => {
    if (frame !== null && typeof o.cancelFrame === "function") o.cancelFrame(frame);
    if (timer !== null) o.clearTimeout(timer);
    frame = null;
    timer = null;
  };
  const fire = () => {
    if (frame === null && timer === null) return;
    clear();
    if (held) {
      pending = true;
      return;
    }
    o.run();
  };
  const ask = () => {
    if (held) {
      pending = true;
      return;
    }
    if (frame !== null || timer !== null) return;
    timer = o.setTimeout(fire, late);
    frame = typeof o.frame === "function" ? o.frame(fire) : null;
  };
  const t = {
    request(ms) {
      if (typeof ms === "number" && ms > NAV_FRAME_MS) {
        if (later === null) later = o.setTimeout(() => {
          later = null;
          ask();
        }, ms);
        return;
      }
      ask();
    },
    hold() {
      held = true;
    },
    release() {
      if (!held) return;
      held = false;
      if (pending) {
        pending = false;
        ask();
      }
    },
    get held() {
      return held;
    },
    get waiting() {
      return frame !== null || timer !== null || later !== null || pending;
    },
    cancel() {
      clear();
      if (later !== null) o.clearTimeout(later);
      later = null;
      pending = false;
    }
  };
  return t;
}
function navGenerationOf(api) {
  try {
    const g = api ? api.generation : void 0;
    const v = typeof g === "function" ? g.call(api) : g;
    if (typeof v === "number") return Number.isFinite(v) ? v : null;
    return typeof v === "string" && v ? v : null;
  } catch (e) {
    return null;
  }
}
function navItemKeeper(o) {
  const kept = /* @__PURE__ */ new Map();
  const cheap = typeof o.cheap === "number" ? o.cheap : 4;
  const keyOf = (id, place) => `${id}${place === void 0 || place === null ? "" : place}`;
  const k = {
    asks: 0,
    get(id, place) {
      const api = o.api(id);
      if (!api) {
        kept.delete(keyOf(id, place));
        return null;
      }
      const gen = navGenerationOf(api);
      const day = o.day();
      const key = keyOf(id, place);
      const had = kept.get(key);
      if (had && !had.stale && had.api === api && had.gen === gen && had.day === day) return had.item;
      const t0 = o.now();
      let item = null;
      try {
        item = o.ask(id, place);
      } catch (e) {
        item = null;
      }
      k.asks += 1;
      const ms = o.now() - t0;
      kept.set(key, { id, place, api, gen: navGenerationOf(api), day, item, ms, slow: ms < cheap ? 0 : (had && had.api === api && had.slow || 0) + 1, stale: false });
      return item;
    },
    /* a plugin said navChanged: its answers are asked again at the next draw; with no id, every plugin's */
    stale(id) {
      for (const [key, e] of kept) if (typeof id !== "string" || !id || key.startsWith(`${id}`)) e.stale = true;
    },
    /* slow twice in a row before it is left alone: one slow answer (a cold start, a busy moment) is no measure */
    minute() {
      let n = 0;
      for (const e of kept.values()) if (e.gen === null && e.slow < 2 && !e.stale) {
        e.stale = true;
        n += 1;
      }
      return n;
    },
    /* the safety net (navReconcile, in idle time): every kept answer asked again and replaced; says how many said
       something else than what was kept (a plugin whose change never reached the navigation) */
    check() {
      let n = 0;
      const said = (x) => x ? [x.meta || "", x.metaLabel || "", x.state || "", x.dot || "", Array.isArray(x.children) ? x.children.map((c) => `${c.id}${c.label}${c.state || ""}`).join("") : ""].join("") : null;
      for (const [key, e] of [...kept]) {
        const api = o.api(e.id);
        if (!api) {
          kept.delete(key);
          continue;
        }
        const stale = e.stale || e.api !== api;
        const t0 = o.now();
        let item = null;
        try {
          item = o.ask(e.id, e.place);
        } catch (x) {
          item = null;
        }
        k.asks += 1;
        if (!stale && said(item) !== said(e.item)) n += 1;
        const ms = o.now() - t0;
        kept.set(key, { id: e.id, place: e.place, api, gen: navGenerationOf(api), day: o.day(), item, ms, slow: ms < cheap ? 0 : (e.slow || 0) + 1, stale: false });
      }
      return n;
    },
    clear() {
      kept.clear();
    },
    get size() {
      return kept.size;
    }
  };
  return k;
}

// src/workbench.js
function workFolderName(typed) {
  return String(typed || "").replace(/[\\/:*?"<>|#^[\]]/g, " ").replace(/\s+/g, " ").trim().replace(/^\.+/, "").trim().slice(0, 120);
}
function workBriefText(name) {
  return [`- **What**: ${name}.`, "- **For**: ", "- **Next**: ", ""].join("\n");
}
function navWorkFolders(children) {
  return (Array.isArray(children) ? children : []).filter((c) => c && Array.isArray(c.children) && c.name && !c.name.startsWith(".") && c.name !== "Done");
}
var WORKBENCH_METHODS = {
  /* 1.11.0 (the quick look, 6 Dec, point 7): a new work folder, "<Workbench>/<date> <name>/", with its brief
     "brief - <name>.md", the brief opened. { error } when the name is empty or taken. */
  async makeWorkFolder(typed, date) {
    const bench = this.navFolders().workbench;
    const name = workFolderName(typed);
    if (!bench) return { error: "There is no Workbench folder in this vault." };
    if (!name) return { error: "Give the work a name first." };
    const folder = `${bench}/${date || navToday()} ${name}`;
    if (this.app.vault.getAbstractFileByPath(folder)) return { error: "A work folder with that name is there already." };
    try {
      await this.app.vault.createFolder(folder);
      const brief = await this.app.vault.create(`${folder}/brief - ${name}.md`, workBriefText(name));
      await this.app.workspace.getLeaf(false).openFile(brief, { active: true });
      return { folder, brief: brief.path };
    } catch (e) {
      console.error("ICOR Interface: could not make the work folder", folder, e);
      return { error: "The work folder could not be made. Try another name." };
    }
  }
};

// src/counts.js
function navInboxCount(entries) {
  let n = 0;
  for (const e of Array.isArray(entries) ? entries : []) {
    const name = String(e && e.path || "").split("/").pop();
    if (!name || name.startsWith(".") || /^readme\.md$/i.test(name) || /\.base$/i.test(name)) continue;
    if (e.processed === true || e.processed === "true") continue;
    n += 1;
  }
  return n;
}
var navCount = (n) => Number.isFinite(n) && n > 0 ? String(n) : "";
var NAV_COUNT_WORDS = {
  goals: ["goal", "goals"],
  projects: ["project", "projects"],
  topics: ["topic", "topics"],
  habits: ["habit", "habits"],
  keyElements: ["Key Element", "Key Elements"],
  notes: ["note", "notes"],
  documents: ["document", "documents"],
  meetings: ["meeting", "meetings"],
  highlights: ["PDF highlight", "PDF highlights"],
  videos: ["video", "videos"],
  contacts: ["person or company", "people and companies"],
  sources: ["source", "sources"],
  journal: ["journal entry", "journal entries"],
  handwriting: ["handwritten note", "handwritten notes"],
  workbench: ["work folder", "work folders"],
  docFiles: ["kept file", "kept files"],
  scans: ["scan waiting", "scans waiting"]
};
function navHandwritingWords(c) {
  const ink = c.handwritingInk || 0;
  const notes = (c.handwriting || 0) - ink;
  const parts = [`${notes} handwritten ${notes === 1 ? "note" : "notes"}`];
  if (ink) parts.push(`${ink} ink ${ink === 1 ? "file" : "files"} with no note`);
  if (c.handwritingToProcess) parts.push(`${c.handwritingToProcess} to process`);
  return parts.join(", ");
}
function navApplyCounts(groups, counts, on) {
  const c = counts || {};
  const each = (rows) => {
    for (const r of rows || []) {
      if (!r) continue;
      if (Array.isArray(r.children)) each(r.children);
      if (!on) {
        if (r.key !== "today") {
          r.meta = "";
          r.metaLabel = "";
        }
        continue;
      }
      const w = NAV_COUNT_WORDS[r.key];
      if (!w || !Number.isFinite(c[r.key])) continue;
      const n = c[r.key];
      r.meta = navTotal(n);
      r.metaLabel = r.key === "handwriting" ? navHandwritingWords(c) : `${n} ${n === 1 ? w[0] : w[1]}`;
    }
  };
  for (const g of groups || []) each(g);
}
var navTotal = (n) => Number.isFinite(n) && n >= 0 ? String(n) : "";
function navTypeStore() {
  const byPath = /* @__PURE__ */ new Map();
  const counts = /* @__PURE__ */ new Map();
  const sets = /* @__PURE__ */ new Map();
  const revs = /* @__PURE__ */ new Map();
  let version = 0;
  const norm = (t) => typeof t === "string" && t.trim() ? t.trim().toLowerCase() : "";
  const touch = (t) => {
    revs.set(t, (revs.get(t) || 0) + 1);
    version += 1;
  };
  const add = (t, path) => {
    let s = sets.get(t);
    if (!s) sets.set(t, s = /* @__PURE__ */ new Set());
    s.add(path);
    counts.set(t, s.size);
    touch(t);
  };
  const del = (t, path) => {
    const s = sets.get(t);
    if (!s || !s.delete(path)) return;
    if (s.size) counts.set(t, s.size);
    else {
      sets.delete(t);
      counts.delete(t);
    }
    touch(t);
  };
  const repath = (from, to, h) => {
    byPath.delete(from);
    const s = sets.get(h.type);
    if (s) s.delete(from);
    const there = byPath.get(to);
    if (there) {
      byPath.delete(to);
      del(there.type, to);
    }
    byPath.set(to, h);
    add(h.type, to);
  };
  const store = {
    counts,
    get version() {
      return version;
    },
    get size() {
      return byPath.size;
    },
    rev(type) {
      return revs.get(norm(type)) || 0;
    },
    set(path, type, processed) {
      if (!path || !/\.md$/i.test(path)) return false;
      const t = norm(type);
      const done = processed === true || processed === "true";
      const had = byPath.get(path);
      if (had && had.type === t && had.done === done) return false;
      if (!had && !t) return false;
      if (had && had.type === t) {
        had.done = done;
        touch(t);
        return t === "handwriting";
      }
      if (had) {
        byPath.delete(path);
        del(had.type, path);
      }
      if (t) {
        byPath.set(path, { type: t, done });
        add(t, path);
      }
      return true;
    },
    /* a folder's path drops or moves every note under it (Obsidian may send only the folder's event) */
    drop(path, isFolder2) {
      if (!path) return false;
      const had = byPath.get(path);
      if (had) {
        byPath.delete(path);
        del(had.type, path);
        return true;
      }
      if (!isFolder2) return false;
      let n = 0;
      for (const [p, h] of [...byPath]) if (p.startsWith(`${path}/`)) {
        byPath.delete(p);
        del(h.type, p);
        n += 1;
      }
      return n > 0;
    },
    move(from, to, isFolder2) {
      if (!from) return false;
      const had = byPath.get(from);
      if (had) {
        if (to && /\.md$/i.test(to)) {
          if (to !== from) repath(from, to, had);
        } else {
          byPath.delete(from);
          del(had.type, from);
        }
        return true;
      }
      if (!isFolder2) return false;
      let n = 0;
      if (to && to !== from) {
        for (const [p, h] of [...byPath]) if (p.startsWith(`${from}/`)) {
          repath(p, `${to}${p.slice(from.length)}`, h);
          n += 1;
        }
      }
      return n > 0;
    },
    typeOf(path) {
      const h = byPath.get(path);
      return h ? h.type : "";
    },
    doneOf(path) {
      const h = byPath.get(path);
      return !!(h && h.done);
    },
    pathsOf(type) {
      const s = sets.get(norm(type));
      return s ? [...s] : [];
    },
    paths() {
      return [...byPath.keys()];
    }
  };
  return store;
}
function navTypeTotal(counts, types, schema) {
  const all = {};
  for (const [k, v] of Object.entries(schema && schema.types || {})) all[k.toLowerCase()] = v;
  const want = new Set(types.map((t) => String(t).toLowerCase()));
  const isA = (t, seen = /* @__PURE__ */ new Set()) => {
    if (want.has(t)) return true;
    const def = all[t];
    const up = def && typeof def.extends === "string" ? def.extends.toLowerCase() : "";
    if (!up || seen.has(up)) return false;
    seen.add(up);
    return isA(up, seen);
  };
  let n = 0;
  for (const [t, c] of counts || []) if (isA(t)) n += c;
  return n;
}
function navFilesIn(folder) {
  const out = [];
  const walk = (f) => {
    for (const c of f && f.children || []) {
      if (!c || !c.name || c.name.startsWith(".")) continue;
      if (Array.isArray(c.children)) walk(c);
      else out.push(c);
    }
  };
  walk(folder);
  return out;
}
function navFocusCount(ni) {
  if (!ni || typeof ni.meta !== "string") return null;
  const s = ni.meta.trim();
  if (!/^\d*$/.test(s)) return null;
  return s ? Number(s) : 0;
}
var NAV_FOLDER_COUNTS = ["inbox", "workbench", "docFiles", "scans"];
var NAV_INDEX_FIRST_MS = 4;
var NAV_INDEX_SLICE_MS = 6;
var NAV_INDEX_HIDDEN_MS = 24;
var NAV_RECONCILE_MINUTES = 5;
var NAV_PENDING_MAX = 2e3;
var navNow = () => typeof performance !== "undefined" && performance && typeof performance.now === "function" ? performance.now() : Date.now();
var COUNT_METHODS = {
  /* The counts (decision A12; 1.11.0, the quick look, 6 Dec, point 5: "show the numbers on all of them with the option
     in the settings to hide the count"). Every object row counts the notes of its type wherever they are (a type that
     extends it counts too: a restaurant is a company); Contacts counts people and companies; Workbench its work
     folders; a folder place its files; the Inbox what waits in it.
     1.14.0 (ICOR-83): put together from parts, each kept until what it counts moved: the types until the type index's
     version moves (or the schema is another), Handwriting until a handwritten note or an ink file does, a folder until
     a file comes, goes or moves in it (navPathMoved). Never a scan of the vault per draw or per event. The type rows
     say nothing until the index has read the vault once (navTypesReady). */
  navCounts(folders) {
    if (this.settings.appNavCounts === false) return {};
    const types = this.navTypeIndex();
    const parts = this.navCountParts || (this.navCountParts = {});
    this.navCountFolders = folders;
    const out = {};
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const inFolder = (key, count) => {
      const folder = folders && folders[key] || null;
      let k = parts[key];
      if (!k || k.folder !== folder) {
        const f = folder ? vault.getAbstractFileByPath(folder) : null;
        k = parts[key] = { folder, n: f ? count(f) : void 0 };
      }
      if (k.n !== void 0) out[key] = k.n;
    };
    const fm = (f) => {
      const c = idx && idx.getFileCache ? idx.getFileCache(f) : null;
      if (!c) this.navReadLater(f.path);
      return c && c.frontmatter || {};
    };
    inFolder("inbox", (f) => navInboxCount(navFilesIn(f).map((x) => ({ path: x.path, processed: x.extension === "md" ? fm(x).processed : void 0 }))));
    if (this.navTypesReady) {
      const schema = this.kit && typeof this.kit.schema === "function" ? this.kit.schema() : null;
      let k = parts.types;
      if (!k || k.store !== types || k.version !== types.version || k.schema !== schema) {
        const of = (...ts) => navTypeTotal(types.counts, ts, schema);
        k = parts.types = { store: types, version: types.version, schema, values: {
          goals: of("goal"),
          projects: of("project"),
          topics: of("topic"),
          habits: of("habit"),
          keyElements: of("key-element"),
          notes: of("note"),
          documents: of("document"),
          meetings: of("meeting"),
          highlights: of("pdf-highlight", "highlight"),
          videos: of("video"),
          contacts: of("person", "company"),
          sources: of("source"),
          journal: of("journal")
        } };
      }
      Object.assign(out, k.values);
      const hw = this.navHandwriting();
      let h = parts.hw;
      if (!h || h.of !== hw) {
        h = parts.hw = { of: hw, values: {
          handwriting: hw.items.length,
          handwritingToProcess: hw.items.filter((x) => x.toProcess).length,
          handwritingInk: hw.items.filter((x) => x.kind === "ink").length
        } };
      }
      Object.assign(out, h.values);
    }
    inFolder("workbench", (f) => navWorkFolders(f.children).length);
    inFolder("docFiles", (f) => navFilesIn(f).length);
    inFolder("scans", (f) => navFilesIn(f).length);
    return out;
  },
  /* A file or folder came, went or moved (path: where it is, or was): the folder counts it is in, or above, are counted
     again at the next draw. Says whether one was. A few string compares per event, whatever the vault's size. */
  navPathMoved(path) {
    const parts = this.navCountParts;
    const p = String(path || "");
    if (!parts || !p) return false;
    let hit = false;
    for (const key of NAV_FOLDER_COUNTS) {
      const k = parts[key];
      if (!k) continue;
      if (!k.folder) {
        delete parts[key];
        continue;
      }
      if (p === k.folder || p.startsWith(`${k.folder}/`) || k.folder.startsWith(`${p}/`)) {
        delete parts[key];
        hit = true;
      }
    }
    return hit;
  },
  /* A note in the Inbox changed (its `processed` is what the Inbox count reads). */
  navInboxChanged(path) {
    const k = this.navCountParts && this.navCountParts.inbox;
    if (!k || !k.folder || !String(path || "").startsWith(`${k.folder}/`)) return false;
    delete this.navCountParts.inbox;
    return true;
  },
  /* Every count worked out again at the next draw (the settings, the schema). */
  navCountsReset() {
    this.navCountParts = {};
    this.navHwKept = null;
  },
  /* The type index: every markdown note's `type` (and `processed`), read once from the metadata cache, then kept by
     the vault's and the cache's events one file at a time (startAppNav).
     1.14.0 (ICOR-83): read in slices (navIndexBuild). The store is there at once and the events write to it from the
     first moment, so nothing that happens while it fills is lost; navTypesReady says when every note has been read. */
  navTypeIndex() {
    if (!this.navTypes) {
      this.navTypes = navTypeStore();
      this.navIndexBuild();
    }
    return this.navTypes;
  },
  /* A note's type, also while the index still fills (then from the note's own properties). */
  navTypeOf(path) {
    const t = this.navTypeIndex();
    const got = t.typeOf(path);
    if (got || this.navTypesReady) return got;
    const f = path ? this.app.vault.getAbstractFileByPath(path) : null;
    const idx = this.app.metadataCache;
    const c = f && idx && idx.getFileCache ? idx.getFileCache(f) : null;
    const type = c && c.frontmatter ? c.frontmatter.type : "";
    return typeof type === "string" && type.trim() && !this.navIsTemplate(path) ? type.trim().toLowerCase() : "";
  },
  /* The stores an event writes to: the index, and while a check runs the one the check fills (navReconcile), so
     nothing that happens during a check is missing from what may replace the index. */
  navStores() {
    const live = this.navTypes;
    if (!live) return [];
    const job = this.navIndexJob;
    return job && job.again && job.store && job.store !== live ? [live, job.store] : [live];
  },
  /* Read every note into a store, a slice at a time. The first time into the index itself: each note is read at the
     path it has when its turn comes (Obsidian moves a file's path in place), and one that is gone by then is left out,
     so a rename or a delete in the middle of a pass is never undone by it.
     `again` (the safety net, navReconcile): an index in use is not touched. A second store is filled from the metadata
     cache the same way (the events write to both meanwhile), then compared with the index note by note; only when they
     differ does it take the index's place, all at once, so a row never shows a number between the old and the right one. */
  navIndexBuild(again) {
    if (!this.navTypes) this.navTypes = navTypeStore();
    const check = !!again && !!this.navTypesReady;
    const job = this.navIndexJob = { files: null, at: 0, again: check, store: check ? navTypeStore() : this.navTypes, held: null, hat: 0, off: 0, slices: 0, ms: 0, max: 0, started: navNow() };
    if (!check) this.navTypesReady = false;
    this.navTemplateWas = void 0;
    this.navTemplateWas = this.navTemplateFolder();
    this.navTemplateMoved = false;
    this.navIndexStats = { done: false, files: 0, slices: 0, ms: 0, maxSlice: 0, pass: (this.navIndexStats && this.navIndexStats.pass || 0) + 1 };
    if (!check) this.navIndexStep(job, NAV_INDEX_FIRST_MS);
    if (this.navIndexJob === job) this.navIndexLater(job);
  },
  /* One slice, and whatever it throws caught (a note Obsidian cannot answer for, another plugin's patched cache): a
     check is let go (the next one starts fresh), a first pass leaves that one note out and goes on, so the index is
     never left half read with a pass that looks under way for the rest of the session. */
  navIndexStep(job, budget) {
    try {
      return this.navIndexSlice(job, budget);
    } catch (e) {
      console.error("ICOR Interface: the App navigation could not read a note for its counts", e);
      job.errors = (job.errors || 0) + 1;
      if (job.again || job.errors > 20) {
        if (this.navIndexJob === job) this.navIndexJob = null;
        if (!job.again) {
          this.navTypesReady = true;
          if (this.navSoon && this.navViews && this.navViews.size) this.navSoon();
        }
        return true;
      }
      job.at = (typeof job.cur === "number" ? job.cur : job.at) + 1;
      return false;
    }
  },
  navIndexLater(job) {
    const w = typeof window !== "undefined" ? window : null;
    const run = (deadline) => {
      if (this.navIndexJob !== job || this.navUnloading) return;
      const waited = !deadline || deadline.didTimeout === true || typeof deadline.timeRemaining !== "function";
      this.navIndexStep(job, waited ? NAV_INDEX_SLICE_MS : Math.max(2, Math.min(NAV_INDEX_SLICE_MS, deadline.timeRemaining())));
      if (this.navIndexJob === job) this.navIndexLater(job);
    };
    const hidden = typeof document !== "undefined" && document && document.hidden === true;
    if (hidden && w && typeof w.setTimeout === "function") {
      w.setTimeout(() => {
        if (this.navIndexJob !== job || this.navUnloading) return;
        this.navIndexStep(job, document.hidden === true ? NAV_INDEX_HIDDEN_MS : NAV_INDEX_SLICE_MS);
        if (this.navIndexJob === job) this.navIndexLater(job);
      }, 0);
      return;
    }
    if (w && typeof w.requestIdleCallback === "function") w.requestIdleCallback(run, { timeout: 250 });
    else if (w && typeof w.setTimeout === "function") w.setTimeout(run, 1);
    else if (typeof setTimeout === "function") setTimeout(run, 1);
    else this.navIndexStep(job, 0);
  },
  /* One slice: notes until `budget` ms are used (all that are left with no budget). A check has a second part after
     the notes: its store against the index, note by note. */
  navIndexSlice(job, budget) {
    const t0 = navNow();
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const live = this.navTypes;
    const t = job.store;
    if (!job.files) {
      job.files = typeof vault.getMarkdownFiles === "function" ? vault.getMarkdownFiles() : typeof vault.getFiles === "function" ? vault.getFiles().filter((f) => f.extension === "md") : [];
    }
    const files = job.files;
    const folder = this.navTemplateFolder();
    const isTemplate = (path) => {
      try {
        return IcorKit.isTemplatePath(path, folder);
      } catch (e) {
        return path.startsWith("_System/");
      }
    };
    const there = typeof vault.getAbstractFileByPath === "function";
    let i = job.at;
    for (; i < files.length; i++) {
      if (budget && (i & 63) === 0 && i > job.at && navNow() - t0 >= budget) break;
      job.cur = i;
      const path = files[i] && files[i].path;
      if (!path) continue;
      const f = there ? vault.getAbstractFileByPath(path) : files[i];
      if (!f || f.children) continue;
      const c = idx && idx.getFileCache ? idx.getFileCache(f) : null;
      if (!c) {
        if (t !== live) {
          const had = isTemplate(path) ? "" : live.typeOf(path);
          if (had) t.set(path, had, live.doneOf(path));
        }
        this.navReadLater(path, t !== live);
        continue;
      }
      const fm = c.frontmatter || {};
      t.set(path, isTemplate(path) ? "" : fm.type, fm.processed);
    }
    job.at = i;
    let done = i >= files.length;
    if (done && job.again) {
      if (!job.held) {
        job.held = t.paths();
        job.hat = 0;
      }
      const held = job.held;
      let k = job.hat;
      for (; k < held.length; k++) {
        if (budget && (k & 63) === 0 && navNow() - t0 >= budget) break;
        if (live.typeOf(held[k]) !== t.typeOf(held[k]) || live.doneOf(held[k]) !== t.doneOf(held[k])) job.off += 1;
      }
      job.hat = k;
      done = k >= held.length;
    }
    const ms = navNow() - t0;
    job.slices += 1;
    job.ms += ms;
    job.max = Math.max(job.max, ms);
    if (!done) return false;
    this.navIndexJob = null;
    this.navIndexStats = {
      done: true,
      files: files.length,
      slices: job.slices,
      ms: Math.round(job.ms * 100) / 100,
      maxSlice: Math.round(job.max * 100) / 100,
      wall: Math.round(navNow() - job.started),
      pass: this.navIndexStats ? this.navIndexStats.pass : 1
    };
    job.files = null;
    job.held = null;
    const first = !this.navTypesReady;
    this.navTypesReady = true;
    let drift = 0;
    if (job.again) {
      const off = job.off + Math.abs(live.size - t.size);
      if (off) this.navTypes = t;
      drift = this.navReconciled(off);
    } else this.navCountsReset();
    if ((first || drift) && this.navSoon && this.navViews && this.navViews.size) this.navSoon();
    return true;
  },
  /* The safety net (1.14.0, ICOR-83): the index and the kept counts are held right by Obsidian's events, and an event
     that never came, or came in an order nobody thought of, would leave a number wrong until the next start. So every
     few minutes, and once when the metadata cache has read the whole vault, in idle time and in slices: the index is
     built again from the metadata cache beside the one in use and the two compared (navIndexBuild with `again`), then
     every kept count (the folders, Handwriting's list) is counted from nothing and each plugin's nav item asked again;
     what differs replaces what was kept, silently. `navDrift` counts what was put right (for debugging: zero means
     the events told everything). false when a pass is under way or the index is not there yet. */
  navReconcile() {
    if (!this.navTypes || !this.navTypesReady || this.navIndexJob || this.navUnloading) return false;
    this.navIndexBuild(true);
    return true;
  },
  /* A check's end: the kept counts against a count from nothing, the plugins' answers against fresh ones. Returns how
     many things were put right in all (`off`: the notes the index had wrong). */
  navReconciled(off) {
    let drift = off || 0;
    const folders = this.navCountFolders;
    if (folders && this.settings.appNavCounts !== false) {
      const said = (c) => JSON.stringify([c, this.navHwKept && this.navHwKept.value ? this.navHwKept.value.items.map((x) => [x.path, x.kind, x.toProcess, x.name]) : null]);
      let before = "", after = "";
      try {
        before = said(this.navCounts(folders));
        this.navCountsReset();
        after = said(this.navCounts(folders));
      } catch (e) {
        this.navCountsReset();
      }
      if (before !== after && !off) drift += 1;
    }
    if (this.navItems && typeof this.navItems.check === "function") drift += this.navItems.check();
    this.navReconciles = (this.navReconciles || 0) + 1;
    this.navCheckedAt = Date.now();
    this.navDrift = (this.navDrift || 0) + drift;
    this.navDriftLast = drift;
    return drift;
  },
  /* A note whose properties could not be read when its event came (made a moment ago, or moved before the metadata
     cache followed): read once the cache says it is done (`resolved`), or a moment later. Most of the time its own
     `changed` has told by then and this finds nothing to do. */
  navReadLater(path, fromCheck) {
    if (!path || !/\.md$/i.test(path) || this.navReadAll) return;
    const list = this.navPending || (this.navPending = /* @__PURE__ */ new Set());
    if (fromCheck && list.size >= NAV_PENDING_MAX) return;
    list.add(path);
    if (list.size > NAV_PENDING_MAX) {
      this.navPending = null;
      this.navReadAll = true;
      if (this.navPendingTimer) {
        window.clearTimeout(this.navPendingTimer);
        this.navPendingTimer = null;
      }
      return;
    }
    if (!this.navPendingTimer && typeof window !== "undefined" && typeof window.setTimeout === "function") {
      this.navPendingTimer = window.setTimeout(() => {
        this.navPendingTimer = null;
        this.navReadPending();
      }, 1500);
    }
  },
  /* Too many notes waited to be read one by one: one check of the whole index instead, when it can start. */
  navReadAllNow(fromTick) {
    if (!this.navReadAll) return false;
    if (!fromTick && this.navCheckedAt && Date.now() - this.navCheckedAt < 1e4) return false;
    if (!this.navReconcile()) return false;
    this.navReadAll = false;
    return true;
  },
  /* During a check's compare, an event that the index and the check's store answer differently (one knew the note,
     the other did not) is a difference the compare may already have passed: counted, so the check's store takes over. */
  navBoth(fn) {
    const stores = this.navStores();
    let first;
    stores.forEach((t, i) => {
      const r = fn(t, i);
      if (i === 0) first = r;
      else if (r !== first && this.navIndexJob && this.navIndexJob.held) this.navIndexJob.off += 1;
    });
    return first;
  },
  /* A note waiting to be read was renamed (or its folder was): it waits at its new path. */
  navPendingMoved(old, to, isFolder2) {
    const list = this.navPending;
    if (!list || !list.size || !old || !to) return;
    if (list.delete(old)) {
      list.add(to);
      return;
    }
    if (!isFolder2) return;
    for (const p of [...list]) if (p.startsWith(`${old}/`)) {
      list.delete(p);
      list.add(`${to}${p.slice(old.length)}`);
    }
  },
  navReadPending() {
    const list = this.navPending;
    if (!list || !list.size || this.navUnloading) return 0;
    this.navPending = null;
    if (this.navPendingTimer) {
      window.clearTimeout(this.navPendingTimer);
      this.navPendingTimer = null;
    }
    const t = this.navTypes;
    if (!t) return 0;
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const stores = this.navStores();
    let moved = 0;
    for (const path of list) {
      const f = vault.getAbstractFileByPath(path);
      if (!f || f.children) continue;
      const c = idx && idx.getFileCache ? idx.getFileCache(f) : null;
      if (!c) {
        (this.navPending || (this.navPending = /* @__PURE__ */ new Set())).add(path);
        continue;
      }
      const fm = c.frontmatter || {};
      const type = this.navIsTemplate(path) ? "" : fm.type;
      stores.forEach((st, i) => {
        if (st.set(path, type, fm.processed) && i === 0) moved += 1;
      });
      if (typeof fm.type === "string" && fm.type.trim().toLowerCase() === "handwriting") {
        this.navHwStamp = (this.navHwStamp || 0) + 1;
        moved += 1;
      }
      if (this.navInboxChanged(path)) moved += 1;
    }
    if (moved && this.navSoon && this.navViews && this.navViews.size) this.navSoon();
    return moved;
  },
  /* The rest of the index now, in one go: asked for by what cannot do with a part of it (Handwriting's list). */
  navIndexFinish() {
    this.navTypeIndex();
    const job = this.navIndexJob;
    for (let n = 0; job && !job.again && this.navIndexJob === job && n < 64; n++) if (this.navIndexStep(job, 0)) break;
    return this.navTypes;
  },
  /* The core Templates plugin's folder ('' when it has none). It is a setting with no event: whoever reads it and
     finds another folder than the index was read with leaves word (navTemplateMoved), and the minute's tick reads the
     index again, so nothing decided by the one folder stays beside what was decided by the other. */
  navTemplateFolder() {
    const ip = this.app.internalPlugins;
    const tp = ip && typeof ip.getPluginById === "function" ? ip.getPluginById("templates") : null;
    const folder = (tp && tp.instance && tp.instance.options ? tp.instance.options.folder : "") || "";
    if (this.navTemplateWas !== void 0 && folder !== this.navTemplateWas) this.navTemplateMoved = true;
    return folder;
  },
  /* A template (the core Templates folder, _System) is no object: it is never counted nor listed. */
  navIsTemplate(path) {
    try {
      return IcorKit.isTemplatePath(String(path || ""), this.navTemplateFolder());
    } catch (e) {
      return String(path || "").startsWith("_System/");
    }
  },
  /* 1.11.0 (the quick look, 6 Dec, point 8: "it shows 0 items in Handwriting no matter if I create new handwritings"):
     every handwritten note by its type, wherever it waits (the Inbox too), newest first, each with whether it is still
     to process; then the ink files ICOR Handwriting made that no note points at yet (an SVG in its ink folder).
     1.14.0 (ICOR-83): from the type's own set of paths (never every note), and kept: the same list is given back until
     a handwritten note came, went, moved or was processed (the store's rev), an ink file or a folder did, or a
     handwritten note's properties changed (navHwStamp), or the ink folder is another. */
  navHandwriting() {
    const t = this.navTypesReady && this.navTypes ? this.navTypes : this.navIndexFinish();
    const inkDir = this.navInkFolder();
    const rev = t.rev("handwriting");
    const stamp = this.navHwStamp || 0;
    const kept = this.navHwKept;
    if (kept && kept.store === t && kept.rev === rev && kept.stamp === stamp && kept.inkDir === inkDir) return kept.value;
    const vault = this.app.vault;
    const idx = this.app.metadataCache;
    const notes = [];
    const inked = /* @__PURE__ */ new Set();
    let whole = true;
    for (const path of t.pathsOf("handwriting")) {
      const f = vault.getAbstractFileByPath(path);
      if (!f || f.children) {
        whole = false;
        continue;
      }
      const c = idx && idx.getFileCache ? idx.getFileCache(f) : null;
      if (!c) this.navReadLater(f.path);
      const fm = c && c.frontmatter || {};
      const target = navLinkTarget(fm.ink_file);
      if (target) {
        const dest = idx && typeof idx.getFirstLinkpathDest === "function" ? idx.getFirstLinkpathDest(target, f.path) : null;
        inked.add(dest ? dest.path : target);
        inked.add(target.split("/").pop());
      }
      notes.push({ kind: "note", path: f.path, name: f.basename || f.name, folder: f.parent ? f.parent.path : "", time: f.stat && (f.stat.ctime || f.stat.mtime) || 0, toProcess: !(fm.processed === true || fm.processed === "true") });
    }
    const raw = [];
    const dir = inkDir ? vault.getAbstractFileByPath(inkDir) : null;
    if (dir && dir.children) for (const f of navFilesIn(dir)) {
      if (String(f.extension || "").toLowerCase() !== "svg" || inked.has(f.path) || inked.has(f.name)) continue;
      raw.push({ kind: "ink", path: f.path, name: f.basename || f.name, folder: f.parent ? f.parent.path : "", time: f.stat && (f.stat.ctime || f.stat.mtime) || 0, toProcess: true });
    }
    const items = notes.concat(raw).sort((a, b) => b.time - a.time || a.name.localeCompare(b.name));
    const value = { items, inkFolder: inkDir };
    this.navHwKept = whole ? { store: t, rev, stamp, inkDir, value } : null;
    return value;
  },
  /* Where ICOR Handwriting keeps its ink: its own folders() when it is on, else <Files>/Images/Handwriting. */
  navInkFolder() {
    const ink = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins["icor-for-life-ink"];
    try {
      const f = ink && typeof ink.folders === "function" ? ink.folders() : null;
      if (f && typeof f.ink === "string" && f.ink) return f.ink;
    } catch (e) {
    }
    const tops = (this.app.vault.getRoot().children || []).filter((c) => c.children).map((c) => c.name);
    const files = tops.find((n) => /(^|\s)Files$/.test(n));
    return files ? `${files}/Images/Handwriting` : null;
  },
  /* Today's open tasks, from a Planner that has no nav item of its own (before its 1.16.0; api.today() is a promise:
     the number shows on the next draw). 1.14.0 (ICOR-83): a Planner with a nav item is never asked this; its own
     number is the row's. */
  plannerTodayCount() {
    if (typeof this.navPlannerToday === "number") return this.navPlannerToday;
    const last = typeof this.navPlannerLast === "number" ? this.navPlannerLast : null;
    const api = this.pluginApi("icor-for-life-planner");
    if (!api || typeof api.today !== "function") return null;
    if (this.navPlannerAsking) return last;
    this.navPlannerAsking = true;
    Promise.resolve().then(() => api.today()).then((t) => {
      const tasks = t && Array.isArray(t.tasks) ? t.tasks : null;
      this.navPlannerToday = tasks ? tasks.filter((x) => x && !x.done).length : 0;
    }).catch(() => {
      this.navPlannerToday = 0;
    }).finally(() => {
      this.navPlannerAsking = false;
      this.navPlannerLast = this.navPlannerToday;
      if (this.navSoon) this.navSoon(0);
      else for (const v of this.navViews || []) v.render();
    });
    return last;
  }
};

// src/places.js
var NAV_PLACE_VIEWS = {
  /* 1.10.0: an open Focus tab on Today is Home: made active at once, without asking Focus to open again (F05-Home) */
  home: { type: "icor-focus-view", reuse: (leaf) => !!(leaf && leaf.view && leaf.view.tab === "today") },
  journal: { type: "icor-for-life-journal", reuse: true },
  planner: { type: /^icor-for-life-planner-(board|week|projects)$/ },
  projects: { type: "icor-for-life-planner-projects" },
  myicor: { type: "myicor-dashboard" },
  /* 1.11.0 (the quick look, 6 Dec, point 4): every place a view shows, so a click shows it in the main area even when
     a tab of the same view sits in a sidebar; `state` is what the main-area tab is made with when only a sidebar has one */
  inbox: { type: "icor-focus-inbox" },
  map: { type: "icor-focus-view", state: { tab: "map" } }
};
NAV_PLACE_VIEWS.home.state = { tab: "today" };
var navTypeIs = (want, type) => want instanceof RegExp ? want.test(String(type || "")) : want === type;
function navViewTypes(ni) {
  const v = ni && typeof ni === "object" ? ni.viewType : null;
  if (typeof v === "string") return v ? [v] : [];
  if (Array.isArray(v)) return v.filter((x) => typeof x === "string" && !!x);
  return [];
}
var NAV_TYPE_PLACES = [
  ["icor-focus-inbox", "inbox"],
  ["icor-focus-view", "home"],
  ["icor-for-life-planner-projects", "projects"],
  [/^icor-for-life-planner/, "planner"],
  [/^icor-for-life-journal/, "journal"],
  [/^icor-chat/, "holista"],
  ["myicor-dashboard", "myicor"]
];
function navPlaceOfType(type, viewTypes) {
  if (!type) return null;
  for (const [place, types] of Object.entries(viewTypes || {})) if (Array.isArray(types) && types.includes(type)) return place;
  for (const [want, place] of NAV_TYPE_PLACES) if (navTypeIs(want, type)) return place;
  return null;
}
function navBotKey(bot, bots, lead) {
  const ids = Array.isArray(bots) ? bots : [];
  if (typeof bot === "string" && bot) return ids.includes(bot) ? `bot:${bot}` : "holista";
  return lead && ids.includes(lead) ? `bot:${lead}` : "holista";
}
function navPlaceOfPath(path, places) {
  const p = String(path || "");
  if (!p) return null;
  let best = null, len = -1;
  for (const [key, folder] of Array.isArray(places) ? places : []) {
    if (!folder) continue;
    if ((p === folder || p.startsWith(`${folder}/`)) && folder.length > len) {
      best = key;
      len = folder.length;
    }
  }
  return best;
}
var FOLDER_PLACE_VIEW = "icor-folder-place";
var DATED_NAME = /^(\d{4}-\d{2}-\d{2})\b/;
function placeName(name) {
  const n = String(name || "");
  return DATED_NAME.test(n) ? n : n.replace(/^\d{1,3}[\s._-]+(?=\D)/, "");
}
function folderPlaceItems(children) {
  const list = (Array.isArray(children) ? children : []).filter((c) => c && c.name && !c.name.startsWith("."));
  const cmp = (a, b) => {
    const da = DATED_NAME.exec(a.name), db = DATED_NAME.exec(b.name);
    if (da && db) return da[1] === db[1] ? a.name.localeCompare(b.name) : da[1] < db[1] ? 1 : -1;
    if (da) return -1;
    if (db) return 1;
    return a.name.localeCompare(b.name, void 0, { numeric: true, sensitivity: "base" });
  };
  const folders = list.filter((c) => Array.isArray(c.children)).sort((a, b) => (a.name === "Done") - (b.name === "Done") || cmp(a, b));
  const files = list.filter((c) => !Array.isArray(c.children)).sort(cmp);
  return folders.map((c) => {
    const kids = c.children.filter((k) => k && k.name && !k.name.startsWith("."));
    const brief = kids.find((k) => !Array.isArray(k.children) && /^brief\b/i.test(k.name));
    const n = kids.length;
    return { kind: "folder", name: c.name, path: c.path, sub: `${n === 1 ? "1 item" : `${n} items`}${brief ? " · brief" : ""}`, brief: brief ? brief.path : null };
  }).concat(files.map((c) => ({ kind: "file", name: c.extension === "md" ? c.name.replace(/\.md$/, "") : c.name, path: c.path, ext: c.extension || "", sub: folderPlaceFileSub(c) })));
}
function folderPlaceFileSub(f) {
  const ext = String(f.extension || "");
  const kind = ext === "md" ? "Note" : ext === "base" ? "Base" : ext === "canvas" ? "Canvas" : ext.toUpperCase();
  const t = f.stat && f.stat.mtime ? new Date(f.stat.mtime) : null;
  return t && !isNaN(t) ? `${kind} · ${navDayMeta(t)}` : kind;
}
var FOLDER_PLACE_ICONS = { md: "file-text", pdf: "file-badge", base: "table", canvas: "layout-dashboard", png: "image", jpg: "image", jpeg: "image", svg: "image", webp: "image", mp4: "film", mov: "film", m4a: "audio-lines", mp3: "audio-lines", html: "app-window" };
function folderPlaceViewClass(ItemViewBase) {
  return class IcorFolderPlaceView extends ItemViewBase {
    constructor(leaf, plugin) {
      super(leaf);
      this.plugin = plugin;
      this.path = "";
      this.root = "";
      this.focusPath = null;
      this.navigation = true;
    }
    getViewType() {
      return FOLDER_PLACE_VIEW;
    }
    getDisplayText() {
      return this.mode === "handwriting" ? "Handwriting" : this.path ? placeName(this.path.split("/").pop()) : "Folder";
    }
    getIcon() {
      return this.mode === "handwriting" ? "pen-line" : this.plugin.folderPlaceIcon(this.root || this.path);
    }
    getState() {
      return Object.assign({}, super.getState ? super.getState() : {}, { path: this.path, root: this.root }, this.mode ? { mode: this.mode } : {});
    }
    async setState(state, result) {
      this.mode = state && state.mode === "handwriting" ? "handwriting" : "";
      if (this.mode) {
        this.path = "";
        this.root = "";
      } else if (state && typeof state.path === "string") {
        this.path = state.path;
        this.root = typeof state.root === "string" && state.root && (state.path === state.root || state.path.startsWith(`${state.root}/`)) ? state.root : state.path;
      }
      if (super.setState) await super.setState(state, result);
      this.render();
      if (this.titleEl && typeof this.titleEl.setText === "function") this.titleEl.setText(this.getDisplayText());
      if (this.leaf && typeof this.leaf.updateHeader === "function") this.leaf.updateHeader();
      if (typeof this.plugin.navFollow === "function") this.plugin.navFollow();
      if (this.app && this.app.workspace && this.app.workspace.activeLeaf === this.leaf && this.rows && this.rows.length) this.mark(0, true);
    }
    async onOpen() {
      const el = this.contentEl;
      el.addClass("icor-fp");
      el.setAttribute("data-ink-plugin", "icor-for-life-interface");
      this.registerDomEvent(el, "keydown", (e) => this.onKey(e));
      const again = (f) => {
        const p = f && f.path;
        if (this.mode === "handwriting" ? /\.(md|svg)$/i.test(String(p || "")) : p && this.path && (p.startsWith(`${this.path}/`) || p === this.path)) this.soon();
      };
      this.registerEvent(this.app.metadataCache.on("changed", (f, d, cache) => {
        if (this.mode !== "handwriting" || !f || f.extension !== "md") return;
        const t = cache && cache.frontmatter ? String(cache.frontmatter.type || "").toLowerCase() : "";
        if (t === "handwriting" || (this.rows || []).some((r) => r.it.path === f.path)) this.soon();
      }));
      this.registerEvent(this.app.vault.on("create", again));
      this.registerEvent(this.app.vault.on("delete", again));
      this.registerEvent(this.app.vault.on("rename", (f, old) => {
        if (old === this.path) {
          this.path = f.path;
          if (this.root === old) this.root = f.path;
        }
        again(f);
        if (old && this.path && old.startsWith(`${this.path}/`)) this.soon();
      }));
      this.render();
    }
    async onClose() {
      window.clearTimeout(this.timer);
      this.contentEl.empty();
    }
    /* 1.14.0 (ICOR-83): Handwriting hears of every note and ink file that comes or goes anywhere; it draws again only
       when its list is another one (navHandwriting gives the same list back until a handwritten note or ink file moved) */
    soon() {
      window.clearTimeout(this.timer);
      this.timer = window.setTimeout(() => {
        if (this.mode === "handwriting" && this.hwDrawn && this.plugin.navHandwriting() === this.hwDrawn) return;
        this.render();
      }, 120);
    }
    go(path) {
      this.asking = false;
      this.askValue = "";
      void this.leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path, root: this.root } });
    }
    render() {
      const el = this.contentEl;
      if (!el) return;
      const had = el.contains(document.activeElement);
      el.empty();
      this.hwDrawn = null;
      if (this.mode === "handwriting") {
        this.renderHandwriting(el, had);
        return;
      }
      const folder = this.path ? this.app.vault.getAbstractFileByPath(this.path) : null;
      const page = el.createDiv({ cls: "icor-fp__page" });
      const head = page.createDiv({ cls: "icor-fp__head" });
      if (this.root && this.path !== this.root && this.path.startsWith(`${this.root}/`)) {
        const crumbs = head.createDiv({ cls: "icor-fp__crumbs", attr: { role: "navigation", "aria-label": "Folders above" } });
        const parts = this.path.slice(this.root.length + 1).split("/");
        const steps = [this.root].concat(parts.slice(0, -1).map((_, i) => `${this.root}/${parts.slice(0, i + 1).join("/")}`));
        for (const at2 of steps) {
          const b = crumbs.createEl("button", { cls: "icor-fp__crumb", text: placeName(at2.split("/").pop()), attr: { type: "button" } });
          b.addEventListener("click", () => this.go(at2));
          crumbs.createSpan({ cls: "icor-fp__sep", text: "/", attr: { "aria-hidden": "true" } });
        }
      }
      const line = head.createDiv({ cls: "icor-fp__line" });
      const title = line.createDiv({ cls: "icor-fp__title", text: this.getDisplayText(), attr: { role: "heading", "aria-level": "1" } });
      void title;
      const acts = line.createDiv({ cls: "icor-fp__acts" });
      if (folder && this.plugin.canRevealInFiles()) {
        const b = acts.createEl("button", { cls: "ik-btn ik-btn--sm ik-btn--ghost", text: "Show in Files", attr: { type: "button" } });
        b.addEventListener("click", () => this.plugin.revealInFiles(this.path));
      }
      if (!folder || !Array.isArray(folder.children)) {
        IcorKit.empty(page, { title: "This folder is not here any more", text: "It was moved or deleted. Pick a place in the navigation." });
        return;
      }
      const items = folderPlaceItems(folder.children);
      const bench = this.plugin.navFolders().workbench;
      const isBench = !!bench && this.path === bench;
      const work = isBench ? navWorkFolders(folder.children).length : 0;
      head.createDiv({ cls: "icor-fp__meta", text: isBench ? work === 1 ? "1 work folder" : `${work} work folders` : items.length === 1 ? "1 item" : `${items.length} items` });
      if (isBench && work) {
        const b = acts.createEl("button", { cls: "ik-btn ik-btn--sm", text: "New work folder", attr: { type: "button" } });
        b.addEventListener("click", () => this.askWorkName(page, listAnchor));
      }
      const listAnchor = page.createDiv({ cls: "icor-fp__ask-slot" });
      if (isBench && !work) {
        const inv = IcorKit.empty(page, { title: "No work in progress", text: "One dated folder per piece of work, its brief first: drafts, research and files your AI makes live here until they are done.", action: { label: "New work folder", run: () => this.askWorkName(page, listAnchor) } });
        inv.addClass("icor-fp__invite");
        page.insertBefore(inv, listAnchor);
      }
      if (this.asking && isBench) this.askWorkName(page, listAnchor, true);
      if (!items.length) {
        if (!isBench) IcorKit.empty(page, { title: "Nothing here yet", text: "Files you put in this folder show here." });
        return;
      }
      const listEl = page.createDiv({ cls: "icor-fp__list", attr: { role: "listbox", "aria-label": this.getDisplayText() } });
      this.rows = [];
      for (const it of items) {
        const row = listEl.createDiv({ cls: `icor-fp__row is-${it.kind}`, attr: { role: "option", tabindex: "-1", "aria-selected": "false", "data-path": it.path } });
        setIcon(row.createSpan({ cls: "icor-fp__icon", attr: { "aria-hidden": "true" } }), it.kind === "folder" ? "folder" : FOLDER_PLACE_ICONS[String(it.ext).toLowerCase()] || "file");
        const main = row.createSpan({ cls: "icor-fp__main" });
        main.createSpan({ cls: "icor-fp__name", text: it.name });
        row.createSpan({ cls: "icor-fp__sub", text: it.sub });
        if (it.kind === "folder") main.createSpan({ cls: "sr-only icor-fp__sr", text: ", folder" });
        row.addEventListener("click", (e) => {
          this.focusPath = it.path;
          this.openItem(it, !!(e.metaKey || e.ctrlKey));
        });
        row.addEventListener("auxclick", (e) => {
          if (e.button === 1) {
            e.preventDefault();
            this.openItem(it, true);
          }
        });
        this.rows.push({ it, el: row });
      }
      const keys = page.createDiv({ cls: "icor-fp__keys", attr: { "aria-hidden": "true" } });
      const up = this.path !== this.root;
      for (const [caps, word] of [[["↑", "↓"], "move"], [["↵"], "open"], [[this.plugin.isMac() ? "⌘↵" : "Ctrl ↵"], "new tab"]].concat(up ? [[["⌫"], "up"]] : [])) {
        const sp = keys.createSpan();
        for (const c of caps) sp.createSpan({ cls: "ik-key", text: c });
        sp.appendText(word);
      }
      const at = this.rows.findIndex((r) => r.it.path === this.focusPath);
      this.mark(at < 0 ? 0 : at, had);
    }
    /* 1.11.0: the name of a new work folder, asked for in place: ↵ makes "<Workbench>/<YYYY-MM-DD> <name>/" with
       "brief - <name>.md" and opens the brief; esc or an empty name leaves it. */
    askWorkName(page, slot, again) {
      const old = page.querySelector(".icor-fp__ask");
      if (old && !again) {
        const i = old.querySelector("input");
        if (i) i.focus();
        return;
      }
      if (old) old.remove();
      this.asking = true;
      const form = slot.createDiv({ cls: "icor-fp__ask", attr: { role: "group", "aria-label": "New work folder" } });
      const date = navToday();
      form.createSpan({ cls: "icor-fp__ask-date", text: date });
      const input = form.createEl("input", { cls: "icor-fp__ask-input", attr: { type: "text", placeholder: "What are you working on?", "aria-label": "Name of the work folder", spellcheck: "false" } });
      if (this.askValue) input.value = this.askValue;
      IcorKit.keyHints(form, { hints: [["↵", "create"], ["esc", "cancel"]], cls: "icor-fp__ask-keys" }).setAttribute("aria-hidden", "true");
      const err = form.createDiv({ cls: "icor-fp__ask-error", attr: { role: "alert" } });
      const close = () => {
        this.asking = false;
        this.askValue = "";
        form.remove();
      };
      input.addEventListener("input", () => {
        this.askValue = input.value;
        err.setText("");
      });
      input.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.key === "Escape") {
          e.preventDefault();
          close();
          const r = this.rows && this.rows[0];
          if (r) r.el.focus();
        } else if (e.key === "Enter" && !e.isComposing) {
          e.preventDefault();
          void this.plugin.makeWorkFolder(input.value, navToday()).then((res) => {
            if (res && res.error) {
              err.setText(res.error);
              return;
            }
            if (res) close();
          });
        }
      });
      input.focus();
    }
    /* 1.11.0 (the quick look, 6 Dec, point 8): every handwritten note by its type, wherever it waits (the Inbox too),
       newest first, the ones still to process saying so; then the ink files with no note yet. Live: a new one shows
       without a reload. */
    renderHandwriting(el, had) {
      const page = el.createDiv({ cls: "icor-fp__page" });
      const head = page.createDiv({ cls: "icor-fp__head" });
      const line = head.createDiv({ cls: "icor-fp__line" });
      line.createDiv({ cls: "icor-fp__title", text: "Handwriting", attr: { role: "heading", "aria-level": "1" } });
      const acts = line.createDiv({ cls: "icor-fp__acts" });
      const canNew = this.plugin.canNewHandwriting();
      const hw = this.hwDrawn = this.plugin.navHandwriting();
      const items = hw.items;
      const todo = items.filter((x) => x.toProcess).length;
      if (canNew && items.length) {
        const b = acts.createEl("button", { cls: "ik-btn ik-btn--sm", text: "New handwritten note", attr: { type: "button" } });
        b.addEventListener("click", () => this.plugin.newHandwriting());
      }
      const n = items.length;
      head.createDiv({ cls: "icor-fp__meta", text: `${n === 1 ? "1 handwritten note" : `${n} handwritten notes`}${todo ? ` · ${todo} to process` : ""}` });
      this.rows = [];
      if (!n) {
        IcorKit.empty(page, { title: "No handwritten notes yet", text: "Write by hand with ICOR Handwriting. Every handwritten note shows here, wherever it waits, the Inbox too.", action: canNew ? { label: "New handwritten note", run: () => this.plugin.newHandwriting() } : void 0 });
        return;
      }
      const listEl = page.createDiv({ cls: "icor-fp__list", attr: { role: "listbox", "aria-label": "Handwriting" } });
      for (const it of items) {
        const row = listEl.createDiv({ cls: `icor-fp__row is-file${it.toProcess ? " is-to-process" : ""}`, attr: { role: "option", tabindex: "-1", "aria-selected": "false", "data-path": it.path } });
        setIcon(row.createSpan({ cls: "icor-fp__icon", attr: { "aria-hidden": "true" } }), it.kind === "ink" ? "image" : "pen-line");
        const main = row.createSpan({ cls: "icor-fp__main" });
        main.createSpan({ cls: "icor-fp__name", text: it.name });
        if (it.toProcess) main.createSpan({ cls: "icor-fp__tag", text: it.kind === "ink" ? "No note yet" : "To process" });
        const where = placeName(String(it.folder || "").split("/")[0] || "");
        const day = it.time ? navDayMeta(new Date(it.time)) : "";
        row.createSpan({ cls: "icor-fp__sub", text: [it.kind === "ink" ? "Ink file" : where, day].filter(Boolean).join(" · ") });
        row.addEventListener("click", (e) => {
          this.focusPath = it.path;
          this.openItem({ kind: "file", path: it.path }, !!(e.metaKey || e.ctrlKey));
        });
        row.addEventListener("auxclick", (e) => {
          if (e.button === 1) {
            e.preventDefault();
            this.openItem({ kind: "file", path: it.path }, true);
          }
        });
        this.rows.push({ it, el: row });
      }
      const keys = page.createDiv({ cls: "icor-fp__keys", attr: { "aria-hidden": "true" } });
      for (const [caps, word] of [[["↑", "↓"], "move"], [["↵"], "open"], [[this.plugin.isMac() ? "⌘↵" : "Ctrl ↵"], "new tab"]]) {
        const sp = keys.createSpan();
        for (const c of caps) sp.createSpan({ cls: "ik-key", text: c });
        sp.appendText(word);
      }
      const at = this.rows.findIndex((r) => r.it.path === this.focusPath);
      this.mark(at < 0 ? 0 : at, had);
    }
    mark(i, focus) {
      if (!this.rows || !this.rows.length) return;
      const k = Math.max(0, Math.min(this.rows.length - 1, i));
      this.rows.forEach((r, j) => {
        r.el.tabIndex = j === k ? 0 : -1;
        r.el.setAttribute("aria-selected", String(j === k));
      });
      this.focusPath = this.rows[k].it.path;
      if (focus) this.rows[k].el.focus();
    }
    /* (not `open`: that is Obsidian's own View.open, which puts the view in its tab) */
    openItem(it, newTab) {
      if (it.kind === "folder") {
        if (newTab) void this.app.workspace.getLeaf("tab").setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path: it.path, root: this.root } });
        else this.go(it.path);
        return;
      }
      const f = this.app.vault.getAbstractFileByPath(it.path);
      if (f) void this.app.workspace.getLeaf(newTab ? "tab" : false).openFile(f, { active: true });
    }
    onKey(e) {
      if (!this.rows || !this.rows.length) return;
      const cur = this.rows.findIndex((r) => r.el === document.activeElement || r.el === e.target);
      const i = cur < 0 ? 0 : cur;
      if (e.key === "ArrowDown") {
        e.preventDefault();
        this.mark(i + 1, true);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        this.mark(i - 1, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        this.mark(0, true);
      } else if (e.key === "End") {
        e.preventDefault();
        this.mark(this.rows.length - 1, true);
      } else if (e.key === "Enter" && cur >= 0) {
        e.preventDefault();
        this.openItem(this.rows[cur].it, !!(e.metaKey || e.ctrlKey));
      } else if ((e.key === "Backspace" || e.key === "ArrowUp" && e.altKey) && this.path !== this.root && this.path.includes("/")) {
        e.preventDefault();
        this.go(this.path.slice(0, this.path.lastIndexOf("/")));
      }
    }
  };
}
var PLACE_METHODS = {
  /* 1.10.0: a navigation row for a folder with no Base: the folder as a place in the main area (FOLDER_PLACE_VIEW). An
     open tab of the same folder is used again; ⌘-click opens a new tab. */
  folderPlaceRow(key, label2, icon, folder, active, extra) {
    return Object.assign({ key, label: label2, icon, active: active === key, newTab: true, go: (e, row, newTab) => {
      void this.openFolderPlace(folder, newTab);
    } }, extra || {});
  },
  async openFolderPlace(folder, newTab) {
    const ws = this.app.workspace;
    if (!folder || !this.app.vault.getAbstractFileByPath(folder)) return false;
    let leaf = null;
    if (!newTab && typeof ws.iterateRootLeaves === "function") ws.iterateRootLeaves((l) => {
      const v = l.view;
      if (!leaf && v && typeof v.getViewType === "function" && v.getViewType() === FOLDER_PLACE_VIEW && v.root === folder) leaf = l;
    });
    if (leaf) {
      this.activateLeaf(leaf);
      if (leaf.view.path !== folder) await leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path: folder, root: folder } });
      return true;
    }
    leaf = ws.getLeaf(newTab ? "tab" : false);
    await leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { path: folder, root: folder } });
    if (typeof ws.setActiveLeaf === "function") ws.setActiveLeaf(leaf, { focus: true });
    return true;
  },
  /* 1.11.0: Handwriting as a place: the tab that shows it already, else one in the main area. */
  async openHandwritingPlace(newTab) {
    const ws = this.app.workspace;
    let leaf = null;
    if (!newTab && typeof ws.iterateRootLeaves === "function") ws.iterateRootLeaves((l) => {
      const v = l.view;
      if (!leaf && v && typeof v.getViewType === "function" && v.getViewType() === FOLDER_PLACE_VIEW && v.mode === "handwriting") leaf = l;
    });
    if (leaf) {
      this.activateLeaf(leaf);
      return true;
    }
    leaf = ws.getLeaf(newTab ? "tab" : false);
    await leaf.setViewState({ type: FOLDER_PLACE_VIEW, active: true, state: { mode: "handwriting", path: "", root: "" } });
    if (typeof ws.setActiveLeaf === "function") ws.setActiveLeaf(leaf, { focus: true });
    return true;
  },
  canNewHandwriting() {
    return this.pluginOn("icor-for-life-ink") && !!(this.app.commands && typeof this.app.commands.findCommand === "function" && this.app.commands.findCommand("icor-for-life-ink:new-note"));
  },
  newHandwriting() {
    this.runCommand("icor-for-life-ink:new-note");
  },
  folderPlaceIcon(folder) {
    const f = this.navFolders();
    if (folder && folder === f.workbench) return "hammer";
    if (folder && folder === f.scans) return "scan-line";
    if (folder && folder === f.docFiles) return "paperclip";
    return "folder-open";
  },
  canRevealInFiles() {
    const ip = this.app.internalPlugins;
    const fe = ip && typeof ip.getPluginById === "function" ? ip.getPluginById("file-explorer") : null;
    return !!(fe && fe.enabled);
  },
  revealInFiles(path) {
    const f = path && this.app.vault.getAbstractFileByPath(path);
    const ip = this.app.internalPlugins;
    const fe = ip && typeof ip.getPluginById === "function" ? ip.getPluginById("file-explorer") : null;
    if (!f || !fe || !fe.enabled || !fe.instance || typeof fe.instance.revealInFolder !== "function") return false;
    fe.instance.revealInFolder(f);
    return true;
  }
};

// src/narrow.js
var NARROW_NOTE_MIN = 520;
var NARROW_FULL = 700;
var NARROW_KEY = "icor-interface-narrow-folded";
function narrowPlan(o) {
  const out = { left: null, right: null, keep: { left: !!(o.left && o.left.keep), right: !!(o.right && o.right.keep) } };
  const L = Object.assign({}, o.left), R = Object.assign({}, o.right);
  const noteAt = (w) => w - o.ribbon - (L.open ? L.size : 0) - (R.open ? R.size : 0);
  for (const [k, s] of [["left", L], ["right", R]]) if (s.folded && s.open) {
    out[k] = "forget";
    s.folded = false;
    out.keep[k] = true;
  }
  if (o.shrinking) {
    for (const [k, s] of [["right", R], ["left", L]]) {
      if (!s.open) continue;
      if (o.width < NARROW_FULL || !out.keep[k] && noteAt(o.width) < NARROW_NOTE_MIN) {
        out[k] = "fold";
        s.open = false;
      }
    }
    return out;
  }
  if (o.width >= NARROW_FULL) {
    for (const [k, s] of [["left", L], ["right", R]]) {
      if (!s.folded || s.open) continue;
      if (noteAt(o.width) - s.size >= NARROW_NOTE_MIN) {
        out[k] = "open";
        s.open = true;
      }
    }
    if (noteAt(o.width) >= NARROW_NOTE_MIN) out.keep = { left: false, right: false };
  }
  return out;
}
var NARROW_METHODS = {
  /* 1.10.0 (flow qualification X2, 5 Dec: at 760 px the daily note got 160 px, at 480 px 64 px): when the window
     narrows, the sidebars fold so the note keeps at least NARROW_NOTE_MIN px, the right one first; under NARROW_FULL px
     both fold and the note takes the window. They open again when the window widens and they fit. Only on the way
     down: a sidebar the person opens in a narrow window stays open. Desktop, the main window only. */
  startNarrowFit() {
    if (Platform && Platform.isMobile || typeof this.registerDomEvent !== "function" || typeof window === "undefined" || typeof window.addEventListener !== "function") return;
    let kept = null;
    try {
      kept = JSON.parse(typeof this.app.loadLocalStorage === "function" && this.app.loadLocalStorage(NARROW_KEY) || "null");
    } catch (e) {
      kept = null;
    }
    this.narrowFolded = { left: !!(kept && kept.left), right: !!(kept && kept.right) };
    this.narrowLastW = window.innerWidth;
    this.narrowOverlay();
    this.registerDomEvent(document, "pointerdown", (e) => {
      if (!document.body.classList.contains("icor-narrow-overlay")) return;
      const t2 = e.target;
      if (!t2 || typeof t2.closest !== "function" || !t2.closest(".workspace-split.mod-root")) return;
      const ws = this.app.workspace;
      for (const sp of [ws.leftSplit, ws.rightSplit]) if (sp && !sp.collapsed) sp.collapse();
    }, true);
    if (typeof this.register === "function") this.register(() => document.body.classList.remove("icor-narrow-overlay"));
    let t = 0;
    this.registerDomEvent(window, "resize", () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => this.fitSidebars(), 80);
    });
    if (typeof this.register === "function") this.register(() => window.clearTimeout(t));
  },
  fitSidebars() {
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
    const ribbon = doc.querySelector(".workspace-ribbon.mod-left");
    const rib = ribbon && ribbon.offsetParent !== null ? ribbon.getBoundingClientRect().width : 0;
    const open = (sp) => !sp.collapsed;
    const size = (sp) => sp.containerEl && !sp.collapsed ? sp.containerEl.getBoundingClientRect().width : typeof sp.size === "number" && sp.size > 0 ? sp.size : 300;
    const plan = narrowPlan({ width: w, ribbon: rib, left: { open: open(ws.leftSplit), size: size(ws.leftSplit), folded: this.narrowFolded.left, keep: !!(this.narrowKeep && this.narrowKeep.left) }, right: { open: open(ws.rightSplit), size: size(ws.rightSplit), folded: this.narrowFolded.right, keep: !!(this.narrowKeep && this.narrowKeep.right) }, shrinking, prevWidth });
    this.narrowKeep = plan.keep;
    for (const side of ["left", "right"]) {
      const sp = side === "left" ? ws.leftSplit : ws.rightSplit;
      if (plan[side] === "fold" && !sp.collapsed) {
        sp.collapse();
        this.narrowFolded[side] = true;
      } else if (plan[side] === "open" && sp.collapsed) {
        sp.expand();
        this.narrowFolded[side] = false;
      } else if (plan[side] === "forget") this.narrowFolded[side] = false;
    }
    if (typeof this.app.saveLocalStorage === "function") this.app.saveLocalStorage(NARROW_KEY, JSON.stringify(this.narrowFolded));
  },
  /* Under NARROW_FULL px (setting on, desktop): the sidebars float over the note (styles.css, .icor-narrow-overlay),
     their left edge after the ribbon. */
  narrowOverlay() {
    const body = document.body;
    if (!body) return;
    const on = this.settings.narrowFold !== false && !(Platform && Platform.isMobile) && window.innerWidth < NARROW_FULL;
    body.classList.toggle("icor-narrow-overlay", on);
    if (on) {
      const r = document.querySelector(".workspace-ribbon.mod-left");
      const w = r && r.offsetParent !== null ? r.getBoundingClientRect().width : 0;
      body.style.setProperty("--icor-narrow-ribbon", `${Math.round(w)}px`);
    }
  }
};

// src/app-nav-view.js
function appNavViewClass(ItemViewBase) {
  return class IcorAppNavView extends ItemViewBase {
    constructor(leaf, plugin) {
      super(leaf);
      this.plugin = plugin;
      this.focusKey = null;
      this.rows = [];
    }
    getViewType() {
      return APP_NAV_VIEW;
    }
    getDisplayText() {
      return "App navigation";
    }
    getIcon() {
      return "compass";
    }
    async onOpen() {
      const el = this.contentEl;
      el.empty();
      el.addClass("icor-an");
      el.setAttribute("role", "navigation");
      el.setAttribute("aria-label", "App navigation");
      el.setAttribute("data-ink-plugin", "icor-for-life-interface");
      this.registerDomEvent(el, "keydown", (e) => this.onKey(e));
      this.registerDomEvent(el, "pointerdown", (e) => {
        if (e.button !== 0 && e.button !== 1) return;
        this.plugin.navPress(true);
        const w = el.ownerDocument && el.ownerDocument.defaultView || window;
        const up = () => {
          w.removeEventListener("pointerup", up, true);
          w.removeEventListener("pointercancel", up, true);
          w.setTimeout(() => this.plugin.navPress(false), 0);
        };
        w.addEventListener("pointerup", up, true);
        w.addEventListener("pointercancel", up, true);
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
      if (!el || typeof el.empty !== "function") return;
      if (!force && this.plugin.navPressing) {
        this.plugin.navSoon(0);
        return;
      }
      const m = this.plugin.navModel();
      const sig = navSignature(m);
      this.byKey = navRowsByKey(m);
      if (!force && this.sig && el.firstChild) {
        const same = this.sig.struct === sig.struct;
        if (same || this.patch(sig)) {
          if (this.sig.active !== sig.active) this.markActive(sig.active);
          for (const x of this.rows) {
            const r = this.byKey.get(x.key);
            if (r) x.r = r;
          }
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
      const top = el.createDiv({ cls: "icor-an__top" });
      const search = top.createEl("button", { cls: "icor-an__search", attr: { type: "button", "aria-label": "Search: open the quick switcher" } });
      setIcon(search.createSpan({ cls: "icor-an__search-icon" }), "search");
      search.createSpan({ cls: "icor-an__search-text", text: "Search" });
      if (m.searchKeys) {
        const keys = search.createSpan({ cls: "icor-an__search-keys" });
        keys.setText(m.searchKeys.join(""));
      }
      search.addEventListener("click", () => this.plugin.navSearch());
      if (m.canNew) {
        const plus = top.createEl("button", { cls: "icor-an__new clickable-icon", attr: { type: "button", "aria-label": "New object" } });
        setIcon(plus, "plus");
        plus.addEventListener("click", (e) => this.plugin.navNew(e, plus));
      }
      const body = this.bodyEl = el.createDiv({ cls: "icor-an__body" });
      if (m.offer) this.drawOffer(body);
      for (const g of m.groups) {
        if (!g.rows.length && !g.label) continue;
        const ge = body.createDiv({ cls: "icor-an__grp" });
        if (g.label) this.drawRow(ge, g.label, 0);
        for (const r of g.rows) this.drawTree(ge, r, 0);
      }
      el.createDiv({ cls: "icor-an__keys", attr: { "aria-hidden": "true" } }, (k) => {
        for (const [caps, word] of [[["↑", "↓"], "move"], [["↵"], "open"], [[this.plugin.isMac() ? "⌘↵" : "Ctrl ↵"], "new tab"], [["→"], "unfold"], [["esc"], "back"]]) {
          const s = k.createSpan();
          for (const c of caps) s.createSpan({ cls: "ik-key", text: c });
          s.appendText(word);
        }
      });
      if (m.foot) {
        const foot = el.createDiv({ cls: "icor-an__foot" });
        this.drawTree(foot, m.foot, 0, true);
      }
      body.scrollTop = scroll;
      this.syncTabIndex(hadFocus);
    }
    drawOffer(body) {
      const card = body.createDiv({ cls: "icor-an__offer", attr: { role: "group", "aria-label": "Your ribbon is in here now" } });
      card.createDiv({ cls: "icor-an__offer-title", text: "Your ribbon is in here now" });
      card.createDiv({ cls: "icor-an__offer-text", text: "Every icon of the ribbon is a row below, and the ICOR places come first. Files are one tab to the right." });
      const acts = card.createDiv({ cls: "icor-an__offer-acts" });
      const hide = acts.createEl("button", { cls: "ik-btn ik-btn--sm", text: "Hide the ribbon", attr: { type: "button" } });
      const keep = acts.createEl("button", { cls: "ik-btn ik-btn--sm ik-btn--ghost", text: "Keep it", attr: { type: "button" } });
      hide.addEventListener("click", () => {
        void this.plugin.answerNavOffer(true);
      });
      keep.addEventListener("click", () => {
        void this.plugin.answerNavOffer(false);
      });
    }
    /* A row, then (unfolded) its children; myICOR's pages go ABOVE it (they unfold upward, at the foot). */
    drawTree(parent, r, level, childrenAbove) {
      const kids = r.children && r.open ? r.children : [];
      if (childrenAbove && kids.length) {
        const nest = parent.createDiv({ cls: "icor-an__nest icor-an__pages" });
        for (const c of kids) this.drawTree(nest, c, level + 1);
      }
      this.drawRow(parent, r, level);
      if (!childrenAbove && kids.length) {
        const nest = parent.createDiv({ cls: "icor-an__nest" });
        for (const c of kids) this.drawTree(nest, Object.assign({ parent: r.key }, c), level + 1);
      }
    }
    drawRow(parent, r, level) {
      const row = parent.createDiv({ cls: "icor-an__row" });
      row.setAttribute("data-key", r.key);
      row.setAttribute("role", r.kind === "label" ? "button" : "link");
      row.setAttribute("tabindex", "-1");
      if (r.kind === "label") row.addClass("icor-an__label");
      if (r.kind === "more") row.addClass("icor-an__more");
      if (r.active) {
        row.addClass("is-active");
        row.setAttribute("aria-current", "page");
      }
      if (r.children !== void 0 && r.children !== null) row.setAttribute("aria-expanded", String(!!r.open));
      const fold = r.children !== void 0 && r.children !== null && (r.children.length > 0 || r.kind === "label");
      if (r.kind === "label" && fold) setIcon(row.createSpan({ cls: "icor-an__caret" }), r.open ? "chevron-down" : "chevron-right");
      if (r.kind === "session") row.addClass("icor-an__session");
      if (r.kind === "room") row.addClass("icor-an__room");
      if (r.mark) {
        const m = row.createSpan({ cls: "icor-an__icon icor-an__mark" });
        drawMyIcorMark(m);
      } else if (r.slotted) row.createSpan({ cls: "icor-an__slot", attr: { "aria-hidden": "true" } });
      else if (r.kind === "session") {
        const slot = row.createSpan({ cls: "icor-an__slot" });
        if (r.slot) {
          const st = slot.createSpan({ cls: `icor-an__state is-${r.slot === "needs-you" ? "needs" : r.slot}${r.slot === "needs-you" && r.marker ? " is-marker" : ""}`, attr: { "aria-label": r.stateLabel || "" } });
          if (r.slot === "stopped") st.setText("×");
        }
      } else if (r.faceIcon && (typeof getIcon !== "function" || getIcon(r.faceIcon))) setIcon(row.createSpan({ cls: "icor-an__face icor-an__face--own", attr: { "aria-hidden": "true" } }), r.faceIcon);
      else if (r.faceSrc) row.createSpan({ cls: "icor-an__face icor-an__face--own", attr: { "aria-hidden": "true" } }).createEl("img", { attr: { src: r.faceSrc, alt: "", width: 18, height: 18 } });
      else if (r.face) row.createSpan({ cls: "icor-an__face", text: r.face });
      else if (r.icon) setIcon(row.createSpan({ cls: "icor-an__icon" }), r.icon);
      row.createSpan({ cls: "icor-an__name", text: r.label });
      const metaShown = r.meta && !(r.metaFolded && r.open);
      let metaEl = null;
      if (metaShown) {
        metaEl = row.createSpan({ cls: "icor-an__meta", text: r.meta });
        if (r.metaLabel) metaEl.setAttribute("aria-label", r.metaLabel);
      }
      if (r.state === "working") row.createSpan({ cls: "icor-an__state is-working", attr: { "aria-label": "Working" } });
      else if (r.state === "needs-you") row.createSpan({ cls: `icor-an__state is-needs${r.marker ? " is-marker" : ""}`, attr: { "aria-label": "Needs you" } });
      else if (r.state === "stopped") row.createSpan({ cls: "icor-an__state is-stopped", text: "×", attr: { "aria-label": "Stopped" } });
      if (r.dot) row.createSpan({ cls: `icor-an__dot is-${r.dot}`, attr: { "aria-hidden": "true" } });
      if (r.action) {
        const act = row.createSpan({ cls: "icor-an__act", attr: { "aria-hidden": "true" } });
        setIcon(act, r.action.icon || "plus");
        setTooltip(act, r.action.label, { placement: "right" });
        act.addEventListener("click", (e) => {
          e.stopPropagation();
          e.preventDefault();
          const x = this.byKey && this.byKey.get(r.key) || r;
          if (x.action) x.action.run();
        });
      }
      if (fold && r.kind !== "label") {
        const caret = row.createSpan({ cls: "icor-an__fold", attr: { "aria-label": r.open ? "Fold" : "Unfold" } });
        setIcon(caret, r.open ? "chevron-down" : "chevron-right");
        caret.addEventListener("click", (e) => {
          e.stopPropagation();
          this.plugin.navToggle(r.key);
        });
      }
      if (r.title) setTooltip(row, r.title, { placement: "right" });
      const now = () => this.byKey && this.byKey.get(r.key) || r;
      row.addEventListener("click", (e) => {
        this.focusKey = r.key;
        this.activate(now(), e, row);
      });
      row.addEventListener("auxclick", (e) => {
        const x = now();
        if (e.button === 1 && x.newTab && x.go) {
          e.preventDefault();
          this.plugin.navGo(x, e, row, true);
        }
      });
      row.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        this.menu(now(), e, row);
      });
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
      const mine = /* @__PURE__ */ new Map();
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
        if (!metaOnly && (!x.el.parentElement || typeof x.el.parentElement.insertBefore !== "function")) return false;
        todo.push([x, r, metaOnly]);
      }
      for (const [x, r, metaOnly] of todo) {
        if (metaOnly) {
          x.metaEl.setText(r.meta);
          if (r.metaLabel) x.metaEl.setAttribute("aria-label", r.metaLabel);
          else x.metaEl.removeAttribute("aria-label");
          x.r = r;
        } else {
          const parent = x.el.parentElement;
          const focused = x.el === document.activeElement;
          const tab = x.el.getAttribute("tabindex");
          const at = this.rows.length;
          const rec = this.drawRow(parent, Object.assign({ parent: x.parent || void 0 }, r), x.level);
          this.rows.length = at;
          parent.insertBefore(rec.el, x.el);
          x.el.remove();
          if (tab !== null && tab !== void 0) rec.el.setAttribute("tabindex", tab);
          this.rows[this.rows.indexOf(x)] = rec;
          if (focused) rec.el.focus({ preventScroll: true });
        }
        this.patches = (this.patches || 0) + 1;
      }
      return true;
    }
    activate(r, e, row) {
      const mod = !!(e && (e.metaKey || e.ctrlKey));
      if (r.kind === "label" || r.toggle && !r.go) {
        this.plugin.navToggle(r.key);
        return;
      }
      if (r.go) this.plugin.navGo(r, e, row, !!(mod && r.newTab));
    }
    /* 1.8.3: the place in front changed (a tab made active, a file opened): the soft fill moves at once, with no wait and
       no redraw, when its row is drawn; a row not drawn (inside a folded group) asks for the redraw that unfolds it. */
    followActive(key) {
      if (!this.sig || !this.rows.length) return false;
      if (this.sig.active === key) return true;
      if (key && !this.rows.some((x) => x.key === key)) {
        this.plugin.navSoon(0);
        return false;
      }
      this.markActive(key);
      this.sig = Object.assign({}, this.sig, { active: key });
      return true;
    }
    /* The place you are in moved: the soft fill follows, nothing is drawn again. */
    markActive(key) {
      for (const x of this.rows) {
        const on = x.key === key;
        if (x.el.classList.contains("is-active") !== on) x.el.classList.toggle("is-active", on);
        if (on) x.el.setAttribute("aria-current", "page");
        else x.el.removeAttribute("aria-current");
      }
    }
    menu(r, e, row) {
      const items = this.plugin.navMenuItems(r);
      if (!items.length) return;
      const menu = new Menu();
      for (const it of items) menu.addItem((mi) => mi.setTitle(it.title).setIcon(it.icon).onClick(() => it.run(e, row)));
      if (e && typeof e.clientX === "number" && e.clientX) menu.showAtMouseEvent(e);
      else {
        const b = row.getBoundingClientRect();
        menu.showAtPosition({ x: b.right, y: b.top });
      }
    }
    /* Roving focus: one row in the tab order. */
    syncTabIndex(refocus) {
      let at = this.rows.findIndex((x) => x.key === this.focusKey);
      if (at < 0) at = Math.max(0, this.rows.findIndex((x) => x.key === (this.sig && this.sig.active)));
      this.rows.forEach((x, i) => x.el.setAttribute("tabindex", i === at ? "0" : "-1"));
      if (refocus && this.rows[at]) this.rows[at].el.focus({ preventScroll: false });
    }
    focusRow(key) {
      let at = this.rows.findIndex((x2) => x2.key === key);
      if (at < 0) at = Math.max(0, this.rows.findIndex((x2) => x2.key === (this.sig && this.sig.active)));
      const x = this.rows[at];
      if (!x) return;
      this.focusKey = x.key;
      this.rows.forEach((y, i) => y.el.setAttribute("tabindex", i === at ? "0" : "-1"));
      x.el.focus();
    }
    onKey(e) {
      if (e.target && e.target.closest && !e.target.closest(".icor-an__row")) return;
      const at = this.rows.findIndex((x) => x.el === document.activeElement || x.el.contains(document.activeElement));
      if (at < 0) return;
      const cur = this.rows[at];
      const k = e.key;
      const stop = () => {
        e.preventDefault();
        e.stopPropagation();
      };
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(k) && !e.altKey && !e.metaKey && !e.ctrlKey) {
        stop();
        const to = navMove(this.rows, at, k);
        if (to >= 0) this.focusRow(this.rows[to].key);
        return;
      }
      if (k === "ArrowRight") {
        stop();
        if (cur.r.children && !cur.r.open) this.plugin.navToggle(cur.key, true);
        else if (cur.r.children && cur.r.open && this.rows[at + 1] && this.rows[at + 1].level > cur.level) this.focusRow(this.rows[at + 1].key);
        return;
      }
      if (k === "ArrowLeft") {
        stop();
        if (cur.r.children && cur.r.open) this.plugin.navToggle(cur.key, false);
        else if (cur.parent) this.focusRow(cur.parent);
        return;
      }
      if (k === "Enter" || k === " ") {
        stop();
        const mod = e.metaKey || e.ctrlKey;
        if (cur.r.kind === "label" || cur.r.toggle && !cur.r.go) this.plugin.navToggle(cur.key);
        else if (cur.r.go) this.plugin.navGo(cur.r, null, cur.el, !!(mod && cur.r.newTab));
        return;
      }
      if (k === "ContextMenu" || k === "F10" && e.shiftKey) {
        stop();
        this.menu(cur.r, null, cur.el);
        return;
      }
      if (k === "Escape") {
        stop();
        this.plugin.navBack();
        return;
      }
      if (k.length === 1 && /\S/.test(k) && !e.metaKey && !e.ctrlKey && !e.altKey) {
        const to = navLetter(this.rows, at, k);
        if (to >= 0) {
          stop();
          this.focusRow(this.rows[to].key);
        }
      }
    }
  };
}

// src/app-nav-methods.js
var APP_NAV_METHODS = {
  navRegister(fn) {
    if (typeof this.register === "function") this.register(fn);
  },
  /* An event of the host's, when the host has it (the tests' stand-in does not have every one). */
  navOn(src, name, fn) {
    if (src && typeof src.on === "function") this.registerEvent(src.on(name, fn));
  },
  /* onload: the view, the commands, the events; the first run once the layout is there. */
  startAppNav(saved) {
    this.navViews = /* @__PURE__ */ new Set();
    this.navFolds = Object.assign({ mylife: false, notes: false, holista: false, tools: false, toolsMore: false, myicor: false }, this.settings.appNavFolds || {});
    const first = appNavFirstRun(saved, this.isIcorVault());
    if (Object.keys(first.patch).length) {
      Object.assign(this.settings, first.patch);
      this.navFirstOpen = first.open;
      void this.saveData(this.settings);
    }
    if (ItemView) {
      const View = appNavViewClass(ItemView);
      this.registerView(APP_NAV_VIEW, (leaf) => new View(leaf, this));
      const Place = folderPlaceViewClass(ItemView);
      this.registerView(FOLDER_PLACE_VIEW, (leaf) => new Place(leaf, this));
    }
    this.addCommand({ id: "open-app-navigation", name: "App navigation: open", callback: () => {
      void this.revealNav(true);
    } });
    this.addCommand({ id: "go-to-app-navigation", name: "App navigation: go to", callback: () => {
      void this.revealNav(true, true);
    } });
    const throttle = this.navThrottle = navFrames({
      run: () => this.refreshNav(),
      frame: (f) => typeof window.requestAnimationFrame === "function" ? window.requestAnimationFrame(f) : null,
      cancelFrame: (id) => {
        if (typeof window.cancelAnimationFrame === "function") window.cancelAnimationFrame(id);
      },
      setTimeout: (f, ms) => window.setTimeout(f, ms),
      clearTimeout: (t) => window.clearTimeout(t),
      late: 250
    });
    const soon = (ms) => throttle.request(ms);
    this.navSoon = soon;
    const look = () => {
      soon();
      soon(120);
    };
    this.navRegister(() => {
      throttle.cancel();
      window.clearTimeout(this.navPressTimer);
      window.clearTimeout(this.navPendingTimer);
      this.navPendingTimer = null;
      this.navPending = null;
      this.navReadAll = false;
      this.navIndexJob = null;
    });
    const ws = this.app.workspace;
    this.navItems = this.navItemKeeperNew();
    this.navOn(ws, NAV_EVENT, (id) => {
      this.navItems.stale(id);
      soon();
    });
    const watched = /* @__PURE__ */ new WeakSet();
    const observers = [];
    const watchTabs = () => {
      if (typeof MutationObserver !== "function" || typeof ws.getLeavesOfType !== "function") return;
      for (const l of ws.getLeavesOfType("icor-focus-view")) {
        const el = l.view && l.view.contentEl;
        if (!el || watched.has(el)) continue;
        watched.add(el);
        const mo = new MutationObserver(() => {
          this.navFollow();
          soon();
        });
        mo.observe(el, { attributes: true, attributeFilter: ["data-tab"] });
        observers.push(mo);
      }
    };
    this.navRegister(() => {
      for (const mo of observers) mo.disconnect();
      observers.length = 0;
    });
    this.navOn(ws, "active-leaf-change", () => {
      watchTabs();
      this.navFollow();
      look();
    });
    this.navOn(ws, "file-open", () => {
      this.navFollow();
      look();
    });
    this.navOn(ws, "layout-change", () => {
      watchTabs();
      this.applyRibbonRule();
      this.navFollow();
      look();
    });
    const isFolder2 = (f) => !!(f && Array.isArray(f.children));
    const isInk = (p) => /\.svg$/i.test(String(p || ""));
    this.navHwStamp = 0;
    this.navOn(this.app.vault, "create", (file) => {
      const p = file && file.path;
      if (!p) return;
      this.navPathMoved(p);
      if (isFolder2(file) || isInk(p)) this.navHwStamp += 1;
      if (this.navTypes && this.navLive()) this.navReadLater(p);
      soon();
    });
    this.navOn(this.app.vault, "delete", (file) => {
      const p = file && file.path;
      if (!p) return;
      const folder = isFolder2(file);
      this.navBoth((t) => t.drop(p, folder));
      this.navPathMoved(p);
      if (folder || isInk(p)) this.navHwStamp += 1;
      soon();
    });
    this.navOn(this.app.vault, "rename", (file, old) => {
      const to = file && file.path;
      if (!to) return;
      const folder = isFolder2(file);
      const templates = this.navIsTemplate(`${old}${folder ? "/x.md" : ""}`) !== this.navIsTemplate(`${to}${folder ? "/x.md" : ""}`);
      this.navPendingMoved(old, to, folder);
      const going = (path) => folder && String(path).startsWith(`${old}/`) ? `${to}${String(path).slice(String(old).length)}` : path;
      this.navBoth((t) => {
        const moved = t.move(old, to, folder);
        if (!templates) return moved;
        for (const f of folder ? navFilesIn(file) : [file]) {
          const at = going(f.path);
          if (!/\.md$/i.test(at)) continue;
          if (this.navIsTemplate(at)) {
            t.set(at, "", false);
            continue;
          }
          const c = this.app.metadataCache.getFileCache(f);
          if (!c) {
            this.navReadLater(at);
            continue;
          }
          const fm = c.frontmatter || {};
          t.set(at, fm.type, fm.processed);
        }
        return moved;
      });
      if (!folder && /\.md$/i.test(to) && !/\.md$/i.test(String(old || ""))) this.navReadLater(to);
      this.navPathMoved(old);
      this.navPathMoved(to);
      if (folder || isInk(old) || isInk(to) || this.navTypes && this.navTypes.typeOf(to) === "handwriting") this.navHwStamp += 1;
      soon();
    });
    this.navOn(this.app.metadataCache, "changed", (file, data, cache) => {
      const p = file && file.path ? String(file.path) : "";
      if (!p || typeof this.app.vault.getAbstractFileByPath === "function" && !this.app.vault.getAbstractFileByPath(p)) return;
      let draw = false;
      if (this.navTypes) {
        const fm = cache && cache.frontmatter || {};
        const type = this.navIsTemplate(p) ? "" : fm.type;
        if (this.navBoth((t) => t.set(p, type, fm.processed))) draw = true;
        if (typeof fm.type === "string" && fm.type.trim().toLowerCase() === "handwriting") {
          this.navHwStamp += 1;
          draw = true;
        }
      }
      if (this.navInboxChanged(p)) draw = true;
      if (draw) soon();
    });
    this.navOn(this.app.metadataCache, "resolved", () => {
      this.navReadPending();
      this.navReadAllNow();
      if (!this.navTypesResolved) {
        this.navTypesResolved = true;
        if (this.navTypes && !this.navTypesReady) this.navIndexBuild();
        else this.navReconcile();
      }
    });
    if (this.kit && typeof this.kit.onChange === "function") {
      try {
        const off = this.kit.onChange(() => {
          this.navCountsReset();
          soon();
        });
        if (typeof off === "function") this.navRegister(off);
      } catch (e) {
      }
    }
    this.navMinutes = 0;
    if (typeof this.registerInterval === "function") this.registerInterval(window.setInterval(() => {
      this.navPlannerToday = null;
      this.navItems.minute();
      this.navMinutes += 1;
      const templates = !!this.navTypes && this.navTemplateWas !== void 0 && (this.navTemplateFolder() !== this.navTemplateWas || this.navTemplateMoved === true);
      if (templates && this.navIndexJob) {
        if (this.navIndexJob.again) this.navIndexJob = null;
        else this.navIndexBuild();
      }
      if (templates || this.navMinutes % NAV_RECONCILE_MINUTES === 0) this.navReconcile();
      this.navReadAllNow(true);
      if ((this.navViews || /* @__PURE__ */ new Set()).size) soon();
    }, 6e4));
    if (ws && typeof ws.onLayoutReady === "function") ws.onLayoutReady(() => {
      void this.layoutReadyNav();
    });
  },
  async layoutReadyNav() {
    if (this.settings.appNav && this.navFirstOpen) {
      this.navFirstOpen = false;
      await new Promise((r) => window.setTimeout(r, 600));
      if (!this.navUnloading) await this.revealNav(true);
    } else if (this.settings.appNav && !this.settings.appNavClosed && !this.navLeaves().length) {
      await new Promise((r) => window.setTimeout(r, 600));
      if (!this.navUnloading && !this.navLeaves().length) await this.revealNav(true);
    } else if (this.settings.appNav && this.settings.appNavOnStart === "nav") await this.revealNav(false);
    else if (this.settings.appNav && this.settings.appNavOnStart === "files") this.revealFiles();
    const ls = this.app.workspace.leftSplit;
    const box = ls && ls.containerEl;
    if (box && typeof MutationObserver === "function") {
      let t = 0;
      const mo = new MutationObserver(() => {
        window.clearTimeout(t);
        t = window.setTimeout(() => this.applyRibbonRule(), 30);
      });
      mo.observe(box, { attributes: true, attributeFilter: ["class", "style"], subtree: true });
      this.navRegister(() => {
        mo.disconnect();
        window.clearTimeout(t);
      });
    }
    this.watchPlanner();
    this.applyRibbonRule();
  },
  /* The Planner says when its tasks change (api.onChange): today's count follows. */
  watchPlanner() {
    const api = this.pluginApi("icor-for-life-planner");
    if (!api || typeof api.onChange !== "function" || this.plannerWatched) return;
    try {
      const off = api.onChange(() => {
        this.navPlannerToday = null;
        if (this.navItems) this.navItems.stale("icor-for-life-planner");
        this.navSoon();
      });
      this.plannerWatched = true;
      if (typeof off === "function") this.navRegister(off);
    } catch (e) {
    }
  },
  navLeaves() {
    const ws = this.app.workspace;
    return ws && typeof ws.getLeavesOfType === "function" ? ws.getLeavesOfType(APP_NAV_VIEW) : [];
  },
  /* The tab: made in the left sidebar when it is missing, shown, and (keys) the focus on the active place. */
  async revealNav(make, focus) {
    const ws = this.app.workspace;
    let leaf = this.navLeaves()[0];
    if (!leaf && make) {
      const ls = ws.leftSplit;
      const tabs = ls && Array.isArray(ls.children) ? ls.children.find((c) => c && Array.isArray(c.children)) : null;
      leaf = tabs && typeof ws.createLeafInParent === "function" ? ws.createLeafInParent(tabs, 0) : null;
      if (!leaf) leaf = typeof ws.getLeftLeaf === "function" ? ws.getLeftLeaf(false) : null;
      if (!leaf) return null;
      await leaf.setViewState({ type: APP_NAV_VIEW, active: true });
    }
    if (!leaf) return null;
    if (this.settings.appNavClosed) {
      this.settings.appNavClosed = false;
      void this.saveData(this.settings);
    }
    if (typeof ws.revealLeaf === "function") await ws.revealLeaf(leaf);
    if (focus && leaf.view && typeof leaf.view.focusRow === "function") {
      this.navReturn = ws.getMostRecentLeaf ? ws.getMostRecentLeaf() : null;
      leaf.view.focusRow(leaf.view.focusKey);
    }
    this.applyRibbonRule();
    return leaf;
  },
  revealFiles() {
    const leaf = this.fileExplorerLeaf && this.fileExplorerLeaf();
    if (leaf && typeof this.app.workspace.revealLeaf === "function") void this.app.workspace.revealLeaf(leaf);
  },
  navOpened(view) {
    this.navViews.add(view);
    const leaves = this.navLeaves();
    if (leaves.length > 1) {
      for (const l of leaves) if (l !== view.leaf) l.detach();
    }
    this.applyRibbonRule();
  },
  navClosed(view) {
    this.navViews.delete(view);
    window.setTimeout(() => this.applyRibbonRule(), 0);
  },
  /* Closed by the person (not by Interface going off or reloading, when Obsidian takes a plugin's tabs with it): this
     instance saw a tab and now sees none, while it is loaded. Remembered, so the tab is not put back (decision A4). */
  noteNavClosed() {
    const n = this.navLeaves().length;
    if (this.navHad && n === 0 && !this.navUnloading && this._loaded !== false && this.settings.appNav && !this.settings.appNavClosed) {
      this.settings.appNavClosed = true;
      void this.saveData(this.settings);
    }
    this.navHad = n > 0;
  },
  /* 1.8.3: the place in front, from what the last model knew (its folders, the bots, the plugins' view types), without
     building the model again; each navigation moves its soft fill to that row at once. Again on the next frame. */
  navActiveKey() {
    const c = this.navCtx;
    if (!c) return void 0;
    try {
      return this.activePlace(c.folders, c);
    } catch (e) {
      return void 0;
    }
  },
  navFollow() {
    if (!this.navViews || !this.navViews.size) return;
    const run = () => {
      const key = this.navActiveKey();
      if (key === void 0) return;
      for (const v of this.navViews) if (typeof v.followActive === "function") v.followActive(key);
    };
    run();
    const frame = typeof window.requestAnimationFrame === "function" ? (f) => window.requestAnimationFrame(f) : (f) => window.setTimeout(f, 16);
    frame(() => {
      if (!this.navUnloading) run();
    });
  },
  /* The vault is loaded (Obsidian sends one `create` per file before that). */
  navLive() {
    const ws = this.app.workspace;
    return !ws || ws.layoutReady !== false;
  },
  /* One pass over the open navigations: each builds the model and draws only what changed (the view's render). */
  refreshNav() {
    this.navRuns = (this.navRuns || 0) + 1;
    for (const v of this.navViews || []) v.render();
    this.applyRibbonRule();
  },
  /* The plugins' nav items, kept (navItemKeeper): asked through the ICOR kit's nav contract, which checks the answer. */
  navItemKeeperNew() {
    return navItemKeeper({
      ask: (id, place) => IcorKit.navItemOf ? IcorKit.navItemOf(this.app, id, place) : null,
      api: (id) => this.pluginApi(id),
      day: () => navToday(),
      now: () => typeof performance !== "undefined" && performance && typeof performance.now === "function" ? performance.now() : Date.now(),
      cheap: 4
    });
  },
  navItem(id, place) {
    if (!this.navItems) this.navItems = this.navItemKeeperNew();
    return this.navItems.get(id, place);
  },
  /* A pointer down in the navigation (true) or up again (false): redraws wait in between, a second at most. */
  navPress(on) {
    window.clearTimeout(this.navPressTimer);
    this.navPressing = !!on;
    const t = this.navThrottle;
    if (on) {
      if (t) t.hold();
      this.navPressTimer = window.setTimeout(() => this.navPress(false), 1e3);
    } else if (t) t.release();
  },
  /* A row's place, opened (1.8.2): the row's own open, then, for a place whose plugin shows its tab without making it
     active, that tab made the active one. An open Journal is made active at once (it is one view, made once). */
  navGo(r, e, row, newTab, mainTried) {
    if (!r || typeof r.go !== "function") return;
    const want = this.navPlaceView(r.key);
    if (want && want.reuse && !newTab) {
      const leaf = this.placeLeaf(want.type);
      if (leaf && (typeof want.reuse !== "function" || want.reuse(leaf))) {
        this.activateLeaf(leaf);
        return;
      }
    }
    if (want && !newTab && !mainTried) {
      const made = this.navMainLeaf(want);
      if (made) {
        void made.then((leaf) => {
          if (leaf && !this.navUnloading) this.navGo(r, e, row, false, true);
        });
        return;
      }
    }
    const mainLeaf = want && want.state && !newTab ? this.placeLeaf(want.type) : null;
    this.navRevealed = r.reveal ? { key: r.key, front: this.navFrontSig() } : null;
    let ran = null;
    try {
      ran = r.go(e, row, !!newTab);
    } catch (x) {
      console.error("ICOR Interface: the App navigation could not open", r.key, x);
    }
    if (r.reveal) this.navFollow();
    if (want) this.navSettle(want.type);
    if (mainLeaf) void Promise.resolve(ran).then(() => new Promise((res) => window.setTimeout(res, 300))).then(() => {
      if (this.navUnloading || !mainLeaf.view) return;
      const wantTab = want.state.tab;
      if (wantTab && mainLeaf.view.tab !== wantTab && typeof mainLeaf.setViewState === "function") {
        const vs = mainLeaf.getViewState();
        void mainLeaf.setViewState({ type: vs.type, active: true, state: Object.assign({}, vs.state || {}, want.state) });
      }
      const ws = this.app.workspace;
      const a = ws && ws.activeLeaf;
      if (a && a !== mainLeaf && typeof a.getRoot === "function" && a.getRoot() !== ws.rootSplit && navTypeIs(want.type, a.view && a.view.getViewType && a.view.getViewType())) this.activateLeaf(mainLeaf);
    }).catch(() => {
    });
  },
  /* The view a row's place is shown in: NAV_PLACE_VIEWS, else the view type the place's plugin said (nav contract
     `viewType`, kept in navCtx), else none. */
  navPlaceView(key) {
    if (NAV_PLACE_VIEWS[key]) return NAV_PLACE_VIEWS[key];
    const vt = this.navCtx && this.navCtx.viewTypes && this.navCtx.viewTypes[key];
    return Array.isArray(vt) && vt.length ? { type: vt[0] } : null;
  },
  /* 1.11.0: when the view of a place has a tab in a sidebar and none in the main area, a new main-area tab of it, made
     with the sidebar tab's state (and the place's own, Home on Today, Map on the Map). A promise of the tab, or null when
     nothing was needed (a main-area tab is there, or no tab anywhere: the plugin opens its own in the main area). */
  navMainLeaf(want) {
    const ws = this.app.workspace;
    if (!ws || typeof ws.getLeaf !== "function" || typeof ws.iterateAllLeaves !== "function") return null;
    if (this.placeLeaf(want.type)) return null;
    let side = null;
    ws.iterateAllLeaves((l) => {
      if (side || typeof l.getRoot === "function" && l.getRoot() === ws.rootSplit) return;
      const v = l.view;
      const t = v && typeof v.getViewType === "function" ? v.getViewType() : "";
      if (navTypeIs(want.type, t)) side = l;
    });
    if (!side) return null;
    const key = String(want.type);
    this.navMaking = this.navMaking || /* @__PURE__ */ new Map();
    if (this.navMaking.has(key)) return this.navMaking.get(key).then(() => null);
    const vs = typeof side.getViewState === "function" ? side.getViewState() : { type: side.view.getViewType() };
    const leaf = ws.getLeaf("tab");
    const job = Promise.resolve(leaf.setViewState({ type: vs.type, active: true, state: Object.assign({}, vs.state || {}, want.state || {}) })).then(() => {
      if (typeof ws.setActiveLeaf === "function") ws.setActiveLeaf(leaf, { focus: true });
      return leaf;
    }).catch((x) => {
      console.error("ICOR Interface: the App navigation could not open a main-area tab", want.type, x);
      if (typeof leaf.detach === "function") leaf.detach();
      return null;
    }).finally(() => {
      this.navMaking.delete(key);
    });
    this.navMaking.set(key, job);
    return job;
  },
  /* The tab of a view type in the main area, the one used last. */
  placeLeaf(type) {
    const ws = this.app.workspace;
    if (!ws || typeof ws.getLeavesOfType !== "function") return null;
    const all = [];
    if (typeof ws.iterateRootLeaves === "function") ws.iterateRootLeaves((l) => {
      const v = l.view;
      const t = v && typeof v.getViewType === "function" ? v.getViewType() : l.getViewState ? l.getViewState().type : "";
      if (navTypeIs(type, t)) all.push(l);
    });
    all.sort((a, b) => (b.activeTime || 0) - (a.activeTime || 0));
    return all[0] || null;
  },
  activateLeaf(leaf) {
    const ws = this.app.workspace;
    if (leaf.isDeferred && typeof leaf.loadIfDeferred === "function") void leaf.loadIfDeferred();
    if (typeof ws.setActiveLeaf === "function") ws.setActiveLeaf(leaf, { focus: true });
    if (typeof ws.revealLeaf === "function") void ws.revealLeaf(leaf);
  },
  /* For a second and a half after a place was asked for: once its tab shows in the main area while the focus is still
     where the click left it (the navigation, or the tab that was active), that tab becomes the active one. It stops when
     another tab is made active, so it never takes the focus from where the person went. */
  navSettle(type) {
    const ws = this.app.workspace;
    if (!ws) return;
    const until = Date.now() + 1500;
    const from = ws.activeLeaf;
    const frame = typeof window.requestAnimationFrame === "function" ? (f) => window.requestAnimationFrame(f) : (f) => window.setTimeout(f, 16);
    const tick = () => {
      if (this.navUnloading || Date.now() > until) return;
      const a = ws.activeLeaf;
      const inMain = a && typeof a.getRoot === "function" && a.getRoot() === ws.rootSplit;
      if (inMain && a !== from) return;
      const leaf = this.placeLeaf(type);
      if (leaf && leaf === a) return;
      const shown = leaf && leaf.view && leaf.view.containerEl && leaf.view.containerEl.isConnected && leaf.view.containerEl.offsetParent !== null;
      if (shown) {
        ws.setActiveLeaf(leaf, { focus: true });
        return;
      }
      frame(tick);
    };
    frame(tick);
  },
  /* esc in the navigation: back to the note the focus came from. */
  navBack() {
    const ws = this.app.workspace;
    const leaf = this.navReturn && this.navReturn.view ? this.navReturn : ws.getMostRecentLeaf ? ws.getMostRecentLeaf() : null;
    if (leaf && typeof ws.setActiveLeaf === "function") ws.setActiveLeaf(leaf, { focus: true });
    const v = leaf && leaf.view;
    if (v && v.editor && typeof v.editor.focus === "function" && (typeof v.getMode !== "function" || v.getMode() === "source")) v.editor.focus();
    const a = document.activeElement;
    if (a && typeof a.closest === "function" && a.closest(".icor-an") && typeof a.blur === "function") a.blur();
  },
  /* Whether the App navigation is the tab the left sidebar shows now. */
  navShown(leaf) {
    if (!leaf) return false;
    const p = leaf.parent;
    if (p && Array.isArray(p.children) && typeof p.currentTab === "number") return p.children[p.currentTab] === leaf;
    const c = leaf.view && leaf.view.containerEl;
    return !!(c && (typeof c.isShown === "function" ? c.isShown() : c.offsetParent !== null));
  },
  /* The ribbon rule (decision A2, safety A4), as one body class. */
  applyRibbonRule() {
    const body = document.body;
    if (!body) return;
    this.noteNavClosed();
    const leaf = this.navLeaves()[0];
    const ws = this.app.workspace;
    const ls = ws && ws.leftSplit;
    const rib = ws && ws.leftRibbon;
    const inLeft = !!(leaf && ls && typeof leaf.getRoot === "function" ? leaf.getRoot() === ls : !!leaf);
    const hide = navHidesRibbon({
      enabled: !!this.settings.appNav,
      ribbonInNav: !!this.settings.ribbonInNav,
      readable: !!(rib && Array.isArray(rib.items) && rib.items.length && rib.items.some((i) => i && typeof i.callback === "function")),
      open: inLeft,
      shown: this.navShown(leaf),
      collapsed: !ls || !!ls.collapsed,
      mobile: !!(Platform && Platform.isMobile)
    });
    if (body.classList.contains(APP_NAV_RIBBON_CLASS) !== hide) body.classList.toggle(APP_NAV_RIBBON_CLASS, hide);
    if (!leaf && body.classList.contains("icor-an-has-marker")) body.classList.remove("icor-an-has-marker");
  },
  async answerNavOffer(hide) {
    this.settings.appNavOffer = "done";
    this.settings.ribbonInNav = !!hide;
    await this.saveData(this.settings);
    this.refreshNav();
  },
  async navToggle(key, to) {
    let now = !!this.navFolds[key];
    for (const v of this.navViews || []) {
      const r = v.byKey && v.byKey.get(key);
      if (r && typeof r.open === "boolean") {
        now = r.open;
        break;
      }
    }
    const next = typeof to === "boolean" ? to : !now;
    if (next === now) return;
    this.navFolds[key] = next;
    this.settings.appNavFolds = Object.assign({}, this.navFolds);
    void this.saveData(this.settings);
    for (const v of this.navViews || []) {
      v.focusKey = v.focusKey || key;
      v.render(true);
    }
  },
  pluginOn(id) {
    const p = this.app.plugins;
    return !!(p && p.enabledPlugins && p.enabledPlugins.has(id) && p.plugins && p.plugins[id]);
  },
  pluginApi(id) {
    const p = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins[id];
    return p && p.api && typeof p.api === "object" ? p.api : null;
  },
  coreOn(id) {
    const ip = this.app.internalPlugins;
    if (!ip) return false;
    const p = typeof ip.getPluginById === "function" ? ip.getPluginById(id) : ip.plugins && ip.plugins[id];
    return !!(p && p.enabled);
  },
  /* The ribbon's live items by key (the callback with them). */
  ribbonItem(key) {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return null;
    return rib.items.find((i) => i && i.id === key) || null;
  },
  ribbonItemOfPlugin(pluginId) {
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (!rib || !Array.isArray(rib.items)) return null;
    return rib.items.find((i) => i && i.buttonEl && pluginOfKey(i.id) === pluginId) || null;
  },
  /* A ribbon item's click, as if on the row: plugins that open a menu where the click was open it beside the row. */
  runRibbon(item, ev, row) {
    if (!item) return false;
    const cmd = RIBBON_COMMANDS[item.id];
    const toTab = !!(ev && (ev.metaKey || ev.ctrlKey || ev.button === 1));
    if (cmd && !toTab && this.runCommand(cmd)) return true;
    let e = ev;
    if (!e || typeof e.clientX !== "number" || !e.clientX) {
      const b = row && row.getBoundingClientRect ? row.getBoundingClientRect() : { right: 0, top: 0, height: 0 };
      try {
        e = new MouseEvent("click", { clientX: b.right, clientY: b.top + b.height / 2, bubbles: true });
      } catch (x) {
        e = null;
      }
    }
    if (typeof item.callback === "function") {
      item.callback(e);
      return true;
    }
    if (item.buttonEl) {
      item.buttonEl.click();
      return true;
    }
    return false;
  },
  runCommand(id) {
    const c = this.app.commands;
    if (!c || typeof c.executeCommandById !== "function") return false;
    if (typeof c.findCommand === "function" && !c.findCommand(id)) return false;
    return c.executeCommandById(id) !== false;
  },
  navSearch() {
    if (!this.runCommand("switcher:open")) this.runRibbon(this.ribbonItem("switcher:Open quick switcher"), null, null);
  },
  navNew(e, el) {
    const it = this.ribbonItem("icor-for-life-objects:New object");
    if (it) this.runRibbon(it, e, el);
    else this.runCommand("file-explorer:new-file");
  },
  /* A file in the main area, in this tab or a new one. */
  openPath(path, newTab) {
    const f = path && this.app.vault.getAbstractFileByPath(path);
    if (!f) return false;
    if (f.children) return this.revealInFiles(path);
    void this.app.workspace.getLeaf(newTab ? "tab" : false).openFile(f, { active: true });
    return true;
  },
  /* The vault's places as folders: from the schema (through the kit) where a type lives, else the ICOR names. */
  navFolders() {
    const kit = this.kit;
    const has = (p) => !!(p && this.app.vault.getAbstractFileByPath(p));
    const typeFolder = (t, fallback) => {
      let f = null;
      try {
        f = kit ? kit.folderOf(t) : null;
      } catch (e) {
        f = null;
      }
      return has(f) ? f : has(fallback) ? fallback : null;
    };
    const tops = (this.app.vault.getRoot().children || []).filter((c) => c.children).map((c) => c.name);
    const top = (re) => tops.find((n) => re.test(n)) || null;
    const parent = (p) => p && p.includes("/") ? p.slice(0, p.lastIndexOf("/")) : null;
    const person = typeFolder("person", "05 Contacts/People");
    return {
      people: person,
      inbox: top(/(^|\s)Inbox$/),
      goals: typeFolder("goal", "03 My Life/Goals"),
      projects: typeFolder("project", "03 My Life/Projects"),
      topics: typeFolder("topic", "03 My Life/Topics"),
      habits: typeFolder("habit", "03 My Life/Habits"),
      keyElements: typeFolder("key-element", "03 My Life/Key Elements"),
      notes: typeFolder("note", "04 Notes"),
      contacts: parent(person) || top(/Contacts$/),
      sources: typeFolder("source", "06 Sources"),
      workbench: top(/Workbench$/),
      /* 1.10.0: the kept files of documents (PDFs, office files) and the scans waiting in the Inbox, when they exist */
      docFiles: (() => {
        const f = top(/(^|\s)Files$/);
        return f && this.app.vault.getAbstractFileByPath(`${f}/Documents`) ? `${f}/Documents` : null;
      })(),
      scans: (() => {
        const i = top(/(^|\s)Inbox$/);
        return i && this.app.vault.getAbstractFileByPath(`${i}/Scanner Inbox`) ? `${i}/Scanner Inbox` : null;
      })(),
      daily: typeof this.kit?.dailyFolder === "function" ? this.kit.dailyFolder() : null
    };
  },
  /* A folder's Base: <folder>/<name>.base, else one directly in it, else one a level down (Contacts: People.base). */
  baseOf(folder, prefer) {
    const first = prefer ? this.baseOf(prefer) : null;
    if (first && folder && first.startsWith(`${folder}/`)) {
      const own2 = this.app.vault.getAbstractFileByPath(`${folder}/${folder.split("/").pop()}.base`);
      if (!own2) return first;
    }
    const f = folder && this.app.vault.getAbstractFileByPath(folder);
    if (!f || !f.children) return null;
    const name = folder.split("/").pop();
    const direct = f.children.filter((c) => c.extension === "base");
    const bare = name.replace(/^\d+[\s._-]+/, "");
    const own = direct.find((c) => c.basename === name) || direct.find((c) => c.basename === bare);
    if (own) return own.path;
    if (direct.length) return direct[0].path;
    for (const c of f.children) if (c.children) {
      const b = c.children.find((x) => x.extension === "base");
      if (b) return b.path;
    }
    return null;
  },
  /* Today's daily note's path, as Obsidian's Daily notes plugin names it. */
  todayPath() {
    const ip = this.app.internalPlugins;
    const dn = ip && typeof ip.getPluginById === "function" ? ip.getPluginById("daily-notes") : null;
    const o = dn && dn.instance && dn.instance.options || {};
    const m = window.moment;
    if (typeof m !== "function") return null;
    const folder = String(o.folder || "").replace(/^\/+|\/+$/g, "");
    const name = m().format(o.format || "YYYY-MM-DD");
    return `${folder ? `${folder}/` : ""}${name}.md`;
  },
  /* Which place the main area shows now (decision A13), as the key of its row. 1.8.3: for every place. `ctx` (what the
     model knows): viewTypes ({ place: [types] }, from the plugins' nav items), bots (the ICOR Agents rows' ids) and lead,
     targets ({ path: key }, a row whose file is in front: Documents.base is Documents, not Notes) and places ([[key,
     folder]], the most specific folder wins). */
  /* The tab in front: the main area's last used tab. (1.8.3 to 1.8.5 also took a bot's chat in the right sidebar used
     after it; 1.8.6 draws no bots, so the main area's place stays lit.) */
  navFrontLeaf() {
    const ws = this.app.workspace;
    return ws && typeof ws.getMostRecentLeaf === "function" ? ws.getMostRecentLeaf(ws.rootSplit) : null;
  },
  /* What the main area shows, as one string (the tab and its file), to tell when it changed. */
  navFrontSig() {
    const l = this.navFrontLeaf();
    const v = l && l.view;
    return l ? [l.id || "", v && typeof v.getViewType === "function" ? v.getViewType() : "", v && v.file ? v.file.path : ""].join("") : "";
  },
  activePlace(folders, ctx) {
    const c = ctx || {};
    if (this.navRevealed) {
      if (this.navRevealed.front === this.navFrontSig()) return this.navRevealed.key;
      this.navRevealed = null;
    }
    const leaf = this.navFrontLeaf();
    const view = leaf && leaf.view;
    const type = view && typeof view.getViewType === "function" ? view.getViewType() : "";
    const place = navPlaceOfType(type, c.viewTypes);
    if (place === "holista" || /^icor-chat/.test(type)) return null;
    if (place === "home" && view && view.tab === "map") return "map";
    if (place) return place;
    const file = view && view.file;
    if (type === FOLDER_PLACE_VIEW && view && view.mode === "handwriting") return "handwriting";
    if (file && c.handwriting && this.navTypeOf(file.path) === "handwriting") return "handwriting";
    const p = type === FOLDER_PLACE_VIEW ? view && view.path : file && file.path;
    if (!p) return null;
    if (c.targets && Object.prototype.hasOwnProperty.call(c.targets, p)) return c.targets[p];
    if (p === this.todayPath()) return "today";
    const places = Array.isArray(c.places) ? c.places : ["goals", "projects", "topics", "habits", "keyElements", "inbox", "notes", "contacts", "sources", "workbench"].map((k2) => [k2, folders && folders[k2]]);
    const k = navPlaceOfPath(p, places);
    if (k) return k;
    if (/^icor-for-life-planner/.test(String(file.parent && file.parent.path))) return "planner";
    return null;
  },
  /* 1.8.3: the places Notes unfolds into, from the vault's schema (never a fixed path): Documents (by type when documents
     share the notes' folder: its Base, else ICOR Objects' table of the type, else the folder), Handwriting, Meetings,
     Highlights (PDF highlights: the type's folder, else a Highlights folder in the notes' folder) and Videos. Only the
     places whose folder or type exists. Each: { key, label, icon (the type's), type, folder, base, byType }. */
  navNotesPlaces(folders, schema) {
    const notes = folders && folders.notes;
    if (!notes) return [];
    const kit = this.kit;
    const vault = this.app.vault;
    const has = (p) => !!(p && vault.getAbstractFileByPath(p));
    const types = schema && schema.types || {};
    const folderOfType = (t) => {
      if (!types[t]) return null;
      let f = null;
      try {
        f = kit && typeof kit.folderOf === "function" ? kit.folderOf(t) : types[t].folder || null;
      } catch (e) {
        f = null;
      }
      return has(f) ? f : null;
    };
    const icon = (t, fb) => {
      try {
        return schema && IcorKit.iconIn(schema, t) || fb;
      } catch (e) {
        return fb;
      }
    };
    const out = [];
    if (types.document) {
      const f = folderOfType("document");
      if (f && f !== notes) out.push({ key: "documents", label: "Documents", icon: icon("document", "file-badge"), type: "document", folder: f, base: this.baseOf(f) });
      else {
        const label2 = String(types.document.label || "Document");
        const plural = /s$/i.test(label2) ? label2 : `${label2}s`;
        const base = [`${notes}/${plural}.base`].find(has) || null;
        out.push({ key: "documents", label: "Documents", icon: icon("document", "file-badge"), type: "document", folder: notes, base, byType: true });
      }
    }
    const own = (key, label2, t, fb, folder) => {
      const f = folder !== void 0 ? folder : folderOfType(t);
      if (f && f !== notes) out.push({ key, label: label2, icon: icon(t, fb), type: t, folder: f, base: this.baseOf(f) });
    };
    own("handwriting", "Handwriting", "handwriting", "pen-line");
    if (types.handwriting && !out.some((x) => x.key === "handwriting")) out.push({ key: "handwriting", label: "Handwriting", icon: icon("handwriting", "pen-line"), type: "handwriting", folder: folderOfType("handwriting") || folders.inbox || notes, base: null, byType: true });
    own("meetings", "Meetings", "meeting", "calendar-clock");
    own("highlights", "Highlights", "pdf-highlight", "highlighter", folderOfType("pdf-highlight") || folderOfType("highlight") || (has(`${notes}/Highlights`) ? `${notes}/Highlights` : null));
    own("videos", "Videos", "video", "film");
    return out;
  },
  /* What the view draws: the groups of rows, the foot, the card, the search key. */
  navModel() {
    const s = this.settings;
    const folders = this.navFolders();
    const counts = this.navCounts(folders);
    const hidden = Array.isArray(s.appNavHidden) ? s.appNavHidden : [];
    const show = (key) => !hidden.includes(key);
    const folds = this.navFolds;
    const nav = (id, place) => this.navItem(id, place);
    const schema = this.kit && typeof this.kit.schema === "function" ? this.kit.schema() : null;
    const typeIcon = (t, fb) => {
      try {
        return schema && IcorKit.iconIn(schema, t) || fb;
      } catch (e) {
        return fb;
      }
    };
    const niFocusHome = this.pluginOn("icor-for-life-focus") ? nav("icor-for-life-focus", "home") : null;
    const niFocusInbox = this.pluginOn("icor-for-life-focus") ? nav("icor-for-life-focus", "inbox") : null;
    const niJournal = this.pluginOn("icor-for-life-journal") ? nav("icor-for-life-journal", "journal") : null;
    const niPlanner = this.pluginOn("icor-for-life-planner") ? nav("icor-for-life-planner", "planner") : null;
    const niChat = this.pluginOn("icor-for-life-chat") ? nav("icor-for-life-chat") : null;
    const connect = this.pluginOn("icor-for-life-connect") ? nav("icor-for-life-connect") : null;
    const plannerProjects = !!(this.pluginOn("icor-for-life-planner") && this.app.viewRegistry && this.app.viewRegistry.viewByType && this.app.viewRegistry.viewByType["icor-for-life-planner-projects"]);
    const bots = niChat && Array.isArray(niChat.children) ? niChat.children : [];
    const notesPlaces = this.navNotesPlaces(folders, schema).filter((x) => show(x.key));
    const targets = {};
    for (const x of notesPlaces) if (x.base) targets[x.base] = x.key;
    const bases = {};
    for (const k of ["goals", "projects", "topics", "habits", "keyElements", "notes", "contacts", "sources"]) {
      const b = folders[k] ? this.baseOf(folders[k], k === "contacts" ? folders.people : null) : null;
      bases[k] = b && targets[b] && targets[b] !== k ? null : b;
      if (bases[k]) targets[bases[k]] = k;
    }
    const places = ["goals", "projects", "topics", "habits", "keyElements", "inbox", "notes", "contacts", "sources", "workbench", "docFiles", "scans"].map((k) => [k, folders[k]]);
    for (const x of notesPlaces) if (!x.byType) places.push([x.key, x.folder]);
    const ctx = this.navCtx = {
      folders,
      targets,
      places,
      handwriting: notesPlaces.some((x) => x.key === "handwriting"),
      viewTypes: {
        inbox: navViewTypes(niFocusInbox),
        home: navViewTypes(niFocusHome),
        projects: plannerProjects ? ["icor-for-life-planner-projects"] : [],
        planner: navViewTypes(niPlanner),
        journal: navViewTypes(niJournal),
        myicor: navViewTypes(connect),
        holista: navViewTypes(niChat)
      },
      bots: bots.map((b) => b.id),
      lead: (bots.find((b) => b && b.lead === true) || {}).id || null,
      /* 1.8.4: the bots' sessions and the rooms, to tell which session is in front */
      chat: niChat ? { children: bots, rooms: Array.isArray(niChat.rooms) ? niChat.rooms : [] } : null
    };
    const active = this.activePlace(folders, ctx);
    const fileRow = (key, label2, icon, path, extra) => path ? Object.assign({
      key,
      label: label2,
      icon,
      active: active === key,
      newTab: true,
      go: (e, row, newTab) => {
        if (!this.openPath(path, newTab)) this.revealInFiles(path);
      }
    }, extra || {}) : null;
    const folderRow = (key, label2, icon, folder, extra) => {
      if (!folder) return null;
      const base = Object.prototype.hasOwnProperty.call(bases, key) ? bases[key] : this.baseOf(folder, key === "contacts" ? folders.people : null);
      return base ? fileRow(key, label2, icon, base, extra) : this.folderPlaceRow(key, label2, icon, folder, active, extra);
    };
    const ribbonRow = (key, label2, icon, pluginId, extra) => {
      const it = this.ribbonItemOfPlugin(pluginId);
      const ni = nav(pluginId, key);
      if (!it && !ni) return null;
      return Object.assign({
        key,
        label: label2,
        icon,
        active: active === key,
        newTab: !!ni,
        meta: ni && ni.meta ? ni.meta : "",
        metaLabel: ni && ni.metaLabel,
        go: (e, row, newTab) => {
          if (ni) ni.open(!!newTab);
          else this.runRibbon(it, e, row);
        }
      }, extra || {});
    };
    const g1 = [], g2 = [], g3 = [];
    if (this.pluginOn("icor-for-life-focus") && show("home")) {
      const ni = niFocusHome;
      g1.push({
        key: "home",
        label: "Home",
        icon: "home",
        active: active === "home",
        newTab: false,
        title: "Home · Focus on Today",
        go: (e, row) => {
          if (ni) ni.open(false);
          else if (!this.runCommand(FOCUS_TODAY_COMMAND)) this.runRibbon(this.ribbonItemOfPlugin("icor-for-life-focus"), e, row);
        }
      });
    }
    if (this.coreOn("daily-notes") && show("today")) {
      g1.push({
        key: "today",
        label: "Today",
        icon: "sun",
        active: active === "today",
        meta: navDayMeta(/* @__PURE__ */ new Date()),
        newTab: true,
        go: (e, row, newTab) => {
          if (newTab) {
            const l = this.app.workspace.getLeaf("tab");
            this.app.workspace.setActiveLeaf(l, { focus: true });
          }
          if (!this.runCommand("daily-notes")) this.runRibbon(this.ribbonItem("daily-notes:Open today's daily note"), e, row);
        }
      });
    }
    const writingLeaf = () => {
      const leaf = this.navFrontLeaf?.() || this.writeLeafInFront?.();
      return leaf?.view?.getViewType?.() === "markdown" && leaf.view.file ? leaf : null;
    };
    if (show("write")) g1.push({ key: "write", label: "Write", icon: "pen-line", active: false, newTab: false, title: "Write in full screen", go: () => {
      const leaf = writingLeaf();
      if (this.writeSession) void this.writeLeave();
      else if (leaf) {
        this.activateLeaf(leaf);
        void this.writeEnter(leaf, { existed: true });
      } else void this.writeNew();
    } });
    if (folders.inbox && show("inbox")) {
      const ni = niFocusInbox;
      const fc = s.appNavCounts === false ? null : navFocusCount(ni);
      const n = fc !== null ? fc : counts.inbox;
      const label2 = fc !== null && n && typeof ni.metaLabel === "string" && ni.metaLabel ? ni.metaLabel : n ? `${n} in the inbox` : "";
      g1.push({
        key: "inbox",
        label: "Inbox",
        icon: "inbox",
        active: active === "inbox",
        meta: navCount(n),
        metaLabel: label2,
        reveal: ni ? void 0 : folders.inbox,
        go: () => {
          if (ni) ni.open(false);
          else this.revealInFiles(folders.inbox);
        }
      });
    }
    if (this.pluginOn("icor-for-life-journal") && show("journal")) {
      const r = ribbonRow("journal", "Journal", "book-heart", "icor-for-life-journal");
      if (r) g1.push(r);
    }
    if (this.pluginOn("icor-for-life-planner") && show("planner")) {
      const r = ribbonRow("planner", "Planner", "calendar-days", "icor-for-life-planner");
      if (r) {
        if (!niPlanner && !r.meta && s.appNavCounts !== false) {
          const n = this.plannerTodayCount();
          r.meta = navCount(n);
          r.metaLabel = n ? `${n} tasks today` : "";
        }
        g1.push(r);
      }
    }
    const lifeKids = [
      folderRow("goals", "Goals", typeIcon("goal", "target"), folders.goals),
      plannerProjects ? {
        key: "projects",
        label: "Projects",
        icon: typeIcon("project", "folder-kanban"),
        active: active === "projects",
        go: (e, row) => {
          const api = this.pluginApi("icor-for-life-planner");
          if (api && typeof api.open === "function") void api.open("projects");
          else this.openPath(this.baseOf(folders.projects));
        }
      } : folderRow("projects", "Projects", typeIcon("project", "folder-kanban"), folders.projects),
      folderRow("topics", "Topics", typeIcon("topic", "hash"), folders.topics),
      folderRow("habits", "Habits", typeIcon("habit", "repeat"), folders.habits),
      folderRow("keyElements", "Key Elements", typeIcon("key-element", "gem"), folders.keyElements)
    ].filter((r) => r && show(r.key));
    if (lifeKids.length && show("mylife")) {
      const inside = lifeKids.some((r) => r.active);
      g2.push({ key: "mylife", label: "My Life", icon: "heart", toggle: true, open: !!folds.mylife || inside, children: lifeKids.map((r) => Object.assign({ parent: "mylife" }, r)) });
    }
    if (this.pluginOn("icor-for-life-focus") && show("map") && this.app.commands && this.app.commands.commands && this.app.commands.commands[FOCUS_MAP_COMMAND]) {
      g2.push({
        key: "map",
        label: "Map",
        icon: "orbit",
        active: active === "map",
        newTab: false,
        title: "Map · where your attention goes",
        go: () => {
          this.runCommand(FOCUS_MAP_COMMAND);
        }
      });
    }
    const notesRow = folderRow("notes", "Notes", typeIcon("note", "file-text"), folders.notes);
    const objects = this.pluginApi("icor-for-life-objects");
    const ink = this.pluginOn("icor-for-life-ink");
    const placeRow = (x) => {
      if (x.key === "handwriting") {
        const h = { key: x.key, label: x.label, icon: x.icon, active: active === x.key, newTab: true, go: (e, row, newTab) => {
          void this.openHandwritingPlace(newTab);
        } };
        if (ink) h.action = { icon: "plus", label: "New handwritten note", run: () => {
          this.runCommand("icor-for-life-ink:new-note");
        } };
        return h;
      }
      const r = x.base ? fileRow(x.key, x.label, x.icon, x.base) : x.byType && objects && typeof objects.openTable === "function" ? { key: x.key, label: x.label, icon: x.icon, active: active === x.key, newTab: false, go: () => {
        void objects.openTable(x.type);
      } } : this.folderPlaceRow(x.key, x.label, x.icon, x.folder, active);
      return r;
    };
    const topKeys = ["documents", "handwriting"];
    const kids = notesPlaces.filter((x) => !topKeys.includes(x.key)).map((x) => Object.assign(placeRow(x), { parent: "notes" }));
    if (notesRow && kids.length) {
      notesRow.open = !!folds.notes || kids.some((r) => r.active);
      notesRow.children = kids;
    }
    const tops = {};
    for (const x of notesPlaces) if (topKeys.includes(x.key)) tops[x.key] = placeRow(x);
    if (tops.documents) {
      const dk = [
        folders.docFiles && show("docFiles") ? this.folderPlaceRow("docFiles", "Files", "paperclip", folders.docFiles, active) : null,
        folders.scans && show("scans") ? this.folderPlaceRow("scans", "Scans", "scan-line", folders.scans, active) : null
      ].filter(Boolean).map((r) => Object.assign(r, { parent: "documents" }));
      if (dk.length) {
        tops.documents.children = dk;
        tops.documents.open = !!folds.documents || dk.some((r) => r.active);
      }
    }
    for (const r of [
      notesRow,
      tops.documents || null,
      tops.handwriting || null,
      folderRow("contacts", "Contacts", typeIcon("person", "users"), folders.contacts),
      folderRow("sources", "Sources", typeIcon("source", "library"), folders.sources)
    ]) if (r && show(r.key)) g2.push(r);
    if (folders.workbench && show("workbench")) g3.push(this.folderPlaceRow("workbench", "Workbench", "hammer", folders.workbench, active));
    navApplyCounts([g1, g2, g3], counts, s.appNavCounts !== false);
    const groups = [{ rows: g1 }, { rows: g2 }, { rows: g3 }];
    const rib = this.app.workspace && this.app.workspace.leftRibbon;
    if (rib && Array.isArray(rib.items)) {
      const items = this.ribbonView();
      const res = resolvePins(items, s.ribbonPinned || [], s.ribbonPinIcons || {});
      const t = navTools(items, s.ribbonPinned || [], { match: res.match, core: this.corePlugins(), hidden });
      const toolRow = (x) => ({
        key: `tool:${x.id}`,
        toolId: x.id,
        label: x.title,
        icon: x.icon,
        pinned: false,
        go: (e, row) => this.runRibbon(this.ribbonItem(x.id), e, row)
      });
      const rows = t.pins.map((x) => Object.assign(toolRow(x), { pinned: true }));
      const total = t.pins.length + t.more.length;
      if (folds.toolsMore) {
        for (const x of t.more) rows.push(toolRow(x));
        if (t.more.length) rows.push({ key: "tools:fewer", kind: "more", label: "Fewer", go: () => this.navToggle("toolsMore", false) });
      } else if (t.more.length) rows.push({ key: "tools:more", kind: "more", label: `${t.more.length} more`, go: () => this.navToggle("toolsMore", true) });
      if (total) {
        const label2 = { key: "tools", kind: "label", label: "Tools", meta: folds.tools || s.appNavCounts === false ? "" : String(total), open: !!folds.tools, children: [] };
        groups.push({ label: label2, rows: folds.tools ? rows.map((r) => Object.assign({ parent: "tools" }, r)) : [] });
      }
    }
    let foot = null;
    if (this.pluginOn("icor-for-life-connect") && show("myicor")) {
      const it = this.ribbonItemOfPlugin("icor-for-life-connect");
      const mk = navMarkers(connect && connect.dot, []);
      if (connect) {
        const pages = Array.isArray(connect.children) ? connect.children : [];
        foot = {
          key: "myicor",
          label: "myICOR",
          mark: true,
          meta: connect.meta || "",
          metaLabel: connect.metaLabel,
          dot: connect.dot ? connect.dot === "marker" && !mk.myicor ? "filled" : connect.dot : null,
          active: active === "myicor",
          newTab: pages.length === 0,
          toggle: pages.length > 0,
          open: pages.length ? !!folds.myicor : void 0,
          children: pages.length ? pages.map((p) => ({ key: `page:${p.id}`, parent: "myicor", label: p.label, icon: p.icon || null, face: p.icon ? null : p.face, newTab: true, go: (e, row, newTab) => p.open(!!newTab) })) : void 0,
          go: pages.length ? null : (e, row, newTab) => connect.open(!!newTab)
        };
      } else if (it) {
        foot = { key: "myicor", label: "myICOR", mark: true, go: (e, row) => this.runRibbon(it, e, row) };
      }
    }
    const keys = Platform && Platform.isMobile ? null : hotkeyCaps(this.hotkeyOf("switcher:open"), this.isMac());
    const spent = !!(connect && connect.dot === "marker");
    if (document.body && document.body.classList) document.body.classList.toggle("icor-an-has-marker", spent);
    return {
      groups,
      foot,
      offer: s.appNavOffer === "pending",
      searchKeys: keys,
      canNew: !!this.ribbonItem("icor-for-life-objects:New object") || this.coreOn("file-explorer")
    };
  },
  /* A row's menu (decision A9): pin or unpin a tool, open a place in a new tab, hide a row from the navigation. */
  navMenuItems(r) {
    const out = [];
    if (!r || r.kind === "label" || r.kind === "more") return out;
    if (r.toolId) {
      const at = (this.settings.ribbonPinned || []).indexOf(r.toolId);
      if (at < 0) out.push({ title: "Pin to the top", icon: "pin", run: () => {
        void this.pinIcon(r.toolId).then(() => this.refreshNav());
      } });
      else out.push({ title: "Unpin", icon: "pin-off", run: () => {
        void this.unpinIcon(at).then(() => this.refreshNav());
      } });
    }
    if (r.newTab && r.go) out.push({ title: "Open in a new tab", icon: "file-plus", run: (e, row) => this.navGo(r, null, row, true) });
    if (r.action) out.push({ title: r.action.label, icon: r.action.icon || "plus", run: () => r.action.run() });
    if (!/^(bot|page|ses|more):/.test(String(r.key))) {
      out.push({ title: "Hide from the navigation", icon: "eye-off", run: () => {
        void this.hideNavRow(r.toolId || r.key);
      } });
    }
    return out;
  },
  async hideNavRow(key) {
    const list = Array.isArray(this.settings.appNavHidden) ? this.settings.appNavHidden.slice() : [];
    if (!list.includes(key)) list.push(key);
    this.settings.appNavHidden = list;
    await this.saveData(this.settings);
    this.refreshNav();
  },
  /* Settings: App navigation on or off (off closes the tab and the ribbon is back). */
  async setAppNav(on) {
    this.settings.appNav = !!on;
    await this.saveData(this.settings);
    if (on) await this.revealNav(true);
    else for (const leaf of this.navLeaves()) leaf.detach();
    this.applyRibbonRule();
  },
  stopAppNav() {
    this.navUnloading = true;
    if (document.body) document.body.classList.remove(APP_NAV_RIBBON_CLASS, "icor-an-has-marker");
  }
};

// src/chapters.js
var CHAPTER_MIN = 3;
var CHAPTER_RAIL_W = 28;
var CHAPTER_ROOM = 16;
function chapterHeadings(cache) {
  const hs = cache && Array.isArray(cache.headings) ? cache.headings : [];
  const list = hs.filter((h) => h && typeof h.heading === "string" && h.position && h.position.start).map((h) => ({ text: h.heading.trim() || "Untitled", level: Number(h.level) || 1, line: h.position.start.line }));
  const top = list.reduce((m, h) => Math.min(m, h.level), 6);
  return list.map((h) => Object.assign(h, { depth: Math.min(2, h.level - top) }));
}
function chapterAt(headings, line) {
  let at = -1;
  for (let i = 0; i < headings.length; i++) {
    if (headings[i].line <= line) at = i;
    else break;
  }
  return at;
}
function chapterPitch(n, room) {
  if (n <= 1) return 8;
  return Math.max(4, Math.min(8, Math.floor((room - 16) / n)));
}
var chapterFits = (gutter) => Number.isFinite(gutter) && gutter >= CHAPTER_RAIL_W + CHAPTER_ROOM * 2;
var CHAPTER_METHODS = {
  startChapters() {
    this.chapterRails = /* @__PURE__ */ new Map();
    this.addCommand({
      id: "jump-to-heading",
      name: "Jump to a heading",
      checkCallback: (checking) => {
        const view = this.activeMarkdownView();
        const hs = view && view.file ? chapterHeadings(this.app.metadataCache.getFileCache(view.file)) : [];
        if (!view || !hs.length) return false;
        if (!checking) this.openChapterList(view, true);
        return true;
      }
    });
    let timer = 0;
    const soon = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => this.syncChapters(), 60);
    };
    this.navRegister(() => window.clearTimeout(timer));
    const ws = this.app.workspace;
    this.navOn(ws, "layout-change", soon);
    this.navOn(ws, "active-leaf-change", soon);
    this.navOn(ws, "file-open", soon);
    this.navOn(ws, "resize", soon);
    this.navOn(ws, "css-change", soon);
    this.navOn(this.app.metadataCache, "changed", soon);
    if (ws && typeof ws.onLayoutReady === "function") ws.onLayoutReady(soon);
  },
  activeMarkdownView() {
    const ws = this.app.workspace;
    if (MarkdownView && typeof ws.getActiveViewOfType === "function") return ws.getActiveViewOfType(MarkdownView);
    const v = ws.activeLeaf && ws.activeLeaf.view;
    return v && typeof v.getViewType === "function" && v.getViewType() === "markdown" ? v : null;
  },
  /* Every markdown view on screen gets its rail (or its header button), and loses it when it no longer qualifies. */
  syncChapters() {
    const on = this.settings.chapters !== false;
    const seen = /* @__PURE__ */ new Set();
    const leaves = typeof this.app.workspace.getLeavesOfType === "function" ? this.app.workspace.getLeavesOfType("markdown") : [];
    for (const leaf of leaves) {
      const view = leaf.view;
      if (!view || !view.contentEl) continue;
      seen.add(view);
      const hs = on && view.file ? chapterHeadings(this.app.metadataCache.getFileCache(view.file)) : [];
      if (hs.length < CHAPTER_MIN) {
        this.dropChapters(view);
        continue;
      }
      this.drawChapters(view, hs);
    }
    for (const view of [...this.chapterRails.keys()]) if (!seen.has(view)) this.dropChapters(view);
  },
  dropChapters(view) {
    const c = this.chapterRails.get(view);
    if (!c) return;
    this.closeChapterList(view);
    c.rail.remove();
    if (c.button) c.button.remove();
    if (c.list) c.list.remove();
    if (c.off) c.off();
    view.contentEl.classList.remove("icor-ch-host");
    this.chapterRails.delete(view);
  },
  /* The text's left edge, from the pane's: the editor's lines or the reading view's column. */
  chapterGutter(view) {
    const host = view.contentEl.getBoundingClientRect();
    const mode = typeof view.getMode === "function" ? view.getMode() : "source";
    const sel = mode === "preview" ? ".markdown-preview-view.is-readable-line-width .markdown-preview-sizer, .markdown-preview-sizer" : ".cm-content";
    const el = view.contentEl.querySelector(sel);
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const pad = parseFloat(getComputedStyle(el).paddingLeft) || 0;
    return r.left + (mode === "preview" ? pad : 0) - host.left;
  },
  drawChapters(view, hs) {
    let c = this.chapterRails.get(view);
    if (!c) {
      view.contentEl.classList.add("icor-ch-host");
      const rail = view.contentEl.createDiv({ cls: "icor-ch-rail", attr: { "aria-hidden": "true" } });
      c = { rail, headings: hs, current: -1, list: null, button: null };
      this.chapterRails.set(view, c);
      let openT = 0, closeT = 0;
      const enter = () => {
        window.clearTimeout(closeT);
        openT = window.setTimeout(() => this.openChapterList(view, false), 90);
      };
      const leave = () => {
        window.clearTimeout(openT);
        closeT = window.setTimeout(() => {
          if (c.list && !c.list.matches(":hover") && !c.keys) this.closeChapterList(view);
        }, 160);
      };
      c.leave = leave;
      c.enter = () => window.clearTimeout(closeT);
      rail.addEventListener("pointerenter", enter);
      rail.addEventListener("pointerleave", leave);
      rail.addEventListener("click", () => this.openChapterList(view, false));
      const onScroll = () => {
        if (!c.raf) c.raf = window.requestAnimationFrame(() => {
          c.raf = 0;
          this.markChapter(view);
        });
      };
      view.contentEl.addEventListener("scroll", onScroll, true);
      c.off = () => {
        view.contentEl.removeEventListener("scroll", onScroll, true);
        window.clearTimeout(openT);
        window.clearTimeout(closeT);
        if (c.raf) window.cancelAnimationFrame(c.raf);
        c.raf = 0;
      };
    }
    c.headings = hs;
    const gutter = this.chapterGutter(view);
    const fits = !(Platform && Platform.isMobile) && chapterFits(gutter);
    c.rail.toggleClass("is-hidden", !fits);
    if (fits) {
      c.rail.style.left = `${Math.max(4, Math.round(gutter - CHAPTER_ROOM - CHAPTER_RAIL_W))}px`;
      const room = Math.round(view.contentEl.clientHeight * 0.6);
      const pitch = chapterPitch(hs.length, room);
      c.rail.style.setProperty("--icor-ch-pitch", `${pitch}px`);
      c.rail.empty();
      hs.forEach((h, i) => c.rail.createSpan({ cls: `icor-ch-tick d${h.depth}`, attr: { "data-i": String(i) } }));
    }
    if (!fits && !c.button && typeof view.addAction === "function") {
      c.button = view.addAction("list", "Headings", () => this.openChapterList(view, false, true));
      c.button.addClass("icor-ch-button");
    } else if (fits && c.button) {
      c.button.remove();
      c.button = null;
    }
    c.current = -2;
    this.markChapter(view);
    if (c.list) this.fillChapterList(view);
  },
  /* The line at the top of the view, in either mode (both modes report their scroll as a line). */
  chapterTopLine(view) {
    try {
      const m = view.currentMode;
      if (m && typeof m.getScroll === "function") {
        const s = m.getScroll();
        if (Number.isFinite(s)) return Math.floor(s) + 1;
      }
    } catch (e) {
    }
    return 0;
  },
  markChapter(view) {
    const c = this.chapterRails.get(view);
    if (!c) return;
    const at = Math.max(0, chapterAt(c.headings, this.chapterTopLine(view)));
    if (at === c.current) return;
    c.current = at;
    for (const t of c.rail.children) t.classList.toggle("is-current", Number(t.getAttribute("data-i")) === at);
    if (c.list) for (const r of c.list.querySelectorAll(".icor-ch-row")) {
      const cur = Number(r.getAttribute("data-i")) === at;
      r.classList.toggle("is-current", cur);
      if (cur) r.setAttribute("aria-current", "location");
      else r.removeAttribute("aria-current");
    }
  },
  openChapterList(view, keys, fromButton) {
    const c = this.chapterRails.get(view) || (this.drawChapters(view, chapterHeadings(this.app.metadataCache.getFileCache(view.file))), this.chapterRails.get(view));
    if (!c) return;
    if (c.list) {
      if (keys) {
        c.keys = true;
        c.list.addClass("has-keys");
        this.focusChapterRow(view, c.current);
      }
      return;
    }
    const sheet = !!(Platform && Platform.isMobile) || !!fromButton && !!(Platform && Platform.isPhone);
    const list = c.list = view.contentEl.createDiv({ cls: `icor-ch-list${sheet ? " is-sheet" : ""}${fromButton && !sheet ? " is-top" : ""}`, attr: { role: "listbox", "aria-label": "Headings" } });
    c.keys = !!keys;
    if (keys) list.addClass("has-keys");
    if (!fromButton && !sheet) list.style.left = c.rail.style.left || "8px";
    list.addEventListener("pointerenter", () => c.enter && c.enter());
    list.addEventListener("pointerleave", () => {
      if (!c.keys && c.leave) c.leave();
    });
    list.addEventListener("keydown", (e) => this.chapterKey(view, e));
    list.addEventListener("focusout", (e) => {
      if (c.keys && c.list && !(e.relatedTarget && c.list.contains(e.relatedTarget))) window.setTimeout(() => {
        if (c.list && !c.list.contains(document.activeElement)) this.closeChapterList(view);
      }, 0);
    });
    this.fillChapterList(view);
    if (sheet || fromButton || keys) {
      const away = (e) => {
        if (c.list && !c.list.contains(e.target) && !(c.button && c.button.contains(e.target))) this.closeChapterList(view);
      };
      window.setTimeout(() => document.addEventListener("pointerdown", away, true), 0);
      c.away = away;
    }
    if (keys || sheet || fromButton) this.focusChapterRow(view, c.current);
  },
  fillChapterList(view) {
    const c = this.chapterRails.get(view);
    if (!c || !c.list) return;
    const list = c.list;
    list.empty();
    const rows = list.createDiv({ cls: "icor-ch-rows" });
    c.headings.forEach((h, i) => {
      const r = rows.createDiv({ cls: `icor-ch-row d${h.depth}${i === c.current ? " is-current" : ""}`, attr: { role: "option", tabindex: "-1", "data-i": String(i), "aria-selected": "false" } });
      if (i === c.current) r.setAttribute("aria-current", "location");
      r.createSpan({ cls: "icor-ch-tick" });
      r.createSpan({ cls: "icor-ch-text", text: h.text });
      r.setAttribute("title", h.text);
      r.addEventListener("click", () => this.jumpToChapter(view, i));
    });
    const keys = list.createDiv({ cls: "icor-ch-keys", attr: { "aria-hidden": "true" } });
    for (const [caps, word] of [[["↑", "↓"], "move"], [["↵"], "jump"], [["esc"], "back"]]) {
      const s = keys.createSpan();
      for (const k of caps) s.createSpan({ cls: "ik-key", text: k });
      s.appendText(word);
    }
    const cur = rows.querySelector(".is-current");
    if (cur && typeof cur.scrollIntoView === "function") cur.scrollIntoView({ block: "center" });
  },
  focusChapterRow(view, i) {
    const c = this.chapterRails.get(view);
    if (!c || !c.list) return;
    const rows = [...c.list.querySelectorAll(".icor-ch-row")];
    const r = rows[Math.max(0, Math.min(rows.length - 1, i))];
    if (!r) return;
    for (const x of rows) {
      x.setAttribute("tabindex", x === r ? "0" : "-1");
      x.setAttribute("aria-selected", String(x === r));
    }
    r.focus();
    c.focusAt = Number(r.getAttribute("data-i"));
  },
  chapterKey(view, e) {
    const c = this.chapterRails.get(view);
    if (!c) return;
    const n = c.headings.length;
    const at = Number.isFinite(c.focusAt) ? c.focusAt : Math.max(0, c.current);
    const stop = () => {
      e.preventDefault();
      e.stopPropagation();
    };
    if (e.key === "ArrowDown") {
      stop();
      this.focusChapterRow(view, Math.min(n - 1, at + 1));
    } else if (e.key === "ArrowUp") {
      stop();
      this.focusChapterRow(view, Math.max(0, at - 1));
    } else if (e.key === "Home") {
      stop();
      this.focusChapterRow(view, 0);
    } else if (e.key === "End") {
      stop();
      this.focusChapterRow(view, n - 1);
    } else if (e.key === "Enter") {
      stop();
      this.jumpToChapter(view, at);
    } else if (e.key === "Escape") {
      stop();
      this.closeChapterList(view, true);
    } else if (e.key.length === 1 && /\S/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const to = navLetter(c.headings.map((h) => ({ label: h.text })), at, e.key);
      if (to >= 0) {
        stop();
        this.focusChapterRow(view, to);
      }
    }
  },
  closeChapterList(view, refocus) {
    const c = this.chapterRails.get(view);
    if (!c || !c.list) return;
    c.list.remove();
    c.list = null;
    c.keys = false;
    c.focusAt = void 0;
    if (c.away) {
      document.removeEventListener("pointerdown", c.away, true);
      c.away = null;
    }
    if (refocus) this.focusNote(view);
  },
  focusNote(view) {
    const ws = this.app.workspace;
    if (view.leaf && typeof ws.setActiveLeaf === "function") ws.setActiveLeaf(view.leaf, { focus: true });
    if (view.editor && typeof view.editor.focus === "function" && (typeof view.getMode !== "function" || view.getMode() === "source")) view.editor.focus();
  },
  /* A heading to the top of the view, in either mode. */
  jumpToChapter(view, i) {
    const c = this.chapterRails.get(view);
    const h = c && c.headings[i];
    if (!h) return;
    const keys = c.keys;
    this.closeChapterList(view, false);
    try {
      const cm = view.editor && view.editor.cm;
      const source = typeof view.getMode !== "function" || view.getMode() === "source";
      if (source && cm && cm.state && cm.constructor && typeof cm.constructor.scrollIntoView === "function") {
        const pos = cm.state.doc.line(Math.min(cm.state.doc.lines, h.line + 1)).from;
        cm.dispatch({ effects: cm.constructor.scrollIntoView(pos, { y: "start", yMargin: 24 }) });
      } else if (view.currentMode && typeof view.currentMode.applyScroll === "function") view.currentMode.applyScroll(h.line);
      else if (typeof view.setEphemeralState === "function") view.setEphemeralState({ line: h.line });
    } catch (e) {
    }
    if (keys) this.focusNote(view);
    window.setTimeout(() => this.markChapter(view), 50);
  },
  stopChapters() {
    for (const view of [...this.chapterRails ? this.chapterRails.keys() : []]) this.dropChapters(view);
  }
};

// src/write.js
var WRITE_CLASS = "icor-write";
var WRITE_LEAF_CLASS = "is-icor-write";
var WRITE_MOBILE_CLASS = "icor-write-mobile";
var WRITE_NEW = "write-new";
var WRITE_THIS = "write-this";
var OBJECTS_NEW_NOTE = "icor-for-life-objects:new-untyped-note";
var OBJECTS_NEW_NOTE_OLD = "icor-for-life-objects:new-note";
var WRITE_HINT_AFTER = 2e3;
var WRITE_TITLE_MAX = 60;
var WRITE_SETTLE = 1500;
var WRITE_FALLBACK = /^\d{4}-\d{2}-\d{2} \d{4} Note(?: \d+)?$/;
var WRITE_BUSY = ".document-search-container, .menu, .suggestion-container, .modal-container, .cm-tooltip-autocomplete, .iio-menu, .ik-picker, .ik-menu, .popover.hover-popover";
function writeBody(text) {
  const s = String(text == null ? "" : text);
  const m = /^---\r?\n(?:[\s\S]*?\r?\n)?---[ \t]*(?:\r?\n|$)/.exec(s);
  return m ? s.slice(m[0].length) : s;
}
function writeIsEmpty(text) {
  return !writeBody(text).trim();
}
function writeTypeOf(text) {
  const s = String(text == null ? "" : text);
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(s);
  if (!m) return "";
  const lines = m[1].split(/\r?\n/);
  const i = lines.findIndex((l) => /^type[ \t]*:/.test(l));
  if (i < 0) return "";
  let v = lines[i].replace(/^type[ \t]*:/, "").trim().replace(/^["']|["']$/g, "").trim();
  if (v === "[]" || v === "~" || v === "null") v = "";
  if (!v) {
    const item = /^[ \t]+-[ \t]*(.+)$/.exec(lines[i + 1] || "");
    if (item) v = item[1].replace(/^["']|["']$/g, "").trim();
  }
  return v;
}
function writeIsTemporary(basename) {
  const b = String(basename || "");
  return WRITE_FALLBACK.test(b) || typeof IcorKit.isTemporaryName === "function" && IcorKit.isTemporaryName(b);
}
function writeFallbackName(d) {
  const p = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}${p(d.getMinutes())} Note`;
}
function writeTitleOf(text, max = WRITE_TITLE_MAX) {
  const safe = typeof IcorKit.safeName === "function" ? IcorKit.safeName : (t) => String(t).replace(/[[\]#^|\\/:*?"<>]/g, " ").replace(/\s+/g, " ").trim().replace(/^[.\s]+|[.\s]+$/g, "");
  let fence = false, comment = false;
  for (const raw of writeBody(text).split(/\r?\n/)) {
    let s = raw.trim();
    if (/^(```|~~~)/.test(s)) {
      fence = !fence;
      continue;
    }
    if (fence) continue;
    if (comment) {
      if (s.includes("%%")) comment = false;
      continue;
    }
    if (/^%%/.test(s)) {
      if (!/^%%.*%%$/.test(s) || s === "%%") comment = true;
      continue;
    }
    if (!s || /^(?:---+|\*\*\*+|___+)$/.test(s) || /^(?:!\[\[[^\]]*\]\]\s*)+$/.test(s) || /^!\[[^\]]*\]\([^)]*\)$/.test(s)) continue;
    s = s.replace(/^(?:>\s*)+/, "").replace(/^#{1,6}\s+/, "").replace(/^(?:[-*+]|\d+[.)])\s+/, "").replace(/^\[[ xX/-]\]\s+/, "");
    s = s.replace(/!?\[\[([^\]|]*)\|([^\]]*)\]\]/g, "$2").replace(/!?\[\[([^\]]*)\]\]/g, (m0, t) => t.split("#")[0]);
    s = s.replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/<[^>]+>/g, " ").replace(/(\*\*|__|~~|==|`)/g, "").replace(/(^|\s)[*_](?=\S)|(?<=\S)[*_](?=\s|$)/g, "$1");
    s = s.replace(/(^|\s)#(?=[^\s#])/g, "$1");
    s = safe(s);
    if (!s || !/[\p{L}\p{N}]/u.test(s)) continue;
    if (Array.from(s).length > max) {
      const cut = Array.from(s).slice(0, max).join("");
      const sp = cut.lastIndexOf(" ");
      s = sp >= Math.floor(max / 2) ? cut.slice(0, sp) : cut;
    }
    s = s.replace(/[\s,;:.\-–—]+$/, "");
    s = safe(s);
    if (s) return s;
  }
  return "";
}
function writeUniqueName(base, taken) {
  if (!taken(base)) return base;
  for (let n = 2; ; n++) if (!taken(`${base} ${n}`)) return `${base} ${n}`;
}
function writeLeavePlan({ text, existed, basename }) {
  if (writeIsEmpty(text)) return existed ? { do: "keep", why: "empty, but it was there before" } : { do: "trash" };
  if (!writeTypeOf(text) && writeIsTemporary(basename)) {
    const title = writeTitleOf(text);
    if (title && title !== basename) return { do: "rename", title };
  }
  return { do: "keep" };
}
function writeMachine() {
  let state = "off";
  return {
    get state() {
      return state;
    },
    enter() {
      if (state !== "off") return false;
      state = "entering";
      return true;
    },
    entered() {
      if (state !== "entering") return false;
      state = "on";
      return true;
    },
    leave() {
      if (state !== "on" && state !== "entering") return false;
      state = "leaving";
      return true;
    },
    left() {
      if (state !== "leaving") return false;
      state = "off";
      return true;
    },
    /* a failed entry falls back to off */
    reset() {
      state = "off";
    }
  };
}
function writeChromeSnapshot(ws) {
  const side = (sp) => sp && typeof sp.collapsed === "boolean" ? sp.collapsed : null;
  return { left: side(ws && ws.leftSplit), right: side(ws && ws.rightSplit) };
}
function writeChromeRestore(ws, snap) {
  const moved = [];
  if (!ws || !snap) return moved;
  for (const side of ["left", "right"]) {
    const sp = side === "left" ? ws.leftSplit : ws.rightSplit;
    const want = snap[side];
    if (!sp || typeof want !== "boolean" || !!sp.collapsed === want) continue;
    if (want && typeof sp.collapse === "function") {
      sp.collapse();
      moved.push(`${side}:fold`);
    } else if (!want && typeof sp.expand === "function") {
      sp.expand();
      moved.push(`${side}:open`);
    }
  }
  return moved;
}
function writeHint({ hidden = false, after = WRITE_HINT_AFTER, setTimeout: st, clearTimeout: ct, show, hide }) {
  let timer = 0, typed = false, shown = false;
  const arm = () => {
    ct(timer);
    if (hidden || typed) return;
    timer = st(() => {
      if (!typed && !hidden) {
        shown = true;
        show();
      }
    }, after);
  };
  arm();
  return {
    get shown() {
      return shown;
    },
    get typed() {
      return typed;
    },
    /* a key went down: the hint goes, and waits another 2 s */
    key() {
      if (shown) {
        shown = false;
        hide();
      }
      arm();
    },
    /* the note changed: gone for good */
    typedNow() {
      typed = true;
      ct(timer);
      if (shown) {
        shown = false;
        hide();
      }
    },
    stop() {
      ct(timer);
      if (shown) {
        shown = false;
        hide();
      }
    }
  };
}
function writeBrowserWindow(win, mainWin) {
  let remote = null;
  try {
    const req = typeof window !== "undefined" && window.require;
    const el = typeof req === "function" ? req("electron") : null;
    remote = el && el.remote;
  } catch (e) {
    remote = null;
  }
  if (!remote || typeof remote.getCurrentWindow !== "function") return null;
  try {
    const cur = remote.getCurrentWindow();
    if (!win || win === mainWin) return cur;
    const pid = cur.webContents.getOSProcessId();
    const near = (a, b) => Math.abs(a - b) <= 2;
    const mine = remote.BrowserWindow.getAllWindows().filter((w) => w.id !== cur.id && !w.isDestroyed() && w.webContents.getOSProcessId() === pid);
    const hit = mine.filter((w) => {
      const b = w.getBounds();
      return near(b.x, win.screenX) && near(b.y, win.screenY) && near(b.width, win.outerWidth) && near(b.height, win.outerHeight);
    });
    if (hit.length === 1) return hit[0];
    const focused = mine.filter((w) => w.isFocused());
    if (focused.length === 1 && win.document && win.document.hasFocus()) return focused[0];
  } catch (e) {
  }
  return null;
}
var WRITE_METHODS = {
  /* onload: the two commands, the setting's default, and Write off when the plugin unloads. */
  startWrite() {
    this.writeSm = writeMachine();
    this.writeSession = null;
    this.addCommand({
      id: WRITE_NEW,
      name: "Write: new note in full screen",
      icon: "pen-line",
      callback: () => {
        if (this.writeSession) void this.writeLeave();
        else void this.writeNew();
      }
    });
    this.addCommand({
      id: WRITE_THIS,
      name: "Write: this note in full screen",
      icon: "maximize-2",
      checkCallback: (checking) => {
        if (this.writeSession) {
          if (!checking) void this.writeLeave();
          return true;
        }
        const leaf = this.writeLeafInFront();
        if (!leaf) return false;
        if (!checking) void this.writeEnter(leaf, { existed: true });
        return true;
      }
    });
    if (typeof this.register === "function") this.register(() => {
      this.writeUnloaded = true;
      if (this.writeSession) void this.writeLeave({ unloading: true });
      window.clearTimeout(this.writeSettleTimer);
      this.narrowHold = false;
    });
  },
  /* The note in front, when it is a note (a markdown view with a file). */
  writeLeafInFront() {
    const ws = this.app.workspace;
    const view = ws && typeof ws.getActiveViewOfType === "function" && MarkdownView ? ws.getActiveViewOfType(MarkdownView) : null;
    const leaf = view && view.leaf;
    return leaf && view.file && this.writeLeafInMain(leaf) ? leaf : null;
  },
  /* A leaf in the main area or a pop-out; a note in a sidebar would be hidden with the sidebar. */
  writeLeafInMain(leaf) {
    const ws = this.app.workspace;
    const root = leaf && typeof leaf.getRoot === "function" ? leaf.getRoot() : null;
    return !root || root !== ws.leftSplit && root !== ws.rightSplit;
  },
  /* A new untyped note in the Inbox, then Write on it. Objects' own New note when Objects is on (its temporary name,
     its "Type · Choose…"); else an empty `00 Inbox/<YYYY-MM-DD HHmm> Note.md`. No dialog either way. */
  async writeNew() {
    if (this.writeMaking) return null;
    this.writeMaking = true;
    try {
      await this.writeLeft();
      if (this.writeSm && this.writeSm.state !== "off") return null;
      return await this.writeMakeNote();
    } finally {
      this.writeMaking = false;
    }
  },
  async writeMakeNote() {
    const ws = this.app.workspace;
    const before = typeof ws.getMostRecentLeaf === "function" && ws.getMostRecentLeaf() || ws.activeLeaf || null;
    const emptyBefore = !!(before && before.view && typeof before.view.getViewType === "function" && before.view.getViewType() === "empty");
    const run = this.writeObjectsNewNote();
    let file = null;
    if (run) {
      file = await new Promise((resolve) => {
        let done = false;
        const finish = (f) => {
          if (done) return;
          done = true;
          this.app.vault.offref(ref);
          window.clearTimeout(t);
          resolve(f);
        };
        const ref = this.app.vault.on("create", (f) => {
          if (f && f.extension === "md") finish(f);
        });
        const t = window.setTimeout(() => finish(null), 4e3);
        try {
          if (run() === false) finish(null);
        } catch (e) {
          finish(null);
        }
      });
      for (let i = 0; file && i < 40 && !this.writeUnloaded; i++) {
        const leaf2 = this.writeLeafOf(file);
        if (leaf2) return this.writeEnter(leaf2, { existed: false, created: true, prevLeaf: before, ownLeaf: leaf2 !== before });
        await new Promise((r) => window.setTimeout(r, 50));
      }
      if (file) return null;
    }
    const inbox = (this.navFolders && this.navFolders() || {}).inbox || "00 Inbox";
    if (!this.app.vault.getAbstractFileByPath(inbox)) await this.app.vault.createFolder(inbox).catch(() => {
    });
    const names = new Set(this.app.vault.getMarkdownFiles().map((f) => f.basename.toLowerCase()));
    const name = writeUniqueName(writeFallbackName(/* @__PURE__ */ new Date()), (n) => names.has(n.toLowerCase()) || !!this.app.vault.getAbstractFileByPath(`${inbox}/${n}.md`));
    file = await this.app.vault.create(`${inbox}/${name}.md`, "");
    const leaf = emptyBefore ? before : ws.getLeaf("tab");
    await leaf.openFile(file, { active: true, state: { mode: "source" } });
    return this.writeEnter(leaf, { existed: false, created: true, prevLeaf: before, ownLeaf: leaf !== before });
  },
  /* ICOR Objects' "New note (choose its type later)", or null. Its own newNote() first: in Objects 1.22.x the command
     id new-note is also the per-type "New note" (type note), registered later, so the id alone can make a typed note;
     the command only while its name still says "choose its type later". */
  writeObjectsNewNote() {
    if (!this.pluginOn("icor-for-life-objects")) return null;
    const objects = this.app.plugins.plugins["icor-for-life-objects"];
    if (objects && typeof objects.newNote === "function") return () => {
      void objects.newNote("auto").catch(() => {
      });
    };
    const cmds = this.app.commands;
    for (const id of [OBJECTS_NEW_NOTE, OBJECTS_NEW_NOTE_OLD]) {
      const c = cmds && cmds.commands && cmds.commands[id];
      if (c && /type later/i.test(String(c.name || ""))) return () => this.runCommand(id);
    }
    return null;
  },
  /* The leaf that shows a file (stops at the first: iterateAllLeaves stops on a truthy return). */
  writeLeafOf(file) {
    let hit = null;
    this.app.workspace.iterateAllLeaves((l) => {
      if (!hit && l.view && l.view.file && l.view.file.path === file.path) hit = l;
    });
    return hit;
  },
  /* Resolves once a leave under way is done (at once when none is). */
  async writeLeft() {
    if (this.writeSm && this.writeSm.state === "leaving" && this.writeLeaving) {
      try {
        await this.writeLeaving;
      } catch (e) {
      }
    }
  },
  async writeEnter(leaf, o = {}) {
    if (this.writeSm && this.writeSm.state === "leaving") await this.writeLeft();
    if (!leaf || !leaf.view || !leaf.view.file || typeof leaf.view.getViewType === "function" && leaf.view.getViewType() !== "markdown" || !this.writeLeafInMain(leaf)) return false;
    if (this.writeUnloaded || !this.writeSm.enter()) return false;
    const ws = this.app.workspace;
    const view = leaf.view;
    const root = leaf.containerEl;
    const doc = root && root.ownerDocument || document;
    const win = doc.defaultView || window;
    const s = this.writeSession = {
      leaf,
      path: view.file.path,
      doc,
      win,
      existed: o.existed !== false,
      prevLeaf: o.prevLeaf || null,
      ownLeaf: !!o.ownLeaf,
      main: doc === document,
      off: [],
      hint: null,
      hintEl: null,
      bw: null,
      wasFull: false,
      wentFull: false,
      htmlFs: false,
      wasPreview: false,
      timers: []
    };
    const stale = () => this.writeSession !== s || this.writeSm.state !== "entering";
    try {
      s.snap = s.main ? writeChromeSnapshot(ws) : null;
      this.narrowHold = true;
      window.clearTimeout(this.writeSettleTimer);
      if (typeof view.getMode === "function" && view.getMode() === "preview") {
        s.wasPreview = true;
        const st = leaf.getViewState();
        await leaf.setViewState(Object.assign({}, st, { state: Object.assign({}, st.state, { mode: "source" }) }));
        if (stale()) return false;
      }
      doc.body.classList.add(WRITE_CLASS);
      if (Platform && Platform.isMobile) doc.body.classList.add(WRITE_MOBILE_CLASS);
      root.classList.add(WRITE_LEAF_CLASS);
      ws.setActiveLeaf(leaf, { focus: true });
      this.writeFullScreen(s, true);
      this.writeWire(s);
      this.writeFocusText(s, !!o.created);
      this.writeSm.entered();
      return true;
    } catch (e) {
      console.error("ICOR Interface: Write could not start", e);
      if (this.writeSession === s) {
        this.writeSm.leave();
        await this.writeLeave({ failed: true });
      }
      return false;
    }
  },
  /* Esc, the hint, the mobile Done, and what ends Write by itself (the note closed, another note in front). */
  writeWire(s) {
    const { doc, win, leaf } = s;
    const root = leaf.containerEl;
    const on = (el2, ev, fn, opt) => {
      el2.addEventListener(ev, fn, opt);
      s.off.push(() => el2.removeEventListener(ev, fn, opt));
    };
    const vim = () => {
      try {
        return !!this.app.vault.getConfig("vimMode");
      } catch (e) {
        return false;
      }
    };
    on(win, "keydown", (e) => {
      if (!this.writeSession || this.writeSession !== s) return;
      if (e.key !== "Escape") {
        if (!["Shift", "Control", "Alt", "Meta"].includes(e.key) && s.hint) s.hint.key();
        if (this.writeInTitle(s, e.target)) {
          const ed2 = leaf.view && leaf.view.editor;
          e.preventDefault();
          e.stopImmediatePropagation();
          if (ed2) {
            ed2.focus();
            if (writeIsEmpty(ed2.getValue())) ed2.setCursor({ line: ed2.lastLine(), ch: ed2.getLine(ed2.lastLine()).length });
            if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) ed2.replaceSelection(e.key);
            else if (e.key === "Enter") ed2.replaceSelection("\n");
          }
        }
        return;
      }
      if (e.isComposing || vim() || this.writeBusy(doc)) return;
      const ed = leaf.view && leaf.view.editor;
      try {
        if (ed && typeof ed.listSelections === "function" && ed.listSelections().length > 1) return;
      } catch (x) {
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      void this.writeLeave();
    }, true);
    const C = INTERFACE_COPY.write;
    const el = s.hintEl = doc.createElement("div");
    el.className = "icor-write-hint";
    el.setAttribute("aria-hidden", "true");
    const key = (t) => {
      const k = doc.createElement("span");
      k.className = "ik-key ik-key--quiet";
      k.textContent = t;
      return k;
    };
    el.append(key("esc"), doc.createTextNode(` ${C.hintLeave} · ${C.hintType} `), key("#"), doc.createTextNode(` ${C.hintObject}`));
    root.appendChild(el);
    s.hint = writeHint({
      hidden: !!this.settings.writeHideHint,
      setTimeout: (f, ms) => win.setTimeout(f, ms),
      clearTimeout: (t) => win.clearTimeout(t),
      show: () => el.classList.add("is-shown"),
      hide: () => el.classList.remove("is-shown")
    });
    on(root, "input", () => s.hint && s.hint.typedNow(), true);
    on(root, "focusin", (e) => {
      if (!this.writeInTitle(s, e.target)) return;
      s.timers.push(win.setTimeout(() => {
        if (this.writeSession === s && leaf.view && leaf.view.editor) leaf.view.editor.focus();
      }, 0));
    }, true);
    this.writeRef(s, this.app.workspace.on("editor-change", (ed, info) => {
      if (info && info.file && info.file.path === s.path && s.hint) s.hint.typedNow();
    }));
    if (Platform && Platform.isMobile) {
      const b = doc.createElement("button");
      b.className = "icor-write-done clickable-icon";
      b.setAttribute("aria-label", C.done);
      b.textContent = C.done;
      b.addEventListener("click", () => void this.writeLeave());
      root.appendChild(b);
      s.off.push(() => b.remove());
    }
    this.writeRef(s, this.app.vault.on("rename", (f, old) => {
      if (old === s.path) s.path = f.path;
    }), this.app.vault);
    const check = () => {
      if (this.writeSession !== s || this.writeSm.state !== "on") return;
      const gone = !root.isConnected || !leaf.view || !leaf.view.file || leaf.view.file.path !== s.path;
      const front = this.app.workspace.activeLeaf;
      if (gone || front && front !== leaf) void this.writeLeave();
    };
    this.writeRef(s, this.app.workspace.on("layout-change", () => win.setTimeout(check, 0)));
    this.writeRef(s, this.app.workspace.on("active-leaf-change", () => win.setTimeout(check, 0)));
  },
  /* The note's title (Obsidian's inline title or the header's), hidden in Write. */
  writeInTitle(s, t) {
    return !!(t && typeof t.closest === "function" && t.closest(".inline-title, .view-header-title") && s.leaf.containerEl.contains(t));
  },
  writeRef(s, ref, src) {
    const from = src || this.app.workspace;
    s.off.push(() => {
      try {
        from.offref(ref);
      } catch (e) {
      }
    });
  },
  /* A menu, a suggester or a dialog is open in this window: its Esc is its own. */
  writeBusy(doc) {
    for (const el of doc.querySelectorAll(WRITE_BUSY)) {
      if (el.closest(".icor-write-hint")) continue;
      if (el.getClientRects().length && getComputedStyle(el).visibility !== "hidden") return true;
    }
    return false;
  },
  /* The cursor in the text: a new note at its first body line, a note that was there where its cursor was. ICOR
     Objects puts it in the (hidden) title of a note it made, and takes it back there for 400 ms while nothing is
     typed: taken back once more after that. */
  writeFocusText(s, created) {
    const go = () => {
      if (this.writeSession !== s) return;
      const ed = s.leaf.view && s.leaf.view.editor;
      if (!ed) return;
      const a = s.doc.activeElement;
      const inText = a && typeof a.closest === "function" && a.closest(".cm-content") && s.leaf.containerEl.contains(a);
      if (inText && !created) return;
      ed.focus();
      if (created && writeIsEmpty(ed.getValue())) ed.setCursor({ line: ed.lastLine(), ch: ed.getLine(ed.lastLine()).length });
    };
    go();
    for (const ms of [80, 250, 520, 800]) s.timers.push(s.win.setTimeout(go, ms));
  },
  /* The note's window full screen, or back as it was. */
  writeFullScreen(s, on) {
    if (!Platform || !Platform.isDesktopApp) return;
    try {
      if (on) {
        s.bw = writeBrowserWindow(s.win, window);
        if (s.bw) {
          s.wasFull = !!s.bw.isFullScreen();
          if (!s.wasFull) {
            s.bw.setFullScreen(true);
            s.wentFull = true;
            s.timers.push(s.win.setTimeout(() => {
              try {
                if (this.writeSession === s && s.wentFull && !s.bw.isDestroyed() && !s.bw.isFullScreen()) s.bw.setFullScreen(true);
              } catch (e) {
              }
            }, 900));
          }
          return;
        }
        const de = s.doc.documentElement;
        if (!s.doc.fullscreenElement && de && typeof de.requestFullscreen === "function") {
          s.htmlFs = true;
          const p = de.requestFullscreen();
          if (p && p.catch) p.catch(() => {
            s.htmlFs = false;
          });
        }
        return;
      }
      if (s.bw) {
        if (s.wentFull && !s.bw.isDestroyed()) s.bw.setFullScreen(false);
        s.wentFull = false;
        return;
      }
      if (s.htmlFs && s.doc.fullscreenElement && typeof s.doc.exitFullscreen === "function") void s.doc.exitFullscreen().catch(() => {
      });
    } catch (e) {
    }
  },
  /* Out of Write: the chrome and the window back, then the note: trashed when empty and Write made it, named from its
     first line when it has words, no type and a temporary name, else as it is. */
  writeLeave(o = {}) {
    const s = this.writeSession;
    if (!s) return Promise.resolve();
    if (!o.failed && !this.writeSm.leave()) return Promise.resolve();
    const p = this.writeLeaving = this.writeLeaveNow(s, o);
    return p.finally(() => {
      if (this.writeLeaving === p) this.writeLeaving = null;
    });
  },
  async writeLeaveNow(s, o) {
    for (const f of s.off.splice(0)) {
      try {
        f();
      } catch (e) {
      }
    }
    for (const t of s.timers.splice(0)) s.win.clearTimeout(t);
    if (s.hint) s.hint.stop();
    if (s.hintEl) s.hintEl.remove();
    s.doc.body.classList.remove(WRITE_CLASS, WRITE_MOBILE_CLASS);
    if (s.leaf.containerEl) s.leaf.containerEl.classList.remove(WRITE_LEAF_CLASS);
    this.writeFullScreen(s, false);
    this.writeSession = null;
    try {
      if (!o.unloading) await this.writeSettleNote(s);
    } catch (e) {
      console.error("ICOR Interface: leaving Write", e);
    } finally {
      this.writeSm.left();
      window.clearTimeout(this.writeSettleTimer);
      const settle = () => {
        this.narrowHold = false;
        this.narrowLastW = window.innerWidth;
        if (s.snap) writeChromeRestore(this.app.workspace, s.snap);
      };
      if (o.unloading) settle();
      else this.writeSettleTimer = window.setTimeout(settle, WRITE_SETTLE);
    }
  },
  async writeSettleNote(s) {
    const vault = this.app.vault;
    const leaf = s.leaf;
    const view = leaf && leaf.view;
    const showing = !!(view && view.file && view.file.path === s.path);
    if (showing && typeof view.save === "function") await view.save();
    const file = vault.getAbstractFileByPath(s.path);
    if (!file || !file.extension) return;
    const text = await vault.read(file);
    const plan = writeLeavePlan({ text, existed: s.existed, basename: file.basename });
    if (plan.do === "trash") {
      if (showing && leaf.containerEl && leaf.containerEl.isConnected) {
        if (s.ownLeaf) leaf.detach();
        else await leaf.setViewState({ type: "empty" });
      }
      const now = vault.getAbstractFileByPath(s.path);
      if (now && writeIsEmpty(await vault.read(now))) await this.app.fileManager.trashFile(now);
      const back = s.prevLeaf;
      if (showing && back && back !== leaf && back.containerEl && back.containerEl.isConnected) this.app.workspace.setActiveLeaf(back, { focus: true });
      return;
    }
    if (plan.do === "rename") {
      const folder = file.parent && file.parent.path && file.parent.path !== "/" ? file.parent.path : "";
      const names = new Set(vault.getMarkdownFiles().filter((f) => f.path !== file.path).map((f) => f.basename.toLowerCase()));
      const name = writeUniqueName(plan.title, (n) => names.has(n.toLowerCase()));
      await this.app.fileManager.renameFile(file, `${folder ? `${folder}/` : ""}${name}.md`);
    }
    if (showing && leaf.containerEl && leaf.containerEl.isConnected) {
      if (s.wasPreview && typeof leaf.getViewState === "function") {
        const st = leaf.getViewState();
        await leaf.setViewState(Object.assign({}, st, { state: Object.assign({}, st.state, { mode: "preview" }) }));
      }
      this.app.workspace.setActiveLeaf(leaf, { focus: true });
      const ed = leaf.view && leaf.view.editor;
      if (ed && !s.wasPreview) ed.focus();
      const objects = this.app.plugins && this.app.plugins.plugins && this.app.plugins.plugins["icor-for-life-objects"];
      try {
        if (objects && objects.typeBadges && typeof objects.typeBadges.drawAll === "function") window.setTimeout(() => objects.typeBadges.drawAll(), 60);
      } catch (e) {
      }
    }
  }
};

// src/marks.js
var MARKS_COMMAND = "show-formatting-marks";
var INLINE_KINDS = ["strong", "em", "highlight", "strikethrough"];
var LEAVE = ["hmd-codeblock", "formatting-code-block", "hmd-frontmatter", "footref", "hmd-footnote", "hmd-barelink", "math", "comment"];
function markTokens(tokens) {
  const out = [];
  let embed = false;
  let wiki = null;
  let url = null;
  for (const t of tokens || []) {
    const c = new Set(String(t.name || "").split("_"));
    const lastWiki = wiki, lastUrl = url;
    wiki = null;
    url = null;
    if (LEAVE.some((k) => c.has(k))) continue;
    if (lastUrl && (c.has("formatting-link-string") || c.has("url"))) {
      lastUrl.to = t.to;
      if (!(c.has("formatting-link-string") && t.text === ")")) url = lastUrl;
      continue;
    }
    if (c.has("formatting-link-start")) {
      embed = c.has("formatting-embed");
      if (!embed) {
        wiki = { from: t.from, to: t.to, kind: "link", open: true, close: false };
        out.push(wiki);
      }
      continue;
    }
    if (c.has("formatting-link-end")) {
      if (!embed) out.push({ from: t.from, to: t.to, kind: "link", open: false, close: true });
      embed = false;
      continue;
    }
    if (lastWiki && (c.has("link-has-alias") || c.has("link-alias-pipe"))) {
      lastWiki.to = t.to;
      wiki = lastWiki;
      continue;
    }
    if (c.has("formatting-link") && c.has("link") && !embed) {
      if (t.text === "[") out.push({ from: t.from, to: t.to, kind: "mdlink", open: true, close: false });
      else if (t.text === "]") {
        url = { from: t.from, to: t.to, kind: "mdlink", open: false, close: true };
        out.push(url);
      }
      continue;
    }
    const kinds = INLINE_KINDS.filter((k) => c.has(`formatting-${k}`));
    if (c.has("formatting-code") && c.has("inline-code")) kinds.push("code");
    if (!kinds.length) continue;
    const end = kinds.some((k) => c.has(`formatting-${k}-end`));
    out.push({ from: t.from, to: t.to, kind: kinds.join("+"), open: !end, close: end });
  }
  return out.filter((m) => m.to > m.from);
}
function hiddenRanges(marks) {
  const out = [];
  for (const m of [...marks || []].sort((a, b) => a.from - b.from)) {
    const last = out[out.length - 1];
    if (last && m.from <= last.to) last.to = Math.max(last.to, m.to);
    else out.push({ from: m.from, to: m.to });
  }
  return out;
}
function visibleRuns(ranges, heads) {
  return (ranges || []).filter((r) => !(heads || []).some((h) => h > r.from && h < r.to));
}
function hopFrom(ranges, pos, forward) {
  for (const r of ranges || []) {
    if (forward && r.from === pos && r.to > pos) return r.to;
    if (!forward && r.to === pos && r.from < pos) return r.from;
  }
  return pos;
}
function emptyPair(marks, from, to) {
  let a = from, b = to;
  for (; ; ) {
    const L = (marks || []).find((m) => m.open && m.to === a);
    const R = (marks || []).find((m) => m.close && m.from === b);
    if (!L || !R || L.kind !== R.kind) break;
    a = L.from;
    b = R.to;
  }
  return a === from && b === to ? null : [a, b];
}
function tokensIn(syntaxTree, state, from, to) {
  const out = [];
  syntaxTree(state).iterate({
    from,
    to,
    enter: (n) => {
      if (n.from >= n.to || n.name === "Document" || n.name.startsWith("HyperMD-")) return;
      out.push({ from: n.from, to: n.to, name: n.name, text: n.to - n.from <= 2 ? state.sliceDoc(n.from, n.to) : "" });
    }
  });
  return out;
}
function formattingMarksExtension(plugin, cm) {
  const { ViewPlugin, Decoration, keymap } = cm.view;
  const { Prec, RangeSetBuilder, EditorSelection, EditorState, StateEffect } = cm.state;
  const { syntaxTree } = cm.language;
  const refresh = StateEffect.define();
  plugin.marksRefreshEffect = refresh;
  plugin.marksEditorOf = (el) => cm.view.EditorView.findFromDOM(el);
  class HiddenMark extends cm.view.WidgetType {
    eq() {
      return true;
    }
    toDOM(view) {
      const el = view.dom.ownerDocument.createElement("span");
      el.className = "icor-hidden-mark";
      return el;
    }
    ignoreEvent() {
      return false;
    }
  }
  const hide = Decoration.replace({ widget: new HiddenMark() });
  const livePreview = (state) => {
    try {
      return !!editorLivePreviewField && state.field(editorLivePreviewField, false) === true;
    } catch {
      return false;
    }
  };
  const pathOf = (state) => {
    let info = null;
    try {
      info = editorInfoField ? state.field(editorInfoField, false) : null;
    } catch {
      info = null;
    }
    const file = info && info.file || plugin.app.workspace.getActiveFile();
    return file ? file.path : "";
  };
  const active = (state) => plugin.settings.hideMarks !== false && livePreview(state) && !plugin.marksShownIn(pathOf(state));
  const lineMarks = (state, from, to) => markTokens(tokensIn(syntaxTree, state, state.doc.lineAt(from).from, state.doc.lineAt(to).to));
  const hider = ViewPlugin.fromClass(class {
    constructor(view) {
      this.on = active(view.state);
      this.decorations = this.build(view);
    }
    update(u) {
      const on = active(u.state);
      const asked = u.transactions.some((tr) => tr.effects.some((e) => e.is(refresh)));
      if ((u.view.composing || u.view.compositionStarted) && !asked) {
        if (u.docChanged) this.decorations = this.decorations.map(u.changes);
        this.stale = true;
        return;
      }
      if (this.stale || on !== this.on || asked || u.docChanged || u.viewportChanged || u.selectionSet || syntaxTree(u.startState) !== syntaxTree(u.state)) {
        this.on = on;
        this.stale = false;
        this.decorations = this.build(u.view);
      }
    }
    build(view) {
      if (!this.on) return Decoration.none;
      const b = new RangeSetBuilder();
      const heads = view.state.selection.ranges.map((r) => r.head);
      let last = -1;
      for (const { from, to } of view.visibleRanges) {
        for (const r of visibleRuns(hiddenRanges(lineMarks(view.state, from, to)), heads)) {
          if (r.from < last) continue;
          b.add(r.from, r.to, hide);
          last = r.to;
        }
      }
      return b.finish();
    }
  }, { decorations: (p) => p.decorations });
  const stepOver = (forward, extend) => (view) => {
    const st = view.state;
    if (!active(st)) return false;
    let moved = false;
    const ranges = st.selection.ranges.map((r) => {
      if (!extend && !r.empty) return r;
      const p = hopFrom(hiddenRanges(lineMarks(st, r.head, r.head)), r.head, forward);
      if (p === r.head) return r;
      moved = true;
      return extend ? EditorSelection.range(r.anchor, p) : EditorSelection.cursor(p);
    });
    if (moved) view.dispatch({ selection: EditorSelection.create(ranges, st.selection.mainIndex) });
    return false;
  };
  const keys = [];
  for (const [k, fwd] of [["ArrowLeft", false], ["ArrowRight", true]]) {
    for (const mod of ["", "Alt-", "Ctrl-"]) {
      keys.push({ key: `${mod}${k}`, run: stepOver(fwd, false) }, { key: `Shift-${mod}${k}`, run: stepOver(fwd, true) });
    }
  }
  for (const [k, fwd] of [["Backspace", false], ["Delete", true]]) {
    for (const mod of ["", "Alt-", "Ctrl-"]) keys.push({ key: `${mod}${k}`, run: stepOver(fwd, false) });
  }
  const pairs = EditorState.transactionFilter.of((tr) => {
    if (!tr.docChanged || !(tr.isUserEvent("delete") || tr.isUserEvent("cut"))) return tr;
    const st = tr.startState;
    if (!active(st)) return tr;
    const extra = [];
    let cursor = null;
    tr.changes.iterChanges((fromA, toA, fromB, toB, inserted) => {
      if (inserted.length || fromA === toA) return;
      const wider = emptyPair(lineMarks(st, fromA, toA), fromA, toA);
      if (!wider) return;
      const a = tr.changes.mapPos(wider[0], -1), b = tr.changes.mapPos(wider[1], 1);
      extra.push({ from: a, to: fromB }, { from: fromB, to: b });
      if (cursor === null) cursor = a;
    });
    if (!extra.length) return tr;
    const spec = { changes: extra.filter((c) => c.to > c.from), sequential: true };
    if (cursor !== null && st.selection.ranges.length === 1) spec.selection = EditorSelection.cursor(cursor);
    return [tr, spec];
  });
  return [hider, Prec.highest(keymap.of(keys)), pairs];
}
var MARKS_METHODS = {
  /* onload: the extension (it reads the setting on every update, so it is registered once) and the command. */
  startMarks() {
    this.marksShown = /* @__PURE__ */ new Set();
    const extension = [];
    if (typeof this.registerEditorExtension === "function") this.registerEditorExtension(extension);
    this.marksReady = codemirror().then((cm) => {
      if (!cm || this.marksUnloaded) return false;
      extension.push(formattingMarksExtension(this, cm));
      if (this.app.workspace && typeof this.app.workspace.updateOptions === "function") this.app.workspace.updateOptions();
      return true;
    });
    if (typeof this.register === "function") this.register(() => {
      this.marksUnloaded = true;
    });
    this.addCommand({
      id: MARKS_COMMAND,
      name: "Show formatting marks",
      icon: "pilcrow",
      checkCallback: (checking) => {
        const view = this.app.workspace.getActiveViewOfType(MarkdownView);
        if (this.settings.hideMarks === false || !view || !view.file) return false;
        if (!checking) this.toggleMarksIn(view.file.path);
        return true;
      }
    });
  },
  marksShownIn(path) {
    return !!(this.marksShown && path && this.marksShown.has(path));
  },
  /* The command: the marks in this note shown, or hidden again. */
  toggleMarksIn(path) {
    const shown = !this.marksShown.has(path);
    if (shown) this.marksShown.add(path);
    else this.marksShown.delete(path);
    this.refreshMarks();
    new Notice(shown ? "Formatting marks shown in this note" : "Formatting marks hidden again", 2e3);
  },
  /* Every open editor draws its marks again (the setting or the command changed), the table cells' own editors too. */
  refreshMarks() {
    const effect = this.marksRefreshEffect, find = this.marksEditorOf;
    if (!effect || !find) return;
    this.app.workspace.iterateAllLeaves((leaf) => {
      if (!(leaf.view instanceof MarkdownView) || !leaf.view.containerEl) return;
      for (const el of Array.from(leaf.view.containerEl.querySelectorAll(".cm-editor"))) {
        const cmView = find(el);
        if (cmView && typeof cmView.dispatch === "function") cmView.dispatch({ effects: effect.of(null) });
      }
    });
  }
};

// src/diagrams.js
var ZOOM_MIN = 0.2;
var ZOOM_MAX = 8;
var DiagramModal = class extends Modal {
  constructor(app, svg) {
    super(app);
    this.srcSvg = svg;
    this.zoom = 1;
    this.pan = { x: 0, y: 0 };
    this.pointers = /* @__PURE__ */ new Map();
    this.pinch = null;
    this.drag = null;
    this.cleanup = [];
  }
  listen(el, type, fn, opts) {
    el.addEventListener(type, fn, opts);
    this.cleanup.push(() => el.removeEventListener(type, fn, opts));
  }
  onOpen() {
    this.containerEl.addClass("icor-diag-container");
    this.modalEl.addClass("icor-diag-modal");
    const c = this.contentEl;
    c.addClass("icor-diag-content");
    this.stage = c.createDiv("icor-diag-stage");
    this.holder = this.stage.createDiv("mermaid icor-diag-holder");
    const svg = this.srcSvg.cloneNode(true);
    const vb = svg.viewBox && svg.viewBox.baseVal;
    const rect = this.srcSvg.getBoundingClientRect();
    this.natW = vb && vb.width || rect.width || 600;
    this.natH = vb && vb.height || rect.height || 400;
    svg.setAttribute("width", String(this.natW));
    svg.setAttribute("height", String(this.natH));
    svg.style.maxWidth = "";
    this.holder.style.width = this.natW + "px";
    this.holder.style.height = this.natH + "px";
    this.holder.appendChild(svg);
    c.createDiv({ cls: "icor-diag-kicker", text: "DIAGRAM" });
    const controls = c.createDiv("icor-diag-controls");
    const btn = (icon, label2, fn) => {
      const b = controls.createEl("button", { cls: "icor-diag-ctl", attr: { "aria-label": label2 } });
      setIcon(b, icon);
      this.listen(b, "click", fn);
    };
    btn("minus", "Zoom out", () => this.zoomBy(1 / 1.3));
    btn("plus", "Zoom in", () => this.zoomBy(1.3));
    btn("rotate-ccw", "Reset view", () => this.fit());
    this.wirePointer();
    this.listen(c, "keydown", (e) => {
      if (e.key === "+" || e.key === "=") this.zoomBy(1.3);
      else if (e.key === "-") this.zoomBy(1 / 1.3);
      else if (e.key === "0") this.fit();
      else if (e.key.startsWith("Arrow")) {
        const step = 60;
        if (e.key === "ArrowLeft") this.pan.x += step;
        if (e.key === "ArrowRight") this.pan.x -= step;
        if (e.key === "ArrowUp") this.pan.y += step;
        if (e.key === "ArrowDown") this.pan.y -= step;
        this.apply();
      } else return;
      e.preventDefault();
    });
    window.requestAnimationFrame(() => this.fit());
  }
  onClose() {
    for (const fn of this.cleanup) fn();
    this.cleanup = [];
    this.contentEl.empty();
  }
  toWorld(px, py) {
    const rect = this.stage.getBoundingClientRect();
    const cx = rect.width / 2 + this.pan.x;
    const cy = rect.height / 2 + this.pan.y;
    return { x: (px - cx) / this.zoom, y: (py - cy) / this.zoom };
  }
  clampZoom(z) {
    return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z));
  }
  zoomBy(factor, px, py) {
    const rect = this.stage.getBoundingClientRect();
    if (px == null) {
      px = rect.width / 2;
      py = rect.height / 2;
    }
    const before = this.toWorld(px, py);
    this.zoom = this.clampZoom(this.zoom * factor);
    const after = this.toWorld(px, py);
    this.pan.x += (after.x - before.x) * this.zoom;
    this.pan.y += (after.y - before.y) * this.zoom;
    this.apply();
  }
  fit() {
    const rect = this.stage.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    this.zoom = this.clampZoom(Math.min(rect.width * 0.92 / this.natW, rect.height * 0.92 / this.natH));
    this.pan.x = 0;
    this.pan.y = 0;
    this.apply();
  }
  apply() {
    this.holder.style.transform = "translate(calc(-50% + " + this.pan.x + "px), calc(-50% + " + this.pan.y + "px)) scale(" + this.zoom + ")";
  }
  wirePointer() {
    const s = this.stage;
    const local = (e) => {
      const rect = s.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const startPinch = () => {
      const [a, b] = [...this.pointers.values()];
      this.drag = null;
      this.pinch = { d0: Math.max(12, Math.hypot(a.x - b.x, a.y - b.y)), zoom0: this.zoom };
    };
    this.listen(s, "pointerdown", (e) => {
      const p = local(e);
      this.pointers.set(e.pointerId, p);
      try {
        s.setPointerCapture(e.pointerId);
      } catch (err) {
      }
      if (this.pointers.size === 2) {
        startPinch();
        return;
      }
      if (this.pointers.size > 2) return;
      this.drag = { px: p.x, py: p.y };
      s.addClass("is-panning");
    });
    this.listen(s, "pointermove", (e) => {
      const p = local(e);
      if (this.pointers.has(e.pointerId)) this.pointers.set(e.pointerId, p);
      if (this.pinch && this.pointers.size >= 2) {
        const [a, b] = [...this.pointers.values()];
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        const d = Math.max(12, Math.hypot(a.x - b.x, a.y - b.y));
        const before = this.toWorld(mx, my);
        this.zoom = this.clampZoom(this.pinch.zoom0 * (d / this.pinch.d0));
        const after = this.toWorld(mx, my);
        this.pan.x += (after.x - before.x) * this.zoom;
        this.pan.y += (after.y - before.y) * this.zoom;
        this.apply();
        return;
      }
      if (this.drag) {
        this.pan.x += p.x - this.drag.px;
        this.pan.y += p.y - this.drag.py;
        this.drag.px = p.x;
        this.drag.py = p.y;
        this.apply();
      }
    });
    const release = (e) => {
      this.pointers.delete(e.pointerId);
      if (this.pinch && this.pointers.size < 2) this.pinch = null;
      this.drag = null;
      s.removeClass("is-panning");
    };
    this.listen(s, "pointerup", release);
    this.listen(s, "pointercancel", release);
    this.listen(s, "wheel", (e) => {
      e.preventDefault();
      const p = local(e);
      this.zoomBy(Math.exp(-e.deltaY * 16e-4), p.x, p.y);
    }, { passive: false });
    this.listen(s, "dblclick", () => this.fit());
  }
};
function installDiagramMethods(IcorInterfacePlugin2) {
  IcorInterfacePlugin2.prototype.waitAndWireDiagram = function(section, tries) {
    const m = section.querySelector(".mermaid");
    if (m && m.querySelector("svg")) {
      this.wireDiagram(m);
      return;
    }
    if (tries > 40) return;
    window.setTimeout(() => this.waitAndWireDiagram(section, tries + 1), 100);
  };
  IcorInterfacePlugin2.prototype.wireDiagram = function(m) {
    if (!m || typeof m.querySelector !== "function") return;
    if (typeof m.closest === "function" && m.closest(".icor-diag-modal")) return;
    const svg = m.querySelector("svg");
    if (!svg) return;
    const embed = typeof m.closest === "function" ? m.closest(".cm-embed-block") : null;
    const host = embed || m;
    if (host.querySelector(".icor-diag-btn")) return;
    host.classList.add("icor-diag-host");
    const b = host.createEl("button", {
      cls: "icor-diag-btn" + (embed ? " icor-diag-btn-lp" : ""),
      attr: { "aria-label": "Open diagram fullscreen" }
    });
    setIcon(b, "maximize-2");
    const swallow = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    b.addEventListener("pointerdown", swallow);
    b.addEventListener("mousedown", swallow);
    b.addEventListener("click", (e) => {
      swallow(e);
      const live = m.querySelector("svg");
      if (live) new DiagramModal(this.app, live).open();
    });
  };
  IcorInterfacePlugin2.prototype.removeDiagramButtons = function() {
    for (const b of document.querySelectorAll(".icor-diag-btn")) b.remove();
    for (const h of document.querySelectorAll(".icor-diag-host")) h.classList.remove("icor-diag-host");
  };
}

// src/main.js
Object.assign(IcorInterfacePlugin.prototype, APP_NAV_METHODS, NARROW_METHODS, PLACE_METHODS, WORKBENCH_METHODS, COUNT_METHODS, CHAPTER_METHODS, WRITE_METHODS, MARKS_METHODS);
installDiagramMethods(IcorInterfacePlugin);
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
module.exports.INTERFACE_COPY = INTERFACE_COPY;
module.exports.treeButtonsValue = treeButtonsValue;
module.exports.treeButtonsPatch = treeButtonsPatch;
module.exports.ribbonValue = ribbonValue;
module.exports.ribbonPatch = ribbonPatch;
module.exports.colourWord = colourWord;
module.exports.searchRows = searchRows;
module.exports.tabScrollDelta = tabScrollDelta;
module.exports.keepTabInView = keepTabInView;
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
module.exports.MYICOR_MARK = MYICOR_MARK;
module.exports.drawMyIcorMark = drawMyIcorMark;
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
module.exports.markTokens = markTokens;
module.exports.hiddenRanges = hiddenRanges;
module.exports.visibleRuns = visibleRuns;
module.exports.hopFrom = hopFrom;
module.exports.emptyPair = emptyPair;
module.exports.MARKS_COMMAND = MARKS_COMMAND;
module.exports.MARKS_METHODS = MARKS_METHODS;
