# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static website for **Tchalou Volley** (CapitalatWork BAO Tchalou), a women's volleyball club from Chapelle-lez-Herlaimont (Belgium) competing in the Lotto Volley League. The site is in French (locale: `fr-BE`).

## Architecture

This is a **plain HTML/CSS/JS site** — no build tools, no framework, no bundler. To develop, open any `.html` file directly in a browser or use a local static server.

### Key files

- **`assets/data.js`** — Shared JavaScript loaded by all pages. Contains:
  - `MATCHES[]` array — regular season schedule (date format: `DD/MM/YYYY`)
  - `PLAYOFF_MATCHES[]` array — playoff schedule with `played` flag and optional scores
  - Match utility functions: `parseMatchDate()`, `getNextMatch()`, `getLastMatch()`, `formatMatchDate()`
  - UI builders: `buildNextMatchCard()`, `buildNextPlayoffCard()`, `buildLastMatchBar()`
  - Global init functions called by each page: `initNav()`, `initDropdowns()`, `initTicker()`, `initReveal()`
- **`assets/style.css`** — Single stylesheet (~60KB). Uses CSS custom properties defined in `:root` (navy/gold theme).

### Page structure

Every HTML page follows the same pattern:
1. Shared `<nav>` block (copy-pasted, not templated — must be updated in **all** HTML files when modified)
2. `<div class="page active">` wrapping page content
3. `<script src="assets/data.js"></script>` at the bottom
4. Inline `<script>` calling `initNav()`, `initDropdowns()`, and page-specific logic

### Navigation

Active page is determined by `<body data-page="...">` which is matched against `<a data-page="...">` links in the nav. Dropdown submenus use hover with a 150ms close delay.

### Team pages

`equipe-*.html` files are placeholder pages (8 total) sharing an identical structure. They all display "Contenu à venir".

### Important conventions

- Match dates use `DD/MM/YYYY` format throughout `data.js`
- The nav HTML is duplicated across all pages — any nav change must be applied to every `.html` file
- Tchalou's home team styling uses the CSS class `tchalou` / `tchalou-team`
- CSS color scheme: `--navy` (#01389F), `--gold` (#EED52A)
- Fonts: Oswald (headings) and DM Sans (body), loaded from Google Fonts
- Sponsor logos live in `images/sponsors/`
