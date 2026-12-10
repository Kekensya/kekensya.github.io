---
title: Si Kedumar
kind: Desktop app
summary: "Offline Windows app that turns village resident records into ready to print letters."
tags: [Tauri 2, Rust, SQLite]
order: 1
year: 2026
---

## Overview

Si Kedumar is a Windows desktop application for the administrative office of Desa Umbuldamar, Kecamatan Binangun, Kabupaten Blitar. It stores resident records locally, fills them into official letter templates, and produces print ready documents on A4 or F4 paper. I built it as web development PIC for Kelompok 40 during MMD FILKOM 2026, the community service program at Universitas Brawijaya. The source is kept private because the application ships against real resident records, so this page describes the system rather than linking to code.

## The problem

Letters were written by hand in Word. For every request, a staff member opened an old document and retyped the resident's name, national ID number, address, occupation, and marital status. The data itself had no single home: parts of it lived in spreadsheets, parts on paper, and parts in whoever happened to remember. Most of the time went into locating a resident rather than writing the letter, and every manual retype of a 16 digit ID was a chance to introduce an error.

## Features

- Four official letter types: domicile, lost document, business ownership, and low income certification
- Resident search by name or national ID, with results filling the letter automatically
- Resident records management with add, edit, delete, 16 digit ID validation, and duplicate ID rejection
- Bulk import of resident data from the office spreadsheet, converted to JSON beforehand
- Backup export and restore, so records survive a machine failure or a reinstall
- Automatic letter numbering per letter type, following the office classification codes
- Signatory management, so a change of village head does not require a rebuild
- Digital signature by drawing on screen or importing a scanned image
- Issued letter log with per entry and bulk deletion
- Live A4 or F4 preview that updates while typing, then prints or saves as PDF
- Runs entirely offline, with no server, account, or network dependency

## How it works

The operator picks a letter type, searches for a resident, and selects a match. Resident fields are written straight into the chosen template, and a preview of the finished page renders beside the form and updates on every keystroke. Fields the office data cannot supply, such as date of birth, stay manual and render as dotted lines so they can be completed by hand after printing.

Templates are not files on disk. Each one is a row in the database holding a title, a classification code, a field definition, and a body string with placeholders. Filling a letter is a substitution pass over that body: placeholders for resident data are replaced from the selected record, and placeholders for letter specific inputs are replaced from the form. Anything left empty becomes a dotted placeholder rather than a blank or an error.

Letter numbers come from a counter stored separately from the log, so clearing the issued letter history never resets the sequence. That separation matters for an office where letter numbers have to stay continuous across a year.

## Tech

- **Stack:** Tauri 2 with a Rust backend, SQLite through rusqlite, and a dependency free HTML, CSS, and JavaScript frontend. No framework, chosen to keep the footprint small on an office machine with a dual core processor and limited free memory.
- **Frontend:** a two pane layout, form on the left and live document preview on the right. The preview is the printed artifact itself rather than a separate render path.
- **Backend:** the frontend never queries the database. It calls Rust commands covering resident listing, saving, deletion and bulk import, letter type listing, signatory management, letter numbering, and the issued letter log. Every query uses parameterized statements.
- **Database:** five tables, covering residents keyed by national ID, letter types, the issued letter log, signatories, and a key value table for settings such as the letter counter. The database file lives in the Windows application data directory rather than the install folder, so updating the app never touches the records.
- **PDF:** generated through the WebView print pipeline against a print stylesheet that fixes page size, margins, and suppresses browser headers and the preview scrollbar, so the output is the document alone.
- **Build:** bundled with the Tauri CLI into an NSIS installer for Windows x64. Because Tauri uses the WebView2 runtime already present in Windows, the installer stays under 10 MB and needs no additional runtime on the target machine.
- **Security:** the filesystem plugin was removed in favour of two narrow Rust commands for import and export, Content Security Policy is enforced, and all user supplied values are escaped before reaching the DOM.

## What I learned

- Designing for the deployment environment changes the architecture. Unreliable connectivity, sensitive ID data, and no one left to maintain a server after the program ended all pointed to a local first desktop app rather than a web service.
- Removing a feature can be the right call. I built a custom letter template editor, then cut it once it was clear that using it meant writing raw HTML. A feature only the developer can operate is not a feature for the user.
- Bugs that only appear in the production build are their own category. A dialog that behaved differently in the packaged WebView than in dev cost me far more time than the three line fix it needed.
- Handover is part of the work. A printed manual, a backup routine, and more than one trained operator decide whether software survives after the people who built it leave.