<div align="center">
  <img src="public/icon-192.png" alt="Citrinitas icon" width="76" height="76" />
  <h1>Citrinitas</h1>
  <p>A tarot workbench built around public-domain historical decks and primary texts — for web browsers and Android.</p>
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
  <img src="docs/screenshots/mobile-showcase.png" alt="Citrinitas Android and mobile interface screens" width="100%" />
</p>

## Why I built it

Most tarot apps on mobile stores are packed with ads, daily-streak gimmicks, and paraphrased pop-divination blurbs. I wanted a quiet tool I would actually use for real readings: historically accurate decks, readable primary sources right beside the cards, unbiased shuffling, and a layout designed separately for phones rather than a squeezed desktop page.

Citrinitas runs as a web app in desktop and mobile browsers, and also packages into a standalone **Android app** (via Capacitor) with all card plates, literature, and fonts bundled inside the APK so it works completely offline without requiring a server.

## Screenshots

<p align="center">
  <img src="docs/screenshots/desktop-home.png" alt="Desktop resting table with floating 1909 deck" width="100%" />
</p>

<table>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-shelf.png" alt="Tradition shelf with aluminum tins" width="100%" />
      <br /><sub><strong>Tradition Shelf</strong> — Switch between Rider-Waite-Smith, Tarot de Marseille, and Sola-Busca.</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-reading.png" alt="Six-card Relation spread on dark emerald baize" width="100%" />
      <br /><sub><strong>Reading Table</strong> — Clean cloth layout with zoom controls, clarifiers, and AI prompt export.</sub>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/screenshots/desktop-inspector.png" alt="Card inspector monograph modal showing Waite 1910" width="100%" />
      <br /><sub><strong>Primary Sources</strong> — Direct Waite (1910), Book T, Papus (1889), and Sola-Busca references with original-language toggle.</sub>
    </td>
    <td width="50%">
      <img src="docs/screenshots/desktop-compendium.png" alt="Deck reference archive grid" width="100%" />
      <br /><sub><strong>Deck Reference</strong> — Filter all 78 cards by tradition, suit, element, or search term.</sub>
    </td>
  </tr>
</table>

## Features

- **Three historical traditions, five public-domain editions** — Each edition preserves its native card proportions without cropping.
- **Primary literature instead of filler text** — Reference Waite's *Pictorial Key to the Tarot* (1910), Golden Dawn *Book T* (1888), Papus's *Le Tarot des Bohémiens* (1889), and British Museum 1907 notes for Sola-Busca. Non-original UI languages include a one-tap toggle back to the source language.
- **Entropy-seeded shuffling** — Auto Shuffle (CSPRNG + interaction timing) and Manual Shuffle (deriving the seed from your own strokes and rhythm on the cloth), producing unbiased permutations and upright/reversed orientations via Fisher–Yates.
- **Desktop and mobile layouts** — Separate interaction structures for wide displays and portrait phones (bottom thumb-zone dock, full-width reading cloth, auto-retracting navigation during active spreads, swipeable card fan).
- **Spreads and physical deck logging** — Single, Three-Card, Holy Triangle, Choice, Relation (6-card), Celtic Cross, Freeform, plus a drag-and-drop custom spread editor. You can also log physical card draws without shuffling digitally.
- **Elemental dignities & export** — Adjacent elemental dignity checks, reading journal with post-reading outcome tracking, JSON backup/restore, PNG spread export, and structured Markdown / AI prompt copy.
- **Six interface languages** — `简体中文`, `English`, `日本語`, `Français`, `Español`, `Deutsch`.
- **Customization** — Four table materials/palettes, card back styles, optional ambient deck backdrop, UI scale presets (`Small / Medium / Large`), reduced-motion toggle, and custom deck image uploads.
- **Lightweight rendering** — Lazy-loaded route/literature chunks and `320px` thumbnail plates tuned for mid/low-end Android devices and Safari.

## Decks & Public-Domain Sources

Every image bundled in `public/cards/` is verified Public Domain and free for commercial use:

| Tradition | Edition in App | Origin & Archive | Status |
| --- | --- | --- | --- |
| Rider-Waite-Smith | Centennial Archival / 1909 Pam-A / Sepia Etching | Pamela Colman Smith & A. E. Waite (1909; CSS tone variants derived from the 1909 scans) | Public Domain |
| Tarot de Marseille | Jean Dodal (1701) | Lyon c. 1701, Bibliothèque nationale de France (BnF) via Wikimedia Commons | Public Domain |
| Tarot de Marseille | Nicolas Conver (1760) | BnF Gallica `btv1b10539497f` (Paul Marteau #411, 1760 Conver model) via Wikimedia Commons | Public Domain |
| Tarot de Marseille | Besançon (Lequart, 1890) | Lequart Paris c. 1890, BnF via Wikimedia Commons | Public Domain |
| Sola-Busca | 1491 Brera Illuminated / Copperplate Proofs | Ferrara c. 1491, Pinacoteca di Brera / British Museum 1907 catalogue via Wikimedia Commons | Public Domain |

## Development

### Web

Requires Node.js 18+.

```bash
npm install
npm run dev       # start local dev server (default port 5173)
npm run build     # type-check and build static bundle into dist/
npm run preview   # preview production build locally
```

The build outputs static files in `dist/`, ready to deploy on any web server or static host.

### Android (Capacitor)

Requires Android Studio (with Android SDK) and JDK 21.

```bash
npm run android:sync   # build dist/ and sync bundled offline assets into android/
npm run android:open   # open the project in Android Studio to run or build an APK
```

All card images, primary texts, and the bundled *Marcellus* wordmark font are packed inside the Android app, so it runs without needing an external server.

## Tech Stack

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Framer Motion · Capacitor (Android) · Dexie (IndexedDB) · Lucide Icons

Typography uses open-source **SIL OFL 1.1** fonts: *Marcellus* (wordmark, bundled locally), *Newsreader*, *DM Sans*, *IBM Plex Mono*, *Noto Sans/Serif SC*, *Noto Sans JP*, and *Shippori Mincho*.

## Disclaimer

Your actions in real life should be guided by good character and conscience, not by tarot cards or anything similar. Please do not draw repeatedly or let readings dictate decisions in a way that disrupts your everyday life.

Citrinitas is a reference and reflection tool based on historical decks and primary texts. It does not provide medical, legal, financial, or psychological advice, and you remain responsible for your own choices and actions.

## License & Trademark

- **Source code**: Released under the [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE). If you modify and deploy or distribute this software (including as a hosted web service), your changes must also be made available under AGPL-3.0.
- **Bundled card images**: Public Domain (see table above).
- **Name & brand**: The AGPL-3.0 license covers the source code only and does **not** grant trademark rights to the name **Citrinitas** or its logo lockup. Please use a different name if you publish a fork or derivative service.
- **Note on a future Pro edition**: Because the core codebase is authored solely by the maintainer, a separate commercial edition with additional features may be offered in the future under a separate license.

If you plan to open a pull request, please open an issue first to discuss scope and contribution terms.
