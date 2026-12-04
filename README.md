# Maryam Emad's Portfolio

[![Live Deployment](https://img.shields.io/badge/Live-maryam--emad.surge.sh-4F46E5?style=for-the-badge)](https://maryam-emad.surge.sh)
[![CI](https://img.shields.io/github/actions/workflow/status/maryamemaddd/My-portfolio/ci.yml?branch=main&style=for-the-badge&label=CI)](https://github.com/maryamemaddd/My-portfolio/actions/workflows/ci.yml)
[![React](https://img.shields.io/badge/React-19.3.0-61DAFB?style=for-the-badge&logo=react&logoColor=000)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8.3.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

My personal portfolio web application built with **React 19**, **Vite 8**, **Tailwind CSS 3**, and **Framer Motion 13**. Engineered by **Maryam Emad Hamdy** for fast initial paint, zero-flash Light/Dark theming, and modular maintainability.

---

## Tech Stack

| Tool / Library | Version | Role |
| :--- | :--- | :--- |
| **React / React DOM** | `19.3.0` | UI components, `React.lazy`, `Suspense`, `createPortal`, `memo` |
| **Vite** | `8.3.1` | ESNext bundling, CSS code-splitting, manual chunking |
| **Tailwind CSS** | `3.4.17` | Class-based Light/Dark styling (`postcss 8.5.28`, `autoprefixer 10.6.1`) |
| **Framer Motion** | `13.4.6` | `layoutId` tab transitions & modal animations |
| **Lucide React** | `1.49.0` | Tree-shakeable vector icons |
| **@emailjs/browser** | `4.4.1` | Client-side email delivery with `mailto:` fallback |
| **Oxlint** | `1.86.0` | Static analysis (`react` + `oxc` plugins) |
| **Node.js / Surge** | `v24.19.0` / `0.58.1` | Build runtime & static CDN deployment |

---

## Technical Highlights

- **Code-Splitting & Zero-CLS Skeletons**: Eager `Hero` with lazy-loaded below-the-fold sections (`React.lazy` + `Suspense`), isolated `framer-motion` chunk, reserved-height anchor skeletons, and `requestIdleCallback` / first-interaction prefetching.
- **Zero-Re-Render Scroll & Shared Observer**: Singleton `IntersectionObserver` + `WeakMap` (`useScrollReveal.js`) for scroll reveals, and `requestAnimationFrame` DOM `scaleX` updates for the scroll progress bar.
- **Zero-Flash Light / Dark Mode**: CSS custom properties + Tailwind `darkMode: 'class'`, resolved synchronously in `<head>` from `localStorage` / `prefers-color-scheme` before first paint.
- **Data-Driven Architecture**: Single source of truth (`src/data/portfolio.js`) driving dynamic category filter tabs, spotlight/grid layouts, and on-demand portal modals (`ProjectModal.jsx`).
- **Resilient Client Utilities**: Base64-to-`Blob` PDF downloader (`downloadCv.js`) for reliable static-host downloads, EmailJS contact form with `mailto:` fallback, and global `prefers-reduced-motion` support.

---

## Structure

```text
src/
├── components/   # Navbar (theme toggle), ProjectModal, BackgroundBlobs, ScrollToTop
├── sections/     # Hero, About, Skills, Projects, EducationAchievements, Contact
├── hooks/        # useTheme, useScrollReveal, useLowPower
├── data/         # portfolio.js (centralized data config)
└── utils/        # downloadCv.js, cvData.js
```

---

## Commands

```bash
npm install      # Install dependencies
npm run dev      # Start dev server
npm run lint     # Run Oxlint checks
npm run build    # Build production bundle (dist/)
```
