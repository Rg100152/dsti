# Software Requirements Specification (SRS)

**Project:** Dig Site Tux Img (DSTI) — Image Tools & Visual Resources Directory
**Version:** 1.0
**Date:** 2026-12-25
**Author:** Raj Gautam (Rg100152 / rg1234)
**Repository:** https://github.com/Rg100152/dsti
**Live Site:** https://rg100152.github.io/dsti/

---

## 1. Introduction

### 1.1 Purpose
This SRS describes the functional and non-functional requirements of DSTI. DSTI is a static, single-page web directory of 500 image, AI art, editing, 3D, and dark-web aesthetic websites.

### 1.2 Scope
- A frontend-only directory with no backend and no external API dependencies.
- 500 curated entries across 10 categories.
- Live search, auto-suggest, category filters, copy-to-clipboard, theme toggle, and a random-tool picker.
- Hosted on GitHub Pages.

### 1.3 Definitions
- **DSTI**: Dig Site Tux Img.
- **Entry**: One website record (id, name, url, category, use, tag).
- **Category**: One of the 10 tool groups.
- **Theme**: Dark mode (default) or light mode.

### 1.4 References
- README.md (project overview)
- index.html, style.css, script.js, data.js (source files)

---

## 2. Overall Description

### 2.1 Product Perspective
DSTI is a standalone static web application. It runs in any modern browser with no server.

### 2.2 Product Functions
- Display 500 entries in a 5-column table.
- Filter entries by category pill.
- Search by name, URL, category, or use-case.
- Name-only filter mode with prefix priority.
- Auto-suggest dropdown (top 7) with keyboard navigation.
- Copy URL to clipboard with a "Copied!" toast.
- Open a website in a new tab.
- Pick a random tool.
- Toggle between dark and light themes.

### 2.3 User Classes
- **Visitor**: Any user browsing the directory. No login required.

### 2.4 Operating Environment
- Modern browsers (Chrome, Firefox, Edge, Safari).
- Desktop and mobile viewports.
- GitHub Pages hosting.

### 2.5 Constraints
- No backend, no database, no external APIs.
- Pure HTML5, CSS3, Vanilla JavaScript.
- Must load all 500 entries without truncation.

### 2.6 Assumptions
- JavaScript is enabled in the browser.
- Network access is available for Google Fonts and entry URLs.

---

## 3. Functional Requirements

### 3.1 Data Management
- **FR-1**: The system shall load 500 entries from `data.js`.
- **FR-2**: Each entry shall have id, name, url, category, use, and tag.
- **FR-3**: IDs shall be unique and range from 1 to 500.

### 3.2 Display
- **FR-4**: The system shall render a table with columns: ID, Website & Direct URL, Category, Website Use/Function, Status & Action.
- **FR-5**: The system shall show a "500 Sites Indexed" badge.
- **FR-6**: The system shall show category pills with counts.

### 3.3 Search and Filter
- **FR-7**: The system shall filter the table in real time as the user types.
- **FR-8**: The system shall provide a "Filter by Name Only" toggle (default on).
- **FR-9**: In name-only mode, prefix matches shall rank first, then substring matches.
- **FR-10**: In full mode, search shall match name, URL, category, use-case, and tag.
- **FR-11**: The system shall show an auto-suggest dropdown with up to 7 results.
- **FR-12**: Each suggestion shall show ID, name (typed chars highlighted), category pill, summary, and an Open link.
- **FR-13**: The system shall support ArrowUp, ArrowDown, Enter, and Escape keys.
- **FR-14**: Selecting a suggestion shall scroll to and flash-highlight the table row.
- **FR-15**: A clear (×) button shall reset the search.
- **FR-16**: A "Dig Now!" button shall trigger the search.

### 3.4 Actions
- **FR-17**: The Copy button shall copy the URL to the clipboard.
- **FR-18**: A yellow "Copied!" toast shall appear on copy.
- **FR-19**: The Visit button shall open the URL in a new tab.
- **FR-20**: The Random Tool button shall open a random entry's URL.
- **FR-21**: Category pills shall filter the table by category.

### 3.5 Theme
- **FR-22**: The system shall default to dark mode.
- **FR-23**: The system shall provide a light mode toggle.
- **FR-24**: The theme choice shall persist in localStorage.

### 3.6 Status Line
- **FR-25**: The system shall show "Showing X of 500 verified tools."

---

## 4. Non-Functional Requirements

- **NFR-1 Performance**: The table shall render 500 rows without noticeable delay.
- **NFR-2 Usability**: The UI shall be responsive on mobile and desktop.
- **NFR-3 Accessibility**: Interactive elements shall have labels and keyboard support.
- **NFR-4 Maintainability**: Data shall be stored in a single `data.js` file.
- **NFR-5 Compatibility**: The site shall work in Chrome, Firefox, Edge, and Safari.
- **NFR-6 No dependencies**: No external libraries or APIs.

---

## 5. Data Model

### 5.1 Entry
| Field | Type | Description |
|-------|------|-------------|
| id | number | Unique index (1–500) |
| group | string | Source group |
| name | string | Website name |
| url | string | Direct URL |
| category | string | Category name |
| tag | string | Short tag (e.g., HD FREE, AI POWERED) |
| tagColor | string | Color hint |
| use | string | Short use-case description |

### 5.2 Categories (10)
Stock Photos, AI Generators, Photo Editors, Compress & Convert, BG & Object Removal, 4K Upscale & Restore, Vectors & Illustrations, Icons & 3D Assets, Mockups & Design, Dark-Web & Dev Tools.

---

## 6. Use Cases

### UC-1: Search for a tool
- Actor: Visitor
- Flow: Type query → table filters → suggestions appear → select → scroll/highlight.

### UC-2: Copy a URL
- Actor: Visitor
- Flow: Click Copy → clipboard updated → toast shown.

### UC-3: Visit a tool
- Actor: Visitor
- Flow: Click Visit/Open → new tab opens.

### UC-4: Filter by category
- Actor: Visitor
- Flow: Click category pill → table filters.

### UC-5: Switch theme
- Actor: Visitor
- Flow: Click Light/Dark → theme changes → persisted.

### UC-6: Random tool
- Actor: Visitor
- Flow: Click Random Tool → random entry opens.

---

## 7. Constraints and Limitations
- Static hosting only (GitHub Pages).
- No user accounts or saved state beyond theme preference.
- URLs depend on third-party sites being live.

---

## 8. Acceptance Criteria
- All 500 entries render without truncation.
- Search returns results in under 100 ms.
- Copy and toast work in Chrome and Firefox.
- Theme persists across reloads.
- No console errors on load.
