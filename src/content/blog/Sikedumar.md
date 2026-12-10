---
title: "Si Kedumar: an offline desktop app for a village office"
description: "Notes on building a Windows app with Tauri 2, Rust, and SQLite that turns resident data into ready to print letters for Desa Umbuldamar."
date: 2026-08-04
category: notes
tags: [tauri, rust, sqlite, desktop]
draft: false
---

Si Kedumar is a Windows desktop app I built during MMD FILKOM 2026, the community service program at Universitas Brawijaya. I was the web development PIC for Kelompok 40, placed at Desa Umbuldamar in Kecamatan Binangun, Kabupaten Blitar. It handles letter writing and resident records for the village office.

This was the first real application I have shipped, and the first one meant to run with no internet connection at all. These are my notes on how it went.

## The problem

Everything at the office was manual. A resident would come in asking for a letter, and the staff would open an old Word document, then retype the name, national ID number, address, and occupation by hand.

The slow part was not the typing. It was the looking. Resident data had no central home. Some sat in spreadsheets, some on paper, some in whoever happened to remember it. Every letter started with a small search, and every search was a chance to copy a digit wrong.

So the goal was not fancy. Put the data in one place, and let the letter fill itself from there.

## What it does

The app ships with four letter types the office actually uses: domicile, lost document, business ownership, and low income certification.

The operator picks a type, searches a resident by name or ID number, and the letter populates itself. An A4 or F4 preview updates live beside the form, then goes straight to the printer or to a PDF. Around that sits resident management with duplicate ID checks, bulk import, backup export, a signatory list for when the village head changes, a signature pad, and a log of issued letters.

## Why it stays offline

This was the decision I spent the most time defending, and the one I would make again.

A web app would have been easier to build and the wrong answer here. Mobile signal in the village is unreliable, and a service desk that stops working when the network does is worse than no service desk. Resident ID numbers are sensitive, and keeping them on one office machine is a smaller promise to keep than running a server. Once the program ends and my team goes home, nobody is left to renew a domain or patch anything.

So everything lives locally in SQLite, in the Windows app data directory rather than inside the install folder. That detail matters more than it sounds: it means reinstalling or updating the app does not wipe the resident records.

The frontend never touches the database directly. It calls into Rust commands, and every query runs as a parameterized statement. That boundary paid off later: when I audited the app before handing it over, a single narrow door between interface and data made it far easier to reason about what the webview layer could reach.

Tauri also suited the hardware. The office machine is an all in one with a dual core AMD 3020e and very little free memory, so bundling a whole browser runtime was not an option. Using the WebView2 already present in Windows kept the installer under 10 MB.

## The part nobody warns you about: building on a slow connection

The hardest stretch of this project had nothing to do with the code I wrote. It was getting a working build toolchain onto my laptop on village internet.

Tauri needs Rust, and Rust on Windows needs the MSVC linker, which means the Visual Studio C++ build tools. That download was 1.36 GB crawling at 244 KB per second, and the Rust toolchain estimated two hours for the compiler alone. I paused the installer at some point and thought nothing of it until `cargo build` failed with `linker 'link.exe' not found`. The build tools were half installed, so the linker was not there yet.

The lesson was about sequencing rather than tooling. Download everything heavy while you still have a decent connection, because once the toolchain and the crate cache sit on disk, the build itself is completely offline. After that first painful setup, I could rebuild the installer in the village with no signal at all.

Data migration had a similar shape. The office handed me a 2021 spreadsheet with 2266 residents. The ID numbers were clean, but there was no date of birth column anywhere. Rather than invent values, I mapped what existed, left birth date and age as manual fields, and wrote the reason into the manual so the staff would know it was intentional and not a bug.

## Bugs taught me more than the features

A lot of my time went to bugs that only appeared in the production build. My favorite: bulk import kept failing with a type error saying it expected a boolean and got something else. Convinced the problem was argument naming between the Rust and JavaScript sides, I spent a while editing the wrong file. The real cause was a confirmation dialog in WebView2 that did not return a plain boolean the way I assumed.

That one changed how I debug. I had committed to a plausible theory early, then kept hunting for evidence that fit it. Reading the error literally would have saved me an afternoon.

Printing had its own set. Letters came out shrunk into a corner, browser headers printed along the page edges, and the preview scrollbar showed up on paper. Every one of those revealed itself only on real paper, never on screen.

## What I took from it

This was my first application, and most of what I learned was not about Rust.

It was about listening. The sharpest requirements never came from my own planning. They came from sitting with the office staff, hearing how they actually work, then watching them use the thing and noticing where they hesitated. One feature I had been proud of, a custom letter template editor, turned out to require writing raw HTML. I removed it entirely. A feature only I can operate is not a feature for them.

The app is installed and in use at the office now, with a printed manual and a backup routine. Before this there was no app at all. Now there is one, and it belongs to them.