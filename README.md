# Developer Portfolio — Technical Architecture & Engineering Overview

[![Live Deployment](https://img.shields.io/badge/Live-maryam--emad.surge.sh-4F46E5?style=for-the-badge)](https://maryam-emad.surge.sh)
[![React](https://img.shields.io/badge/React-19.3.0-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

A performance-oriented, data-driven single-page web application built with **React 19**, **Vite 8**, **Tailwind CSS 3**, and **Framer Motion 13**. Designed around aggressive bundle splitting, zero-re-render scroll effects, zero-flash Light/Dark theming, and resilient client-side fallbacks.

---

## Tech Stack & Exact Versions

| Layer | Package / Tool | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Runtime** | Node.js | `v24.19.0` | Build & tooling runtime |
| **UI Framework** | `react` / `react-dom` | `19.3.0` | Component architecture, `React.lazy`, `Suspense`, `createPortal`, `memo` |
| **Bundler & Dev Server** | `vite` | `8.3.1` | ESNext bundling, CSS code-splitting, manual chunking |
| **React Compiler / SWC Plugin** | `@vitejs/plugin-react` | `6.1.1` | Fast Refresh & JSX transform |
| **Styling Engine** | `tailwindcss` | `3.4.17` | Utility-first styling with `darkMode: 'class'` |
| **CSS Processing** | `postcss` / `autoprefixer` | `8.5.28` / `10.6.1` | CSS transformation & vendor prefixing |
| **Animations** | `framer-motion` | `13.4.6` | `layoutId` shared filter transitions & modal enter/exit animations |
| **Icons** | `lucide-react` | `1.49.0` | Tree-shakeable vector UI icons |
| **Contact Transport** | `@emailjs/browser` | `4.4.1` | Client-side SMTP relay with `mailto:` fallback |
| **Linter** | `oxlint` | `1.86.0` | Fast static analysis (`react` + `oxc` plugins) |
| **Image Tooling** | `sharp` | `0.35.5` | Local WebP/image asset optimization |
| **Static Hosting** | `surge` | `0.58.1` | Production CDN deployment (`maryam-emad.surge.sh`) |

---

## Key Engineering Strengths

### 1. Performance & Bundle Optimization
- **Route-Free Section Code-Splitting (`src/App.jsx`, `vite.config.js`)**:
  - Eagerly loads only the above-the-fold `Hero` section on initial paint.
  - Lazily splits all five below-the-fold sections (`About`, `Skills`, `Projects`, `EducationAchievements`, `Contact`) using `React.lazy` and `Suspense`.
  - Isolates `framer-motion` into a dedicated Rollup manual chunk (`manualChunks`) with `target: 'esnext'` and `cssCodeSplit: true` enabled in `vite.config.js`.
- **Zero-CLS Skeleton Reservation & Intent Prefetching (`src/App.jsx`)**:
  - `SectionSkeleton` reserves explicit minimum section heights and mounts real anchor IDs (`#about`, `#skills`, `#projects`, `#education-achievements`, `#contact`) immediately so deep-link hash navigation works even before lazy chunks finish loading.
  - Below-the-fold chunks are prefetched on first user interaction (`scroll`, `touchstart`, `mousemove` with `{ passive: true, once: true }`) or during browser idle time via `requestIdleCallback`.
- **Single Shared `IntersectionObserver` (`src/hooks/useScrollReveal.js`)**:
  - Replaces per-component observers with one singleton `IntersectionObserver` instance and a `WeakMap` callback registry.
  - Unobserves elements immediately after first reveal (`once: true`) and falls back gracefully when `IntersectionObserver` is unavailable (`.no-io` / `.no-js` CSS rules).
- **Zero-Re-Render Scroll Telemetry (`src/App.jsx`, `src/components/ScrollToTop.jsx`)**:
  - Scroll progress bar mutates `transform: scaleX(...)` directly on a DOM `ref` inside `requestAnimationFrame` with passive listeners—zero React state updates during scroll.
- **GPU-Safe Background & Card Surfaces (`src/components/BackgroundBlobs.jsx`, `src/index.css`)**:
  - Uses static layered CSS radial gradients and dot-grid patterns instead of expensive runtime `backdrop-filter` blurs across dozens of cards (reserving `backdrop-filter` solely for the sticky navbar and modal backdrop).
- **Non-Blocking Fonts & LCP Preload (`index.html`)**:
  - Preloads `/profile.webp` with `fetchpriority="high"` and loads Google Fonts asynchronously (`media="print" onload="this.media='all'"`).

### 2. Zero-Flash Dual-Theme Architecture (Light & Dark Mode)
- **CSS Custom Properties + Tailwind Class Strategy (`src/index.css`, `tailwind.config.js`)**:
  - Semantic surface, border, scrollbar, and shadow variables under `:root` (Light) and `.dark` (Dark) paired with Tailwind `dark:` variants.
- **Pre-Render Theme Boot (`index.html`, `src/hooks/useTheme.js`)**:
  - An inline synchronous `<script>` inside `<head>` resolves `localStorage('portfolio-theme')` or `prefers-color-scheme` and applies `.dark` and `color-scheme` before first paint, eliminating FOUC (Flash of Unstyled Content).
  - `useTheme` keeps DOM classes, `localStorage`, and `<meta name="theme-color">` synchronized across toggles in both desktop and mobile navigation bars.

### 3. Resilient Client-Side Architecture & UX
- **Single Source of Truth (`src/data/portfolio.js`)**:
  - Decouples all domain data (profile metadata, skill groups, projects, pipeline stages, metrics, certifications) from UI components; project filter tabs are derived dynamically from `projectsData`.
- **On-Demand Modal Portal & Pipeline Inspection (`src/sections/Projects.jsx`, `src/components/ProjectModal.jsx`)**:
  - Main page keeps scan density compact (featured spotlight + responsive 2-column grid + conditional media rendering), while `ProjectModal` renders via `ReactDOM.createPortal` on `document.body` with `Escape`-key handling, body scroll locking, 5-stage system architecture pipelines, and a fullscreen image lightbox.
- **Cross-Host Blob CV Download (`src/utils/downloadCv.js`)**:
  - Dynamically imports a base64-encoded PDF chunk (`cvData.js`), decodes it to a `Uint8Array` `Blob` (`application/pdf`), and triggers an instant client-side download—preventing failures on static hosts that restrict direct PDF serving, with `/cv.pdf` fallback.
- **Fault-Tolerant Contact Pipeline (`src/sections/Contact.jsx`)**:
  - Integrates `@emailjs/browser` (`v4.4.1`) and automatically falls back to a pre-populated `mailto:` draft if environment keys are unconfigured or network delivery fails.
- **Motion & Accessibility Compliance (`src/index.css`, `src/hooks/useLowPower.js`)**:
  - Honors `prefers-reduced-motion: reduce` globally in CSS and JS, supports skip-to-content navigation, semantic ARIA attributes, and JSON-LD `Person` structured metadata (`index.html`).

---

## Project Structure

```text
Portfolio/
├── index.html                        # Pre-render theme script, font preload, OG/Twitter tags & JSON-LD
├── vite.config.js                    # Vite 8 ESNext build, CSS splitting & manual framer-motion chunking
├── tailwind.config.js                # Class-based dark mode, custom palette, font families & keyframes
├── .oxlintrc.json                    # Oxlint rules (react + oxc plugins)
├── .env.example                      # EmailJS environment variable template
├── public/                           # Static icons, og-image.png, sitemap.xml, robots.txt & CV PDFs
└── src/
    ├── main.jsx                      # React 19 root mount
    ├── App.jsx                       # Lazy section orchestration, reserved skeletons, scroll progress bar
    ├── index.css                     # Light/Dark CSS variables, component utilities & scroll-reveal CSS
    ├── data/portfolio.js             # Central typed-shape content & project definitions
    ├── hooks/
    │   ├── useTheme.js               # Persistent Light/Dark theme state & meta theme-color sync
    │   ├── useScrollReveal.js        # Singleton IntersectionObserver + WeakMap callback hook
    │   └── useLowPower.js            # Viewport, pointer, CPU core & deviceMemory capability detection
    ├── lib/motion.js                 # Lightweight transform/opacity Framer Motion presets
    ├── utils/
    │   ├── downloadCv.js             # Base64-to-Blob PDF downloader with static fallback
    │   └── cvData.js                 # Code-split base64 CV payload
    ├── components/
    │   ├── Navbar.jsx                # Sticky glass navbar, IntersectionObserver active link, theme toggle
    │   ├── BackgroundBlobs.jsx       # Dual-mode pure-CSS radial mesh & dot-grid layers
    │   ├── ProjectModal.jsx          # Portal modal with pipeline stages, metrics & image lightbox
    │   ├── AnimatedCounter.jsx       # rAF cubic-ease counter triggered once on viewport reveal
    │   ├── ScrollToTop.jsx           # Passive scroll listener + smooth top navigation
    │   └── SocialIcons.jsx           # Inline SVG brand icons
    └── sections/
        ├── Hero.jsx                  # Eager above-the-fold hero with role rotation & spotlight frame
        ├── About.jsx                 # Compact metrics strip + bento profile cards
        ├── Skills.jsx                # Category filter + symmetrical 4x2 grid
        ├── Projects.jsx              # Dynamic category tabs, spotlight card & 2-col project grid
        ├── EducationAchievements.jsx # Academic details, honors & certification cards
        └── Contact.jsx               # Direct channels, EmailJS form with mailto fallback & footer
```

---

## Scripts & Local Setup

```bash
# Install dependencies
npm install

# Configure optional EmailJS keys
cp .env.example .env

# Start Vite dev server
npm run dev

# Run static analysis (Oxlint)
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```
