# Portfolio Landing Page

A modern, single-page personal portfolio built with **Vite**, **Tailwind CSS**, and **Sass**. Features responsive design, semantic HTML structure, and a clean CSS architecture combining utility-first styling with component abstraction.

## Project Overview

**Simon Jee's Portfolio** showcases:
- **Web Development Projects** — 4 project cards featuring game development and interactive media work
- **Game Design Experience** — Professional timeline of 6 roles at NCSOFT (2009–2022) with detailed job descriptions
- **Current Learning** — 3 timeline entries documenting ongoing education at BCIT
- **Contact & Links** — Professional profiles (GitHub, LinkedIn) and project links

**Design Highlights:**
- Fully responsive from mobile (320px) to desktop
- Semantic HTML5 structure (header, nav, main, footer)
- Interactive timeline with visual connecting lines
- Project cards with hover states and external links
- Accessible, scannable layout with clear visual hierarchy

## Quick Start

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev
```

The dev server runs at `http://localhost:5173` (or next available port) with hot module reloading.

### Build for Production

```bash
# Create optimized build
npm run build

# Preview production build locally
npm run preview
```

All static files output to `dist/` for deployment.

## Tailwind + Sass Strategy

This project demonstrates intentional separation of concerns between **Tailwind CSS** and **Sass**:

- **Tailwind → Layout & Spacing**: Utility classes handle flex/grid layouts, padding (`px-*`, `py-*`), margins, gaps, and responsive breakpoints (`sm:`, `md:`). This keeps markup flexible and reduces custom CSS for structural decisions.

- **Sass → Component Design**: Custom components (`.timeline`, `.timeline-item`, `.project-card`) use Sass features for abstraction—variables for colors (`$primary`, `$accent`), mixins for breakpoint-aware overrides (`@respond`), nesting with `&` for pseudo-elements, and placeholders (`%card-base`) extended via `@extend` to eliminate style repetition.

- **Variables as Single Source of Truth**: Design tokens (colors, spacing scale) defined in Sass partials (`_variables.scss`) and interpolated into CSS custom properties (`:root { --color-primary: #{v.$primary}; }`), enabling both Sass and Tailwind to reference the same system.

- **Responsive Architecture**: Tailwind provides mobile-first utilities; Sass mixins (`@include m.respond('md')`) handle component-level breakpoint overrides cleanly, avoiding scattered media queries in markup.

- **Maintainability & DRY**: Placeholder selectors reduce duplication—`.project-card` and `.timeline-item` share `.card-base` styles via `@extend`, while Sass nesting keeps related selectors organized and readable.

- **CSS Output Control**: By importing Tailwind directives (`@tailwind base/components/utilities`) after Sass `@use` rules, the final CSS layer properly—Tailwind's utilities override component styles, which override base styles, giving predictable cascade control.

## File Structure

```
.
├── index.html                 # Single-page portfolio markup
├── scripts/
│   └── main.js               # Entry point, imports Sass
├── style/
│   ├── style.scss            # Main stylesheet (Tailwind + Sass)
│   └── partials/             # Sass modules
│       ├── _variables.scss   # Design tokens (colors, spacing)
│       └── _mixins.scss      # Reusable utilities (@respond, @flex-center)
├── images/                   # Project & profile images
├── package.json              # Dependencies & build scripts
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS + Autoprefixer
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## Technologies

- **Vite 7.3.1** — Lightning-fast build tool & dev server
- **Tailwind CSS 3.4.1** — Utility-first CSS framework
- **Sass 1.97.3** — CSS preprocessor for variables, nesting, mixins
- **PostCSS** — CSS transformation pipeline
- **Autoprefixer** — Automatic vendor prefixes

## Development Notes

- **ES Modules**: `package.json` includes `"type": "module"` for native ES6 imports
- **Sass Ordering**: `@use` statements must appear before `@tailwind` directives in `style.scss`
- **Hot Reload**: Changes to `.html`, `.scss`, or `.js` files automatically refresh the browser
- **Mobile First**: Responsive utilities stack from small screens (`sm:`, `md:`) up

## Future Enhancements

- Add remaining project card images
- Expand experience timeline with additional roles or projects
- Add contact form or email integration
- Implement dark mode toggle
- Add project detail pages (optional, not required per assignment)

---

**Assignment**: A05 Portfolio Landing Page (BCIT SSDP-2850)  
**Built**: February 2026
**Type**: Individual, fork from A04 group repository
