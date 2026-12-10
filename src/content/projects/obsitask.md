---
title: ObsiTask
kind: Open source
summary: "A Windows desktop widget for the tasks in your Obsidian vault."
tags: [Rust, Tauri 2, Obsidian]
order: 2
year: 2026
repo: https://github.com/Kekensya/obsitask
---

## Overview

I keep my tasks in Obsidian, but opening the app every time I want to check what's due gets old fast. ObsiTask is a small desktop widget for Windows that reads the tasks straight from my vault and keeps them on screen. I can check, add and edit tasks from the widget, and everything is written back to the same Markdown files, so Obsidian stays the single source of truth.

## Features

- Three views: **Today** (overdue, due today and everything in today's daily note), **Upcoming** (the next days grouped by date, with a day strip to filter) and **All** (every list, each collapsible)
- Permanent lists in a `Tasks.md` file, where every `## Heading` is a list, next to tasks in daily notes
- Add tasks from a quick-add bar with tokens: `!high` for priority, `@tomorrow` or `@2026-11-20` for a due date, `~school` for the target list
- Complete, edit, move to another list or delete a task, with an Undo button after deleting
- Three priority levels and due dates, with overdue tasks flagged in their own group
- Overdue and due tasks are picked up from earlier daily notes too, not only today's
- A Notes card that edits a section of today's daily note, saves automatically and can be resized or collapsed
- 16 color themes with light and dark variants, plus zoom, background opacity and an always-on-top option
- A separate Settings window that can read the daily note folder and date format from Obsidian's own settings
- One click opens today's note or `Tasks.md` in Obsidian

## How it works

Tasks are plain Markdown checkboxes. Priority, due date and completion date use the same markers as the Obsidian Tasks plugin, so the files stay readable in Obsidian and work with that plugin:

```markdown
## School
- [ ] Read chapter 3 ⏫ 📅 2026-11-20
  - [ ] Take notes
- [x] Submit lab report ✅ 2026-11-18
```

The widget re-reads the files every two seconds, but only parses a file again when its modification time changes. Every edit rewrites only the one line it touches: line endings and other Tasks plugin fields are preserved, and a write is refused if that line changed in Obsidian since the widget last read it. Moving a task between files writes the new copy first and only then removes the original, so a failed write can leave a duplicate but never lose a task.

## Tech

- **Backend:** Rust with Tauri 2. The parsing and writing logic lives in a pure module with no file I/O (`tasks.rs`, covered by unit tests), with separate modules for config and a modification-time cache. `lib.rs` exposes it all to the UI as Tauri commands.
- **Frontend:** plain HTML, CSS and JavaScript with no framework or bundler: one window for the widget and one for Settings, with themes defined as CSS variables.
- **Plugins:** `tauri-plugin-window-state` remembers position and size, `tauri-plugin-dialog` handles the folder picker. A strict Content Security Policy is set for both windows.
- **Build:** `cargo tauri build` produces a portable `.exe` plus `.msi` and NSIS installers for Windows.

## What's next

- Adding subtasks from the widget and sorting by date or priority
- Launching at Windows startup and a blurred wallpaper background behind the widget
- Builds for macOS and Linux through GitHub Actions