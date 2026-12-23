# LayoutForge — HTML/CSS Layout Generator

A modern, beginner-friendly frontend web application for visually designing responsive webpage layouts, inspecting live syntax-highlighted HTML5 & CSS3 code, checking accessibility, and exporting clean reusable files.

---

## Features

### Core Features
- **10 Predefined Responsive Layout Templates**
  1. Single-column layout
  2. Two-column layout
  3. Three-column layout
  4. Navbar + Cards
  5. Sidebar + Content
  6. Header + Content + Footer
  7. Landing page
  8. Image gallery
  9. Dashboard
  10. Portfolio
- **Isolated Live Preview** — Instant rendering inside a sandboxed `<iframe>` (`sandbox=""`) with zero runtime script risk.
- **Responsive Viewport Switcher** — Test Desktop (Fluid), Tablet (`768px`), and Mobile (`375px`) sizes live.
- **Full Visual Customization** — Color pickers & presets, font family/size/weight/line-height, margins, padding, gaps, border radius, and shadows.
- **Clean Code Generation** — Generates readable, semantic HTML5 and CSS3 with CSS custom properties, Flexbox, CSS Grid, and responsive breakpoints.
- **Prism.js Syntax Highlighting** — View `index.html`, `styles.css`, or a combined single-file HTML bundle.
- **One-Click Copy, Download & Reset** — Copy HTML/CSS, download individual files, or reset to defaults.
- **Dark & Light Studio Themes** — Persisted automatically in `localStorage`.

### Advanced Features
- **Drag-and-Drop Custom Blocks** — Add, toggle, edit, and reorder Hero, Feature Grid, Stats Row, Testimonial, CTA Banner, Newsletter, and Contact blocks.
- **AI-Powered Layout Suggestions** — Client-side smart recommendation engine tailored by project goal and dark/light preference (zero API key required).
- **Custom Gradient Generator** — Linear & radial gradients with angle control, color stops, presets, target selector, and CSS copy button.
- **Undo & Redo History** — Full stack with `Ctrl+Z` / `Ctrl+Y` keyboard shortcuts.
- **Live Editable Code Editor** — Switch from Prism.js viewer to direct HTML/CSS editing synced with the live preview.
- **Save & Load Projects** — Store named projects in `localStorage`, plus JSON export/import with schema validation.
- **ZIP File Export** — Bundle `index.html`, `styles.css`, and `README.txt` into a single `.zip` using JSZip.
- **Accessibility Checker** — Live WCAG 2.1 contrast ratio audit (AA/AAA), heading & landmark checks, image `alt` checks, and one-click auto-fixes.
- **Full-Screen Preview** — Expand the preview canvas to fill the screen (`Esc` to exit).
- **Animations & Hover Effects** — Configurable card hover and entrance animations honoring `prefers-reduced-motion`.

---

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 + TypeScript | Modular UI architecture & type safety |
| Vite 6 | Fast dev server & optimized static build |
| HTML5 & CSS3 (Grid / Flexbox) | Generated semantic layouts & studio styling |
| Prism.js | Syntax highlighting for HTML & CSS |
| JSZip | One-click `.zip` project export |
| Lucide React | Crisp studio UI icons |
| Browser `localStorage` | Persistent preferences & saved projects |

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested with Node v22)
- npm 9+

### Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/cmkgt/web-application-development-using-ai.git
cd web-application-development-using-ai

# 2. Install dependencies
npm install

# 3. (Optional) Copy environment variables template
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

### Build for Production

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Environment Variables

Copy `.env.example` to `.env.local` if you want to override optional defaults. No secrets are required to run LayoutForge locally.

| Variable | Description |
| --- | --- |
| `VITE_APP_NAME` | Optional display title override (`LayoutForge`) |
| `VITE_AI_SUGGESTION_ENDPOINT` | Optional custom endpoint for external AI layout suggestions |
| `VITE_AI_SUGGESTION_KEY` | Optional API key placeholder for a custom backend |

> Never commit `.env` or `.env.local` files to version control.

---

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages deployment workflow
├── .env.example                   # Environment variable placeholders
├── index.html                     # App entry HTML
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── components/
    │   ├── AboutView.tsx
    │   ├── BottomToolbar.tsx
    │   ├── CodePanel.tsx
    │   ├── ErrorBoundary.tsx
    │   ├── LeftPanel.tsx
    │   ├── PreviewPanel.tsx
    │   ├── ProjectsModal.tsx
    │   ├── TemplatesView.tsx
    │   ├── TemplateWireframe.tsx
    │   └── TopNav.tsx
    ├── data/templates.ts          # All 10 templates, palettes, fonts & blocks
    ├── hooks/useHistoryState.ts   # Undo / Redo state manager
    ├── styles/app.css             # Studio light/dark theme & Prism tokens
    ├── types/layout.ts            # TypeScript interfaces
    ├── utils/
    │   ├── accessibility.ts       # WCAG 2.1 checker
    │   ├── aiSuggestions.ts       # Smart layout suggestion engine
    │   ├── codeGenerator.ts       # Clean HTML5 & CSS3 generator
    │   ├── color.ts               # Contrast math & sanitization
    │   ├── export.ts              # Copy, download & ZIP export
    │   └── storage.ts             # Safe LocalStorage persistence
    ├── App.tsx
    └── main.tsx
```

---

## Deployment (GitHub Pages)

This repository includes `.github/workflows/deploy.yml` configured with `base: './'` in `vite.config.ts`.
To deploy on GitHub Pages:
1. Open the repository **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` — the site builds and deploys automatically.

---

## License

Built for educational demonstration and rapid frontend prototyping. Free to use and customize.
