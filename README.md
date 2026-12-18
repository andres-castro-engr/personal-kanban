# Personal Kanban Editor for VS Code 📋

![VS Code Extension](https://img.shields.io/badge/VS%20Code-Extension-blue?logo=visualstudiocode)
![License](https://img.shields.io/badge/license-MIT-green)

> **This is a fork** of [andres-castro-engr/personal-kanban](https://github.com/andres-castro-engr/personal-kanban)
> by andres-castro-engr, released under the MIT License. It fixes a data-loss bug and trims the
> interface down to the essentials. See [Changes in this fork](#-changes-in-this-fork) for what
> changed and why.

<p align="center">
  <img src="assets/demo.gif" alt="Personal Kanban demo: create a board from the template, add and tag cards, move them across columns" width="960" />
</p>

<p align="center"><a href="assets/demo.mp4">Watch the demo as a video (MP4)</a></p>

Transform any `.kanban.md` file into an interactive, visual Kanban board directly inside Visual Studio Code. All your data stays in standard Markdown format, making it completely compatible with version control systems like Git.

---

## ✨ Key Features

- **Markdown-Based Storage (`.kanban.md`)**: Your data is saved in clean, readable plain text using YAML Frontmatter and standard Markdown task lists.
- **Columns**: Rename, recolor, delete and reorder (drag & drop) columns. New columns are added in the Markdown file (see below).
- **Cards**: Create, edit, recolor, tag, delete and move cards between columns with drag & drop.
- **Tags**: Global tag management system with custom names and colors.
- **Compact UI**: Every card and column action sits in a single ☰ menu, so the board shows only your tasks.
- **Saved as you go**: Every change made on the board is written to the Markdown file and saved to disk immediately.
- **Ready-made template**: An empty file offers to create a Backlog / Todo / Doing / Done board in one click.
- **Localized**: Messages follow the VS Code display language (English, French, Spanish, German).

---

## 🚀 Quick Start

1. Create or open any file with the `.kanban.md` extension in your workspace.
2. VS Code will automatically launch the interactive Kanban board view. If the file is empty, click
   **Create the board** to start from the Backlog / Todo / Doing / Done template.
3. Start organizing your tasks! Use **+ Add a card** at the bottom of a column, and the **☰** button on a card or column for every other action.

The column ☰ menu also holds the board-wide settings: **Manage board tags** and **Board color**.

To add a column, open the raw Markdown and add a `## Column title` line: right-click the file tab and select **Reopen Editor With... > Text Editor**.

---

## 📝 Example `.kanban.md` File Structure

Your data is stored while maintaining a clean internal Markdown structure:

```markdown
---
kanban-plugin: board
boardColor: "#0f172a"
tags:
  - id: "tag-1"
    name: "Bug"
    color: "#ef4444"
  - id: "tag-2"
    name: "Feature"
    color: "#3b82f6"
---

## In Progress %% color: #3b82f6 %%
- [ ] Implement tag management system %% id: card-1, color: "#3b82f6", tags: ["tag-2"] %%
- [ ] Fix styling issues %% id: card-2, color: "#ef4444", tags: ["tag-1"] %%

## Completed
- [ ] Initial extension setup %% id: card-3, tags: [] %%
```

---

## 🔀 Changes in this fork

### Fixed: the board went blank after switching tabs

**Problem.** The extension sent the board data to the webview only once, when the editor was first
opened. VS Code destroys a webview when its tab is hidden and reloads it when the tab is shown again,
so coming back to the board showed an empty page. Worse, any action on that empty board (adding a
card, changing a color) saved the empty board over the file, erasing its content.

**Fix.**
- The webview now sends a `READY` message once its scripts are loaded, and the extension answers with
  the current content of the file. The board is reloaded correctly whatever the reason the webview
  was recreated.
- The webview keeps the board in its VS Code state (`setState`), so it can redraw immediately before
  the file content arrives.
- The editor is registered with `retainContextWhenHidden`, so switching tabs no longer reloads the
  page at all.

### Changed: changes are saved to disk immediately

**Why.** Board edits were applied to the document but left unsaved. Closing VS Code or the tab could
lose them, and the file on disk (the one Git sees) lagged behind the board. Every board change is now
followed by a save. Edits that would not change the file are skipped, and saving no longer triggers a
needless redraw of the board.

### Changed: no toolbar

**Why.** The top toolbar (new column, manage tags, board color) took a full row of screen height for
actions used once when the board is set up. The board now uses the whole height of the editor. Tag
management and the board color moved to the column ☰ menu.

### Removed: adding columns from the board

**Why.** A Kanban board keeps the same few columns (Backlog, Todo, Doing, Done...) for its whole
life, and the "+ New column" button took as much room as a column. Columns are added by writing a
`## Title` line in the Markdown file, which is the source of truth anyway.

### Removed: due dates

**Why.** A date field on every card added a large control to each card for a feature this board does
not use. Due dates already stored in a file are not deleted: they stay in the Markdown and are
written back unchanged, they are just no longer shown.

### Added: template for empty boards

**Why.** A new `.kanban.md` file opened on a blank page with no way to start: since columns are not
added from the board, the user had to know the Markdown syntax before doing anything. An empty board
now shows a short screen that:

- offers to create the board from the standard template (📥 Backlog, 📝 Todo, 🚧 Doing, ✅ Done),
  keeping any tags or board color already in the file;
- explains that columns are managed by hand in the file (one `## Title` line per column);
- opens the file in the text editor in one click.

### Added: translations

**Why.** The messages of the empty-board screen are the first thing a user reads, so they should be in
the user's language. The webview reads the VS Code display language (`vscode.env.language`) and picks
the matching messages in `src/webview/i18n.js`, falling back to English. English, French, Spanish and
German are included; adding a language means adding one entry to that file. The rest of the interface
is still in English for now.

### Changed: card and column actions in a ☰ menu

**Why.** Each card showed a row of four icons plus a date field, and each column three icons. That
visual noise was repeated on every card and made the board harder to read. All actions are now in one
☰ menu per card or column:

- **Card**: Edit text, Tags, Color, Delete card.
- **Column**: Add a card, Rename, Column color, Manage board tags, Board color, Delete column.

The menu reuses the existing actions and dialogs, so behaviour is unchanged once an action is chosen.

---

## 📄 License

MIT. Original work © 2026 andres-castro-engr; modifications in this fork © 2026 lgm42. See [LICENSE](LICENSE).
