# Organic Chemistry Hub — Interactive Revision & JEE CBT Platform

A zero-dependency, static multi-chapter web application built for fast revision and authentic JEE/NEET CBT mock practice. Works both **locally** (just open `index.html` in your browser) and hosted for free on **GitHub Pages**.

## Included in Chapter 01 — IUPAC Nomenclature
- **11 Complete Revision Topics** with OP Points, Priority Tables, Special Suffixes, Common Names (all blank slots filled in), and click-to-reveal inline naming drills.
- **24 Embedded Concept Questions (C.Q. 1–24)** with instant option feedback, bookmarks, and collapsible **Show Answer & Explanation** drawers verified against NCERT Class 11 & official JEE/NEET keys.
- **50-Question JEE CBT Mock Test** (`+4` correct, `-1` wrong, `0` skipped; max 200 marks):
  - **Open Count-Up Stopwatches:** Overall elapsed time + exact per-question stopwatch (pauses when leaving a question, resumes on revisit) with Green (`<=60s`), Amber (`61–90s`), and Red (`>90s`) pace indicators.
  - **Official JEE Palette:** Answered (Green), Not Answered (Red), Marked for Review (Purple), Answered & Marked (Purple + Green dot), Not Visited (Grey).
  - **Post-Test Analytics:** Total score, accuracy %, SVG Donut breakdown, Per-Question Time Bar Chart, filterable solution review (`Incorrect`, `Skipped`, `Correct`, `Slow >60s`), and one-click **Retry Wrong & Skipped Only**.
- **100% Accurate Structures:** All 110 chemical structures extracted cleanly from the source PDF with zero watermarks.

## Host on GitHub Pages (2 Minutes)
1. Create a new public repository on GitHub (e.g., `organic-chem-hub`).
2. Unzip `organic-chem-hub.zip` and upload all files/folders inside `organic-chem-hub/` (`index.html`, `chapter.html`, `css/`, `js/`, `data/`, `assets/`, `README.md`) to the root of the repository.
3. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Your site will be live at `https://<your-username>.github.io/organic-chem-hub/`.

## Adding Future Chapters (Chapter 02, 03, ...)
1. Add the new chapter's extracted structure images into `assets/ch02/`.
2. Add the new chapter's data file as `data/ch02-<slug>.js` registering onto `window.CHAPTER_DATA['02-<slug>']`.
3. Append one metadata entry to `data/chapters.js`.
All UI, timers, JEE palette, analytics, and `localStorage` tracking automatically work for every new chapter!
