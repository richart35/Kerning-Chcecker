# KERN//LAB — Optical & Mathematical Kerning Inspector

**KERN//LAB** is a 100% client-side typographic kerning and spacing audit tool built as a single-file web application. Drop in any `.ttf`, `.otf`, or `.woff` font to inspect OpenType `GPOS` and legacy `kern` tables, test live multilingual specimens, measure sidebearings, and export diagnostic reports for **FontLab 8**, **Glyphs 3**, and **FontForge**.

---

## Features

### 1. Client-Side Font Loading & OpenType Parsing
* **Drag-and-Drop or File Picker:** Supports `.ttf`, `.otf`, and `.woff` files directly in the browser—no server upload required.
* **GPOS & Legacy `kern` Support:** Parses OpenType `GPOS` PairPos lookups (Format 1 single pairs, Format 2 class-based kerning, and Lookup Type 9 extensions) with automatic fallback to legacy `kern` tables.
* **Live Summary Stats:** Displays the loaded typeface name, active pairs checked, supported glyphs, and flagged spacing anomalies.

### 2. Script Toggles & Anomaly Diagnostics
* **Script Filters:** Toggle **Cyrillic** and **Greek** sections alongside **Latin**, or enable **Highlight Errors Only** to focus exclusively on flagged pairs.
* **Named Anomaly Classification:** Automatically classifies flagged pairs into actionable categories:
  * **TOO CLOSE:** Tight overlap or potential collision based on net sidebearing gap.
  * **TOO FAR:** Wide optical gap with zero kerning on diagonal or overhang pairs.
  * **EXTREME KERN:** Unusually large kerning adjustments (`> 220` units).

### 3. Display Headings & Body Paragraphs (Section 01)
* **Live Editable Inspector:** Click any heading or paragraph specimen to open a full-window inspector where you can type directly (`contenteditable`) with real-time kerning error and missing-glyph highlighting.
* **15+ Language Presets:** Quickly test diacritics and kerning rhythm across **English, Spanish, French, German, Portuguese, Italian, Polish, Turkish, Dutch, Czech, Slovak, Hungarian, Bosnian, Cyrillic,** and **Greek**.
* **Layout Controls:** Adjust paragraph count (`1–6`), switch optical size presets (`14px`, `18px`, `36px`, `72px`), zoom with the scroll wheel, and pan by dragging.

### 4. Categorized & Extracted Kerning Grids (Sections 02–08)
* **Curated Categories:**
  * `02 / Uppercase Pairs`
  * `03 / Uppercase + Lowercase`
  * `04 / Lowercase Pairs`
  * `05 / Punctuation & Numerals`
  * `06 / Cyrillic Pairs`
  * `07 / Greek Pairs`
* **08 / All Font Kerning Pairs:** Automatically extracts and displays up to 600 explicit `GPOS` and `kern` pairs directly from the loaded font.

### 5. Full-Window Pair Inspector Modal
* **KERN: ON / OFF Toggle & Ghost Diff:** Smoothly interpolates the second glyph between its unkerned (`0 u`) and kerned positions while rendering a translucent red ghost overlay at the unkerned baseline so you can see the exact visual shift.
* **Sidebearings & Intersection Readout:** Click **SHOW SIDEBEARINGS** to display bounding guides and exact UPM metrics (`LSB`, `RSB`, `Advance Width`), kerning side (`left`, `right`, or `both`), and net gap / overlap.
* **True Typographic Metric Guides:** Displays `CAP`, `x-H`, and `BASE` guide lines calculated from the font's OS/2 and ascender/descender metrics.
* **Custom Pair Input & Navigation:** Type any 2-character pair directly into the `PAIR:` input, or navigate with `←` / `→` arrow keys and the bottom pair strip.

### 6. Class-Based Kerning Strings & Proofing Text (Section 09)
* **Recommended Latin Extended Kerning Classes:** Reference tables for Uppercase and Lowercase Left-Side and Right-Side kerning classes, expandable to Latin Extended characters.
* **Export Kerning Classes (`.json`):** Download `latin_extended_kerning_classes.json` with a pop-up import guide for **FontLab 8**, **Glyphs 3**, and **FontForge**.
* **Step-by-Step Proofing Strings:** Includes Lowercase, Uppercase, Uppercase + Lowercase, and full multilingual proofing/pangram text. Click any card to inspect it in read-only mode with error highlights, or use **COPY TEXT** to paste directly into your font editor.

### 7. Audit Report Export (`.json`)
* Export a structured `.json` kerning audit report containing pair values, support status, and diagnostic notes, accompanied by import instructions for **FontLab 8**, **Glyphs 3**, and **FontForge** and a backup reminder.

---

## Credits

Created by **Richard Demeter** — [rdemeter.co.uk](https://rdemeter.co.uk)