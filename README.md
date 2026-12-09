# KERN//QA — Minimalist Font Kerning & Multilingual Specimen Inspector

A zero-dependency, browser-based quality assurance tool for type designers and font engineers. Upload any `.ttf`, `.otf`, `.woff`, or `.woff2` file locally (nothing is sent to a server) to inspect spacing, highlight optical kerning collisions or wide gaps, and proof multilingual specimens.

## Features

- **Stacked Section Layout (No Dropdowns):** Scroll directly through **Uppercase**, **Lowercase**, **Uppercase + Lowercase**, and **Punctuation & Numerals** kerning matrices.
- **Full-Screen Pair Loupe Modal:** Click any pair to open an oversized baseline/x-height loupe view with **every pair from that section pinned in a scrollable strip above** for rapid comparison.
- **Automated Optical Spacing Detection:** Measures rendered glyph ink bounding boxes and advance widths to automatically flag **Collisions / Tight Pairs** and **Excessive Gaps**.
- **Automatic Language & Script Detection:** Probes uploaded fonts for Unicode script support (English/Latin Basic, Western European Diacritics, Central European Latin Extended, Cyrillic, Greek, and Turkish) and displays editable headings and paragraphs for every supported language.
- **Monochrome Light & Dark Mode:** High-contrast black-and-white interface with live font-size and tracking sliders.
- **JSON QA Report Export:** Export detected spacing errors and manually flagged pairs for fixing in Glyphs, FontLab, RoboFont, or FontForge.

## Quick Start (GitHub Pages Ready)

1. Push `index.html`, `styles.css`, `app.js`, and `README.md` to your GitHub repository.
2. Open **Settings → Pages** and deploy from the `main` branch root folder—no build step required.
3. Drag and drop any font file onto the page to begin inspecting.
