# kensya-website

Personal website and blog of Muhammad Kensya. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Run locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:4321. Pages reload automatically when you save a file.

Other commands:

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run build`   | Build the site into `dist/`               |
| `npm run preview` | Serve the built site to check it locally  |

## Edit your details

Name, email and your GitHub, LinkedIn and Instagram links live in `src/site.ts`. Change them once there.

## Add a blog post

Create a Markdown file in `src/content/blog/`. The file name becomes the URL, so `gemastik-call-me.md` is published at `/blog/gemastik-call-me/`.

```markdown
---
title: "Call_Me: ret2win with stack alignment"
description: "Baby pwn challenge from the GEMASTIK 19 qualifiers."
date: 2026-12-09
category: writeup        # writeup or notes
tags: [pwn, ret2win]
event: "GEMASTIK 19"     # optional
draft: false             # true = only visible in `npm run dev`
---

Write the post here in Markdown. Code blocks get syntax highlighting.
```

Images: put them next to the post (for example `src/content/blog/gemastik-call-me/` with an `index.md` inside) and reference them with `![caption](./screenshot.png)`.

The two `example-*` posts are drafts that only show in dev. Delete them when you publish your first real post.

## Add a project

Create a Markdown file in `src/content/projects/`:

```markdown
---
title: My Project
kind: Desktop app                 # short label shown on the home page
summary: One or two sentences shown when the row is hovered.
tags: [Rust, Tauri]
order: 5                          # lower numbers appear first
year: 2026                        # optional
repo: https://github.com/Kekensya/my-project   # optional
url: https://my-project.example.com            # optional
---

Longer description, screenshots and notes for the project page.
```

## Deploy

1. Push this folder to a GitHub repo named `kekensya.github.io`.
2. In the repo, open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` builds and publishes the site to https://kekensya.github.io.

Using a different repo name? Add `base: '/<repo-name>'` to `astro.config.mjs`.
