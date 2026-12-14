# Changelog

All notable changes to ICOR Interface. Versions follow [Semantic Versioning](https://semver.org/).

## [2.2.0] - 2026-12-14

- Use What next? for guidance in the current view. An optional header shows your current ICOR stage. Write stays on the visible note. Remote resources for HTML pages are off by default. Enabling them applies to all pages.

## [2.1.0] - 2026-12-09

- **Formatting marks stay hidden while you write.** In Live Preview, the `**` of bold, the `*` and `_` of italic, `==` highlights, `~~` strikethrough, the backticks of inline code and the brackets of `[[links]]` and `[text](url)` no longer appear when the cursor is on the word: you see the text as it looks, in the body, in callouts and in table cells, as in Typora or Bear. A link with an alias shows only the alias; a web link only its text. Source mode still shows every mark, and headings, lists, quotes, code blocks, embeds, footnotes and properties stay as Obsidian draws them.
- **Editing stays where it shows.** One arrow press moves one visible letter (never an invisible star), Backspace and Delete remove the letter you see, and deleting the last letter of a bold word or a link takes its empty marks along (one undo brings everything back). ⌘B, ⌘I, undo and accents typed through an input method work as before.
- **See the marks when you need them:** the command **Show formatting marks** shows them in the note in front, and hides them again (no default key; ⌥⌘/ is free if you want one). To turn it off everywhere: Settings, ICOR Interface, Notes, **Hide formatting marks**. On by default; it needs no theme and no other plugin.

## [2.0.1] - 2026-12-08

- ICOR kit 1.15.0: clean for the directory's source and CSS scan (Obsidian's createEl, no unnecessary type assertions, no text-decoration-color, clip-path, column-gap or :has in the settings look); nothing behaves differently

## [2.0.0] - 2026-12-08

- **The ICOR for Life 3.0 launch version.** Interface is rebuilt for the ICOR kit and the INKLINERL design, and works with inline objects in every note and the Context sidebar across the suite. Nothing in your notes, settings or data changes.

## [1.0.1] - 2026-11-30

### Changed
- The README has a section on the ICOR for Life suite: what each plugin does, where to get it, and that they work best together.
- The description starts with what you do with it, as the Obsidian Community directory asks.

## [1.0.0] - 2026-11-30

The first public release under the PolyForm Shield License 1.0.0 (see `LICENSE`).

ICOR Interface puts the vault's look in one place: the INKLINE look, where properties show, the ribbon and app controls as switches, a collapsible status bar, a Mermaid viewer, and folder colours, icons and labels by ICOR stage. Part of the ICOR for Life suite.

Versions before 1.0.0 were published under earlier licences and stay under them: the MIT License from 0.8.0, and the ICOR for Life Source-Available License (Code) v1.0 before that. Their history is not part of this repository.
