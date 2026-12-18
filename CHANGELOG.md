# Change Log

All notable changes to the "personal-kanban-md" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [1.2.0] - 2026-12-18

### Added

- Empty board screen: create the board from the Backlog / Todo / Doing / Done template (`src/template.ts`),
  with a note that columns are managed in the Markdown file and a button to open it as text.
- Translations for the webview, following the VS Code display language (`src/webview/i18n.js`):
  English, French, Spanish, German. Falls back to English.

## [1.1.0] - 2026-12-18

Fork of [andres-castro-engr/personal-kanban](https://github.com/andres-castro-engr/personal-kanban).
The reasons for each change are in the README, section "Changes in this fork".

### Fixed

- The board went blank after switching tabs, and any action on the blank board overwrote the file.
  The webview now requests the board when it loads (`READY` message), keeps it in its VS Code state,
  and is kept alive while hidden (`retainContextWhenHidden`).

### Changed

- Board changes are saved to disk immediately; edits that would not change the file are skipped.
- Card and column actions moved into a ☰ menu (new `src/webview/menu.js`).
- Tag management and board color moved from the toolbar to the column ☰ menu.

### Removed

- The top toolbar.
- The "+ New column" button: columns are added in the Markdown file (`## Title`).
- The due date field on cards (dates already stored in a file are kept, just not shown).

## [Unreleased] (upstream, before the fork)
### Added

- Refactor: consolidated tag rendering into `src/webview/tags.js` with DOM-based renderers.
- Translate UI strings and internal comments from Spanish to English across webview files.
- Introduced modular webview code: `core.js`, `cards.js`, `columns.js`, `tags.js`, `modals.js`, `events.js`, `dragdrop.js`.
- Added demo GIF and embedded it in the `README.md`.
- Added placeholders for marketplace `icon.png` and README gif; added `assets/demo.gif`.

### Fixed / Improved

- Improved drag & drop behavior and persistent board state.
- Replaced browser prompts with HTML modals for better UX and CSP compatibility.

## [1.0.0] - 2026-09-25

- Initial stable release prepared for VS Code Marketplace.