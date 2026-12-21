<div align="center">
  <img src="public/icon-192.png" alt="Citrinitas icon" width="76" height="76" />
  <h1>Citrinitas</h1>
  <p>A tarot workbench built around public-domain historical decks and classic reference texts, for web browsers and Android.</p>
  <p>
    <strong>English</strong> · <a href="README.zh-CN.md">简体中文</a>
  </p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-2d4a3d?style=flat-square" alt="AGPL-3.0 License" /></a>
    <img src="https://img.shields.io/badge/decks-Public%20Domain-8c7848?style=flat-square" alt="Public Domain Decks" />
    <img src="https://img.shields.io/badge/platforms-Web%20%7C%20Android-2d4a3d?style=flat-square" alt="Web and Android" />
    <img src="https://img.shields.io/badge/languages-6-2d4a3d?style=flat-square" alt="6 Languages" />
  </p>
</div>

<br />

<p align="center">
  <img src="docs/screenshots/mobile-showcase.png" alt="Citrinitas mobile interface" width="100%" />
</p>

> **Disclaimer** — Tarot readings are best treated as a tool for reflection rather than something to rely on for everyday decisions. Real-life choices come down to good character and conscience; please take readings lightly and avoid drawing repeatedly when a question weighs on you. Citrinitas is a reference app built around historical decks and texts, and does not provide medical, legal, financial, or psychological advice.

## Overview

Most tarot apps are cluttered with ads, made-up daily readings, and overly subjective card summaries. Citrinitas keeps things focused on the cards: uncropped historical scans, interpretations drawn directly from public-domain books and reference works, unbiased shuffling, and separate layouts for desktop screens and portrait phones.

It runs in desktop and mobile browsers (ready to host on any web server) and also builds as a standalone **Android app** via Capacitor. All card images, reference texts, and the wordmark font are bundled inside the APK so it works completely offline. An early test build is available on the [Releases](https://github.com/DHCPSV/citrinitas_tarot/releases) page.

## Screenshots

<p align="center">
  <img src="docs/screenshots/desktop-home.png" alt="Desktop home view with the 1909 deck" width="100%" />
</p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-shelf.png" alt="Deck selection shelf showing three tarot traditions" width="100%" />
      <br /><sub><strong>Deck Selection</strong> — Switch between Rider-Waite-Smith, Tarot de Marseille, and Sola-Busca editions.</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-reading.png" alt="Six-card Relation spread on the reading table" width="100%" />
      <br /><sub><strong>Reading Table</strong> — Zoom/pan controls, clarifier cards, PNG export, and structured text copy for AI tools.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-inspector.png" alt="Card reference modal showing Waite 1910 text" width="100%" />
      <br /><sub><strong>Card Reference</strong> — Waite (1910), Book T, Papus (1889), and Sola-Busca notes with a toggle back to the source language.</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-compendium.png" alt="Browseable 78-card deck archive" width="100%" />
      <br /><sub><strong>Deck Browser</strong> — Filter all 78 cards by tradition, suit, element, or search term.</sub>
    </td>
  </tr>
</table>

## Features

- **Three traditions, five public-domain editions** — Each deck keeps its original aspect ratio without cropping.
- **Texts from published books & public-domain sources** — Drawn directly from A. E. Waite's *The Pictorial Key to the Tarot* (1910), Golden Dawn *Book T* (1888), Papus's *Le Tarot des Bohémiens* (1889), and the British Museum 1907 catalogue notes for Sola-Busca. When reading in a translated UI language, you can toggle back to the source language in one tap.
- **Unbiased shuffling** — Auto Shuffle combines Web Crypto randomness with interaction timing; Manual Shuffle derives a seed from your strokes across the table. Both use Fisher–Yates to produce unbiased card order and upright/reversed orientations.
- **Dedicated desktop and mobile layouts** — Portrait phones use a bottom action bar, collapsible navigation during active readings, and a swipeable fan drawer rather than shrinking the desktop UI.
- **Spreads and physical deck logging** — Includes Single, Three-Card, Holy Triangle, Choice, Relation (6-card), Celtic Cross, Freeform, and a drag-and-drop custom spread editor. You can also record pulls from a physical deck.
- **Dignities, journal, and export** — Checks adjacent elemental dignities, stores readings with follow-up status notes, supports JSON backup/restore, exports spread images as PNG, and copies structured Markdown prompts for external AI tools.
- **Six interface languages** — `简体中文`, `English`, `日本語`, `Français`, `Español`, `Deutsch`.
- **Appearance and settings** — Four table palettes, selectable card backs, an optional ambient card backdrop, UI scale presets (`Small / Medium / Large`), reduced-motion mode, and custom deck image uploads.
- **Performance** — Code-split views and `320px` thumbnails keep scrolling and animations smooth on older Android phones and Safari.

## Decks & Sources

All card images in `public/cards/` come from public-domain historical editions:

| Tradition | Edition | Source | License |
| --- | --- | --- | --- |
| Rider-Waite-Smith | Centennial Archival / 1909 Pam-A / Sepia Etching | Pamela Colman Smith & A. E. Waite (1909; alternate tones are CSS filters on the 1909 scans) | Public Domain |
| Tarot de Marseille | Jean Dodal (1701) | Lyon, c. 1701 — Bibliothèque nationale de France (BnF) via Wikimedia Commons | Public Domain |
| Tarot de Marseille | Nicolas Conver (1760) | BnF Gallica `btv1b10539497f` (Paul Marteau #411, 1760 Conver model) via Wikimedia Commons | Public Domain |
| Tarot de Marseille | Besançon (Lequart, 1890) | Lequart, Paris, c. 1890 — BnF via Wikimedia Commons | Public Domain |
| Sola-Busca | 1491 Brera Illuminated / Copperplate Proofs | Ferrara, c. 1491 — Pinacoteca di Brera / British Museum 1907 catalogue via Wikimedia Commons | Public Domain |

## Development

### Web

Requires Node.js 18+.

```bash
npm install
npm run dev       # start dev server on port 5173
npm run build     # type-check and build static files into dist/
npm run preview   # preview the production build locally
```

`dist/` contains plain static files and can be hosted on any web server or static hosting service.

### Android (Capacitor)

Requires Android Studio (with Android SDK) and JDK 21.

```bash
npm run android:sync   # build dist/ and copy assets into android/
npm run android:open   # open the Android project in Android Studio
```

All card images, texts, and the *Marcellus* wordmark font are packed inside the Android app, so it runs without an internet connection or external server.

## Tech Stack

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Framer Motion · Capacitor (Android) · Dexie (IndexedDB) · Lucide Icons

Fonts (all **SIL OFL 1.1**): *Marcellus* (bundled locally for the wordmark), *Newsreader*, *DM Sans*, *IBM Plex Mono*, *Noto Sans/Serif SC*, *Noto Sans JP*, and *Shippori Mincho*.

## License & Trademark

- **Source code**: [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE). Modified versions that are distributed or run as a hosted web service must also be released under AGPL-3.0.
- **Bundled card images**: Public Domain (see table above).
- **Name and logo**: AGPL-3.0 applies only to the source code and does **not** grant permission to use the **Citrinitas** name or logo. If you publish a fork or derivative app, please use a different name.
- **Future Pro edition**: This repository is maintained by a single author, and a separate commercial edition with extra features may be released later under a separate license.

If you plan to submit a pull request, please open an issue first to discuss the change and contribution terms.
