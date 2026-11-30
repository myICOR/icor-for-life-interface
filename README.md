# ICOR Interface

**Decide what your vault shows you.**

Obsidian's own chrome, your folders' colours and icons, the status bar, the
Outline depth: all the switches in one settings page instead of scattered
across five.

Part of the [ICOR for Life](https://myicor.com) suite.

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

**Obsidian's chrome.** The left ribbon. Obsidian's own file controls, meaning
the vault switcher and the New note, New folder and sort buttons. The ICOR for
Life banner. Folder icons and colours. The handwritten layer.

**The file explorer's buttons.** The row of buttons above the file tree is
hidden by default. Its two most useful buttons are in the left ribbon instead:
Collapse all folders (press again to expand them) and Show the open note in
the file tree. Move or hide them under Settings, Appearance, Ribbon menu. New
note and New folder are in the file tree's right-click menu. To get
Obsidian's own row back, turn on "Show Obsidian's file explorer buttons".

**Your folders, by ICOR stage.** Each stage colours its folders: Input (blue)
00 Daily Notes and 01 Inbox; Control (green) 02 Inner World, 03 Outer World,
04 Assets and 05 Databases; Output (pink) 06 Planner. Refine has no folder.
The colours come from your vault's `_System/schema.json`. Give any folder its
own colour, icon and label instead; yours always wins.

**The status bar.** Collapsible, on by default. Fold it away with the small
control at its left edge, bring it back with the round button at the bottom
right, or bind a hotkey to flip it.

**The Outline.** Choose how many heading levels the Outline pane shows, so a
long note does not become a long list.

**The diagram viewer.** Open a diagram full screen instead of squinting at it
in the note.

If you use the Style Settings plugin, it owns the same five chrome switches
and this plugin steps aside, so the two never disagree.

## What it touches

- **Your vault's appearance settings**, which is the whole point.
- **One file is read: `_System/schema.json`**, for the ICOR stages and their
  colours. It is never written.
- **Nothing else.** No notes are read or written.

**It makes no network connection and starts no process.**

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

ICOR Interface is one of the plugins of ICOR for Life: your life and work in Obsidian as plain markdown, organised by ICOR (Input, Control, Output, Refine). Each plugin works on its own. Together they work best, because they share one structure for your notes, one look and one place for your AI.

- [ICOR Objects](https://github.com/myICOR/icor-for-life-objects): your notes as connected objects, each of the right type in its folder.
- [ICOR Journal](https://github.com/myICOR/icor-for-life-journal): your journal entries as a calm journal you can browse.
- [ICOR Planner](https://community.obsidian.md/plugins/icor-for-life-planner): your week on one board, with tasks, starred email and calendars.
- [ICOR AI Chat](https://community.obsidian.md/plugins/icor-for-life-chat): a chat panel and bots that work from your vault.
- [ICOR Connect](https://community.obsidian.md/plugins/icor-for-life-connect): your myICOR membership inside your vault.
- [ICOR Canvases](https://community.obsidian.md/plugins/icor-for-life-canvases): ink, nested canvases, and where every note sits on them.
- [ICOR Focus](https://community.obsidian.md/plugins/icor-for-life-focus): a map of where your attention goes.
- [ICOR Outliner](https://community.obsidian.md/plugins/icor-for-life-outliner): lists that behave like an outline.
- [ICOR PDF Annotation](https://community.obsidian.md/plugins/icor-for-life-pdf-annotation): highlights on a PDF as notes in your vault.
- [ICOR Scratchpad](https://community.obsidian.md/plugins/icor-for-life-scratchpad): a floating scratchpad behind a shortcut you pick.
- [ICOR SQLite Viewer](https://github.com/myICOR/icor-for-life-sqlite-viewer): the SQLite databases in your vault, read-only, with dashboards.
- [ICOR Terminal](https://community.obsidian.md/plugins/icor-for-life-terminal): a real terminal inside your vault.
- **ICOR Interface** (this plugin): the vault's look in one place, drawn by the INKLINE theme.

They are made for the ICOR for Life vault, which sets up the folders, the note types and the AI they share. Get it, and learn the ICOR way, at [myicor.com](https://myicor.com).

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
