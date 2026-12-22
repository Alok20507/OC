# OC Organic Revision

A clean, monochrome multi-chapter workspace for organic chemistry revision, concept questions, and timed mock practice. Live on Vercel (`https://oc-organic-revision.vercel.app/`) and GitHub Pages (`https://alok20507.github.io/OC/`).

## Features
- **Exact PDF-Order Revision:** One concept at a time with concept questions placed inline right below their concept, matching the source PDF page-by-page.
- **Completion Gate & Auto-Mark:** Moving to the next concept requires answering that part's concept questions first and automatically marks the concept revised.
- **Verified Answers & Monochrome Diagrams:** Inline SVG chemical structures and extracted PDF diagrams adapt seamlessly to light and dark modes.
- **Shuffled Retests & Exact Remapping:** 2nd+ attempts and focused retries shuffle both questions and independent options with exact original-index answer mapping.
- **Dashboard & Comparison:** KPI summary, accuracy trend chart, latest-vs-previous attempt comparison (`Score Δ`, `Fixed`, `Regressed`, `Still Wrong`), full test history, and star-saved questions.
- **Neon Cloud Sync:** Backed by a dedicated Neon Postgres database + Node 24 Neon Function (`backend/`) so progress syncs across Mac and phone with one username/password.

## Adding Chapter 02 (GOC)
1. Place extracted images in `assets/ch02/`.
2. Add `data/ch02-goc.js` registering onto `window.CHAPTER_DATA['02-goc']`.
3. Add one chapter metadata entry in `data/chapters.js`.
