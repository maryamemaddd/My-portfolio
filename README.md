# Maryam Emad's Portfolio

[![Live Deployment](https://img.shields.io/badge/Live-maryam--emad.surge.sh-4F46E5?style=for-the-badge)](https://maryam-emad.surge.sh)
[![CI](https://img.shields.io/github/actions/workflow/status/maryamemaddd/My-portfolio/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/maryamemaddd/My-portfolio/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19.3.0-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

My personal portfolio web application built with **React 19**, **Vite 8**, **Tailwind CSS 3**, and **Framer Motion 13**. Engineered by **Maryam Emad Hamdy** for fast initial paint, zero-flash Light/Dark theming, automated quality gates, and modular maintainability.

---

## Tech Stack

| Tool / Library | Version | Role |
| :--- | :--- | :--- |
| **React / React DOM** | `19.3.0` | UI components, `React.lazy`, `Suspense`, `createPortal`, `memo` |
| **Vite** | `8.3.1` | ESNext bundling, CSS code-splitting, manual chunking |
| **Tailwind CSS** | `3.4.17` | Class-based Light/Dark styling (`postcss 8.5.28`, `autoprefixer 10.6.1`) |
| **Framer Motion** | `13.4.6` | `layoutId` tab transitions, `AnimatePresence` & modal animations |
| **Vitest & Testing Library** | `5.1.2` / `jsdom` | Component & interaction tests (`theme`, `Projects`, `Contact`) |
| **TypeScript (`checkJs`)** | `7.0.2` | JSDoc type safety across JS/JSX via `jsconfig.json` |
| **Oxlint & Prettier** | `1.86.0` / `3.10.2` | Static analysis, code formatting, `Husky` + `lint-staged` hooks |
| **@emailjs/browser & Lucide** | `4.4.1` / `1.49.0` | Contact transport (`mailto:` fallback) & tree-shakeable icons |
| **Node.js / Surge** | `v24.19.0` / `0.58.1` | Build runtime, GitHub Actions CI/CD & Surge CDN hosting |

---

## Technical Highlights

- **Code-Splitting & Zero-CLS Skeletons**: Eager `Hero` with lazy-loaded below-the-fold sections (`React.lazy` + `Suspense`), isolated `framer-motion` chunk, reserved-height anchor skeletons, and `requestIdleCallback` / first-interaction prefetching.
- **Zero-Re-Render Scroll & Shared Observer**: Singleton `IntersectionObserver` + `WeakMap` (`useScrollReveal.js`) for scroll reveals, and `requestAnimationFrame` DOM `scaleX` updates for the scroll progress bar.
- **Zero-Flash Light / Dark Mode**: CSS custom properties + Tailwind `darkMode: 'class'`, resolved synchronously in `<head>` from `localStorage` / `prefers-color-scheme` before first paint.
- **Automated Quality Pipeline**: `Oxlint`, `Prettier`, TypeScript `checkJs` + JSDoc, `Vitest` + `Testing Library` tests, `Husky` + `lint-staged` pre-commit checks, and GitHub Actions CI/CD.
- **Resilient UX & PWA Ready**: Data-driven `src/data/portfolio.js`, on-demand `ProjectModal` portal, one-click email copy, base64-to-`Blob` CV download (`downloadCv.js`), `manifest.webmanifest`, and `rollup-plugin-visualizer` (`build:analyze`).

---

## Structure

```text
├── .github/workflows/  # CI quality checks & Surge CD workflow
├── public/             # manifest.webmanifest, icons, og-image & CV PDFs
└── src/
    ├── __tests__/      # Vitest + React Testing Library integration tests
    ├── components/     # Navbar (theme toggle), ProjectModal, BackgroundBlobs, ScrollToTop
    ├── sections/       # Hero, About, Skills, Projects, EducationAchievements, Contact
    ├── hooks/          # useTheme, useScrollReveal, useLowPower
    ├── data/           # portfolio.js (JSDoc-typed single source of truth)
    └── utils/          # downloadCv.js, cvData.js
```

---

## Commands

```bash
npm install         # Install dependencies & Husky hooks
npm run dev         # Start dev server
npm run lint        # Run Oxlint checks
npm run format:check # Verify Prettier formatting
npm run typecheck   # Run TypeScript checkJs via jsconfig.json
npm test            # Run Vitest component tests
npm run build       # Build production bundle (dist/)
npm run build:analyze # Build + generate dist/stats.html bundle report
```
