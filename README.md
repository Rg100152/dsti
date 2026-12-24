# Dig Site Tux Img (DSTI)

<p align="center">
  <img src="banner.png" alt="DSTI Banner" width="100%" />
</p>

<p align="center">
  <img src="logo.png" alt="DSTI Logo" width="96" />
</p>

<p align="center">
  <a href="https://rg100152.github.io/dsti/">
    <img src="https://img.shields.io/badge/%F0%9F%9A%80%20Live%20Site-Click%20Here-2563EB?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Site" />
  </a>
</p>

<p align="center">
  <img src="screenshot.png" alt="DSTI Screenshot" width="100%" />
</p>

> A fast, curated mega-directory of 500 essential image, AI art, photo editing, 3D asset, and dark-web aesthetic websites. Built with zero external API dependencies.

[![Live Site](https://img.shields.io/badge/Live%20Site-rg100152.github.io%2Fdsti-2563EB?style=for-the-badge)](https://rg100152.github.io/dsti/)
[![GitHub](https://img.shields.io/badge/GitHub-Rg100152%2Fdsti-181717?style=for-the-badge&logo=github)](https://github.com/Rg100152/dsti)

---

## 📖 About

**Dig Site Tux Img (DSTI)** is a static, single-page web directory that indexes **500 real image and visual tools** across 10 categories. It runs entirely in the browser with no backend, no database, and no external API calls.

## ✨ Features

- **500 indexed tools** across 10 categories (Stock Photos, AI Generators, Photo Editors, Compress & Convert, BG & Object Removal, 4K Upscale & Restore, Vectors & Illustrations, Icons & 3D Assets, Mockups & Design, Dark-Web & Dev Tools).
- **Live search** with a "Filter by Name Only" toggle and prefix matching.
- **Auto-suggest dropdown** (top 7 results) with yellow keyword highlighting and keyboard navigation (Arrow keys, Enter, Escape).
- **One-click copy** of any URL with a "Copied!" toast confirmation.
- **Dark mode by default** with a light mode toggle.
- **Random Tool** button and category pill filters.
- **Responsive glassmorphic table** with hover accents.
- **5-color palette**: Yellow, Red, Pink, White, Royal Blue.

## 🔄 Working Flow (DFD)

```mermaid
flowchart TD
    U[User Browser] -->|opens| P[index.html]
    P --> D[data.js: 500 entries]
    P --> S[script.js]
    S --> F[Filter by category / search]
    F --> T[Render table rows]
    U -->|types query| I[Search input]
    I --> N[Name-only toggle check]
    N -->|name only| M[Match name + URL prefix first]
    N -->|full search| X[Match name, URL, category, use-case]
    M --> A[Auto-suggest dropdown: top 7]
    X --> A
    A -->|select| R[Scroll to row + flash highlight]
    U -->|click Copy| C[Clipboard: URL copied + toast]
    U -->|click Visit| V[Open website in new tab]
    U -->|theme toggle| TH[Switch dark/light mode]
    U -->|Random Tool| RT[Pick random entry + open]
```

**Data flow summary:**

1. Browser loads `index.html`, `style.css`, `script.js`, and `data.js` (500 entries).
2. `script.js` reads `websitesData` and renders the table + category pills.
3. User types in the search box → `matches()` filters entries (name-only or full search).
4. `getSuggestions()` builds a top-7 auto-suggest list with prefix priority.
5. Selecting a suggestion scrolls to and highlights the matching table row.
6. Copy button writes the URL to the clipboard and shows a "Copied!" toast.
7. Visit button opens the tool's URL in a new tab.
8. Theme toggle switches `data-theme` and persists in `localStorage`.

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Markup | HTML5 |
| Styling | CSS3 (vanilla) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Space Grotesk, Plus Jakarta Sans, JetBrains Mono (Google Fonts) |
| Hosting | GitHub Pages |

No frameworks, no build tools, no dependencies.

## 📁 Project Structure

```
dsti/
├── index.html      # Page shell and layout
├── style.css       # Styling and themes
├── script.js       # Search, filters, interactions
├── data.js         # 500 website entries
├── logo.png        # Brand logo and favicon
└── README.md       # This file
```

## 🚀 Getting Started

### Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Rg100152/dsti.git
   cd dsti
   ```
2. Open `index.html` in any modern browser. No build step required.

### Deploy

The site is deployed via GitHub Pages. Any push to `main` updates the live site at:

**https://rg100152.github.io/dsti/**

## 🎨 Design

- **Brand**: Dig Site Tux Img (DSTI) — Tux penguin with yellow hard hat.
- **Tagline**: "Dig The Web For Image Tools :)"
- **Palette**: `#FACC15` Yellow · `#EF4444` Red · `#EC4899` Pink · `#FFFFFF` White · `#2563EB` Blue.
- **Fonts**: Space Grotesk (headings), Plus Jakarta Sans (body), JetBrains Mono (URLs/IDs/badges).

## 👤 Author

**Raj Gautam** (hacker001)

- GitHub: [@Rg100152](https://github.com/Rg100152)
- Email: graj13099@gmail.com
- Instagram: [@linux.userraj](https://instagram.com/linux.userraj)
- Location: Jaunpur, UP, India

## 📄 License

This project is open source and free to use.

---

*Digging deep into the WWW for the sharpest tools. Open-Source Spirit — Powered by opensource.*
