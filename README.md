# ICOR Interface

**Beta.** ICOR for Life 3.0 is in beta: it shows how the ICOR methodology works in Obsidian, and it will change as we learn. An update can bring breaking changes; before a breaking update touches your notes, ICOR for Life tells you what changes, makes a backup and waits for your OK.

**Works best with the ICOR for Life folder.** ICOR Interface is part of the ICOR for Life suite, and it is built for the free ICOR for Life folder: the scaffold with the folders, the schema, the templates and the AI instructions the plugins share. Get it at [myicor.com/obsidian](https://myicor.com/obsidian). In a vault without that folder, some features won't find what they expect, and things may not work as this README describes.

**Decide what your vault shows you.**

Obsidian's own chrome, your folders' colours and icons, the status bar, the
Outline depth: all the switches in one settings page instead of scattered
across five.

Part of the [ICOR for Life](https://myicor.com/obsidian) suite.

## What it is for

A vault you work in every day should show you what you use and hide what you
do not. Obsidian can do that, but the controls live in different places and
some of them are theme settings rather than app settings, so you end up
guessing which page a switch is on.

This puts them together and phrases every one the same way: **on means
shown**. No double negatives.

## Before you start

Install the [ICOR for Life - INKLINE](https://github.com/myICOR/icor-for-life-inkline)
theme first. The theme draws the chrome and the folders; this plugin owns the
settings the theme reads. Without it, several switches will move and change
nothing.

Four things work on any theme: the file explorer's buttons, the Outline depth
control, the diagram viewer, and the collapsible status bar.

## What you can turn on and off

Settings, ICOR Interface opens on **Start here** (the Look, Flat or Gradient,
and folder colours on or off), then **Sidebar**, **Notes**, **Status bar**,
the **Folder colours** list, and a folded **Advanced** (auto-reveal and the
fold button's hover). Each row says what it does in one line; the "i" beside
a row says more.

**Obsidian's chrome.** The left ribbon. Obsidian's own file controls, meaning
the vault switcher and the New note, New folder and sort buttons. The ICOR for
Life banner. Folder icons and colours. The handwritten layer.

**The left ribbon.** The strip of icons on the far left, in sections. **Home**
comes first: ICOR Focus, which opens on Today (its tooltip says "Home ·
Focus"). Under it, the **Start here** icons: today's daily note, Quick
capture, the journal, the Planner, ICOR Agents and New object. Every other
icon is folded under **More**: ICOR's other tools first (canvas, handwriting,
highlights, database dashboards, Terminal, myICOR), then, under a hairline,
Obsidian's own. Right-click an icon to pin, unpin or move it, or use the
**Ribbon icons** list in the settings, with Reset to Start here. **Obsidian's
own icons** can show in More or be hidden; hiding uses Obsidian's own ribbon
setting, so Obsidian keeps them hidden even with Interface off. A plugin
that is not installed is simply left out. With Interface off, the ribbon is
Obsidian's own.

**The file explorer's buttons.** The row of buttons above the file tree is
hidden by default. Its two most useful buttons are in the left ribbon instead:
Collapse all folders (press again to expand them) and Show the open note in
the file tree, at the end of More. New
note and New folder are in the file tree's right-click menu. To get
Obsidian's own row back, set **File tree buttons** to Obsidian's (or to
ICOR's for the row with just Collapse all and Show the open note).

**Your folders, by ICOR stage.** Each stage colours its folders, with the
icon the INKLINE theme draws for each:

- Input (blue): 00 Inbox (and its Scanner Inbox), 01 Daily Notes and
  02 Journal.
- Control (green): 03 My Life (Key Elements, Goals, Projects, Topics,
  Habits), 04 Notes (Meetings, Highlights, ICOR Journey Notes, Artifacts,
  Videos), 05 Contacts (People, Companies), 06 Sources, 10 Files (Images,
  Videos, Audio, Documents) and 11 Databases.
- Output (pink): 07 Planner and 08 Workbench.
- Refine (orange): 09 AI (Bots, Skills, Routines, Log, Conversations,
  Reviews).

A type's own folder wears its type's colour: Goals and Projects are purple
(their type's purple), Habits pink. Everything inside a coloured folder
takes its colour, a shade softer. The colours come from your vault's
`_System/schema.json`; a vault with the earlier folder names (00 Daily Notes,
01 Inbox, 02 My Life, 03 Journal) keeps its colours.

**Your own colour, icon and label for any folder.** Right-click a folder in
the file tree and choose **Colour, icon and label…**. Pick a colour from the
swatches (the four stage colours come first) or any other colour, choose an
icon, and type a label to show in place of the folder's name. The file tree
changes as you go. **Reset to default** gives the folder its stage colour
back, or Obsidian's own look for a folder in no stage. From the keyboard, run
**ICOR Interface: Colour, icon and label of this folder** in the command
palette: it opens the same dialog for the folder of the note you have open.
**Done** (or Enter) closes it.
Every folder is also listed under Settings, ICOR Interface, Folder colours:
the top folders first, their subfolders folded under "Subfolders", each with
its icon, one swatch (a click offers the palette, "Both shades…" the dialog),
its look (Fill, Outline or Plain) and, for a Fill, a pencil for its label.
Your choice always wins over the stage colour.

**The active tab in view.** With many tabs open, the row of tabs scrolls
sideways; **Keep active tab visible** (in Notes, on by default) scrolls it to
the tab you switch to.

**Formatting marks, hidden while you write.** On by default (**Hide formatting
marks**, in Notes). In Live Preview the marks around bold, italic, highlights,
strikethrough and inline code, and the brackets of links, stay hidden even when
the cursor is on the word, in the body, callouts and table cells: a link with
an alias shows only the alias, a web link only its text. Arrows, Backspace and
Delete work on the letters you see; deleting the last letter of a bold word or
a link takes its empty marks along. Source mode shows every mark, and the
command **Show formatting marks** shows them in the note in front until you run
it again. Headings, lists, quotes, code blocks, embeds and footnotes stay as
Obsidian draws them.

**The status bar.** Collapsible, on by default. Fold it away with the small
control at its left edge, bring it back with the round button at the bottom
right, or bind a hotkey to flip it.

**The Outline.** Choose how many heading levels the Outline pane shows, so a
long note does not become a long list.

**The diagram viewer.** Open a diagram full screen instead of squinting at it
in the note.

**Web pages in a tab.** On by default. `.html` and `.htm` files show in the
file tree, the quick switcher and search, and open in a tab: an artifact's
`index.html`, a Workbench overview page. The page runs in a sandbox: its
scripts work, but it cannot reach your notes, Obsidian or its storage. A thin
bar above it has Open in browser and Reveal in folder (desktop). Turning it
off takes effect after a restart.

If you use the Style Settings plugin, it owns the same five chrome switches
and this plugin steps aside, so the two never disagree.

## What it touches

- **Your vault's appearance settings**, which is the whole point.
- **One file is read: `_System/schema.json`**, for the ICOR stages, the
  palette and the colour of each type, through the ICOR kit every ICOR for
  Life plugin shares (a copy of it is inside `main.js`, from `src/icor-kit.js`). It is never written.
- **The `.html` files you open**, shown in a sandboxed frame. Their own
  scripts run inside that sandbox; a page that loads something from the web
  does so itself, as it would in a browser.
- **The note you write in, in Live Preview,** only to hide its formatting
  marks on screen. The text changes only when you delete: emptying a bold word
  or a link also removes its two marks, in the same undo step.
- **Nothing else.** No other notes are read or written.

**Interface itself makes no network connection and starts no process.** Open
in browser asks your system to open the page in its default browser.

## Good to know

- **The theme does the drawing.** If a switch seems to do nothing, check that
  INKLINE is the active theme.
- **Beta.** In daily use in a real vault; rough edges likely. Open an issue.

## Support

What myICOR supports: the plugin as published in a tagged release, on the
current version, installed from that release. Bugs go to this repo's issues,
security reports to the process in `SECURITY.md`.

What the community maintains: anything marked community-maintained, including
community source adapters. We review it before it is merged. We do not support
it, we cannot promise it keeps working, and it can be disabled or removed in
any release.

What is yours: your own changes, your fork, your local patch. Please reproduce
the problem on a clean install of the current release before reporting it.

## Part of the ICOR for Life suite

ICOR Interface is one of the plugins of [ICOR for Life](https://myicor.com/obsidian): your life and work in Obsidian as plain markdown, organised by ICOR (Input, Control, Output, Refine). Each plugin works on its own. Together they work best, because they share one structure for your notes, one look and one place for your AI.

- [ICOR Objects](https://github.com/myICOR/icor-for-life-objects): your notes as connected objects, each of the right type in its folder.
- [ICOR Journal](https://github.com/myICOR/icor-for-life-journal): your journal entries as a calm journal you can browse.
- [ICOR Planner](https://community.obsidian.md/plugins/icor-for-life-planner): your week on one board, with tasks, starred email and calendars.
- [ICOR Agents](https://community.obsidian.md/plugins/icor-for-life-chat): a chat panel and bots that work from your vault.
- [ICOR Connect](https://community.obsidian.md/plugins/icor-for-life-connect): your myICOR membership inside your vault.
- [ICOR Canvases](https://community.obsidian.md/plugins/icor-for-life-canvases): ink, nested canvases, and where every note sits on them.
- [ICOR Focus](https://community.obsidian.md/plugins/icor-for-life-focus): a map of where your attention goes.
- [ICOR Outliner](https://community.obsidian.md/plugins/icor-for-life-outliner): lists that behave like an outline.
- [ICOR PDF Annotation](https://community.obsidian.md/plugins/icor-for-life-pdf-annotation): highlights on a PDF as notes in your vault.
- [ICOR Scratchpad](https://community.obsidian.md/plugins/icor-for-life-scratchpad): a floating scratchpad behind a shortcut you pick.
- [ICOR SQLite Viewer](https://github.com/myICOR/icor-for-life-sqlite-viewer): the SQLite databases in your vault, read-only, with dashboards.
- [ICOR Terminal](https://community.obsidian.md/plugins/icor-for-life-terminal): a real terminal inside your vault.
- **ICOR Interface** (this plugin): the vault's look in one place, drawn by the INKLINE theme.

They are made for the ICOR for Life vault, which sets up the folders, the note types and the AI they share. Get it, and learn the ICOR way, at [myicor.com/obsidian](https://myicor.com/obsidian).

## Licence

Source available, not open source: this plugin is under the [PolyForm Shield License 1.0.0](LICENSE), held by Paperless Movement, S.L. (myICOR).

In plain words:

- **Use it for anything**: privately, at work, in your business, free of charge.
- **Change it** for your own use, and share your changes with the people you help.
- **Don't build a competing product or service on it**: no plugin, app, suite, course or coaching service, free or paid, that does what ICOR for Life or myICOR does. Coaching and setting up ICOR for Life for others is part of the myICOR membership.

Versions released before 0.15.1 stay under the MIT License, as they were published.
Releases before 0.8.0 stay under the ICOR for Life Source-Available License (Code) v1.0 they were published with.

The licence covers the code only. "ICOR", "ICOR for Life", "myICOR" and
"Paperless Movement" are trademarks of Paperless Movement, S.L.; a fork needs
its own plugin id and name. See `TRADEMARK.md`.

Contributions are welcome as pull requests under the same terms as the project, the PolyForm Shield License 1.0.0, with a DCO sign-off on every commit. See `CONTRIBUTING.md`.

Bundled third-party components keep their own licences and are not under this licence; see
`THIRD-PARTY-NOTICES.md`.
