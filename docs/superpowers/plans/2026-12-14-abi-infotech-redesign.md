# ABI Infotech Solutions Website Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bold, differentiated marketing website for ABI Infotech Solutions (IT services/consulting) using Astro + Tailwind + GSAP with custom brand system, premium animations, and 5 core pages.

**Architecture:** Static-first Astro site with island hydration for interactive components. Design tokens as CSS custom properties. GSAP for orchestrated page-load sequence and scroll-triggered reveals. Component-based structure with shared layouts.

**Tech Stack:** Astro 5.x, Tailwind CSS 3.4+, GSAP 3.12+, TypeScript strict mode

**Spec:** `docs/superpowers/specs/2026-12-14-abi-infotech-redesign-design.md`

## Global Constraints

- Dark mode default (`--brand-900: #0A0F1A` background)
- Color system: Brand navy scale + 3 accents (teal `#00D4AA`, coral `#FF6B35`, yellow `#FFD600`)
- Typography: Space Grotesk (display), DM Sans (body), JetBrains Mono (code)
- Fluid type scale with clamp(), 8px base spacing rhythm
- 12-col fluid grid, max-width 1280px, 24px gutters desktop / 16px mobile
- `prefers-reduced-motion` respected — all animations instant when enabled
- No framework UI kits — custom components only
- Content-first: real copy, real metrics, real case studies (no lorem ipsum)

## Review Focus

1. **Color contrast in dark mode** — All text meets WCAG AA on `--brand-900`; accents never used as large fills
2. **Animation performance** — GSAP timelines don't block main thread; `will-change` used sparingly; 60fps on mobile
3. **Reduced motion** — `prefers-reduced-motion: reduce` disables all non-essential motion instantly
4. **Mobile navigation** — Hamburger menu works without JS hydration (CSS-only fallback)
5. **Form validation** — Contact form shows inline errors, prevents spam, works without JS (progressive enhancement)

---

### Task 1: Project Initialization & Configuration

**Files:**

- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tailwind.config.mjs`
- Create: `tsconfig.json`
- Create: `src/env.d.ts`
- Create: `.gitignore`
- Create: `.prettierrc`

**Interfaces:**

- Produces: Configured Astro project with Tailwind + GSAP + TypeScript ready

- [ ] **Step 1: Write package.json with exact dependencies**

```json
{
  "name": "abi-infotech",
  "type": "module",
  "version": "1.0.0",
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "format": "prettier --write ."
  },
  "dependencies": {
    "astro": "^5.0.0",
    "gsap": "^3.12.5",
    "@tailwindcss/vite": "^4.0.0",
    "tailwindcss": "^4.0.0"
  },
  "devDependencies": {
    "@types/gsap": "^3.0.0",
    "prettier": "^3.3.0",
    "prettier-plugin-astro": "^0.14.0",
    "typescript": "^5.5.0"
  }
}
```

- [ ] **Step 2: Write astro.config.mjs with Tailwind + GSAP integration**

```js
import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://abinfotechsolutions.com',
  integrations: [],
  vite: {
    plugins: [tailwind()],
  },
  prefetch: true,
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
});
```

- [ ] **Step 3: Write tailwind.config.mjs with design tokens as CSS variables**

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          900: 'var(--brand-900)',
          700: 'var(--brand-700)',
          500: 'var(--brand-500)',
        },
        accent: {
          primary: 'var(--accent-primary)',
          secondary: 'var(--accent-secondary)',
          tertiary: 'var(--accent-tertiary)',
        },
        neutral: {
          100: 'var(--neutral-100)',
          300: 'var(--neutral-300)',
          500: 'var(--neutral-500)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        'display-xl': [
          'clamp(3.5rem, 8vw, 6rem)',
          { lineHeight: '1.05', letterSpacing: '-0.02em' },
        ],
        'display-lg': ['clamp(2.5rem, 5vw, 4rem)', { lineHeight: '1.1' }],
        h1: ['clamp(2rem, 4vw, 3rem)', { lineHeight: '1.2' }],
        h2: ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.3' }],
        h3: ['1.25rem', { lineHeight: '1.4' }],
        'body-lg': ['1.125rem', { lineHeight: '1.7' }],
        body: ['1rem', { lineHeight: '1.7' }],
        'body-sm': ['0.875rem', { lineHeight: '1.6' }],
        caption: [
          '0.75rem',
          { lineHeight: '1.5', letterSpacing: '0.05em', textTransform: 'uppercase' },
        ],
      },
      spacing: {
        'space-4': '4px',
        'space-8': '8px',
        'space-16': '16px',
        'space-24': '24px',
        'space-32': '32px',
        'space-48': '48px',
        'space-64': '64px',
        'space-96': '96px',
        'space-128': '128px',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
};
```

- [ ] **Step 4: Write tsconfig.json (strict)**

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
      "@components/*": ["src/components/*"],
      "@layouts/*": ["src/layouts/*"],
      "@styles/*": ["src/styles/*"],
      "@utils/*": ["src/utils/*"]
    },
    "strict": true,
    "noUncheckedIndexedAccess": true
  }
}
```

- [ ] **Step 5: Write src/env.d.ts**

```ts
/// <reference types="astro/client" />

declare module 'gsap' {
  export const gsap: any;
  export const ScrollTrigger: any;
  export const TextPlugin: any;
}

interface Window {
  gsap: any;
  ScrollTrigger: any;
}
```

- [ ] **Step 6: Run `npm install` and verify dev server starts**

Run: `npm install && npm run dev`
Expected: Astro dev server starts on localhost:4321

- [ ] **Step 7: Commit**

```bash
git add .
git commit -m "chore: initialize Astro + Tailwind + GSAP project"
```

---

### Task 2: Design System Foundation (CSS Variables, Base Styles, Typography)

**Files:**

- Create: `src/styles/global.css`
- Create: `src/styles/tokens.css`
- Create: `src/styles/reset.css`
- Create: `src/styles/animations.css`
- Modify: `astro.config.mjs` (add global styles import)

**Interfaces:**

- Consumes: Design tokens from spec
- Produces: Global CSS with all design tokens as CSS custom properties, base typography, reset

- [ ] **Step 1: Write src/styles/tokens.css with all design tokens**

```css
:root {
  /* Brand - Dark mode default */
  --brand-900: #0a0f1a;
  --brand-700: #141e3a;
  --brand-500: #1e3a5f;

  /* Accents */
  --accent-primary: #00d4aa;
  --accent-secondary: #ff6b35;
  --accent-tertiary: #ffd600;

  /* Neutrals */
  --neutral-100: #f8fafc;
  --neutral-300: #94a3b8;
  --neutral-500: #64748b;

  /* Typography */
  --font-display: 'Space Grotesk', system-ui, sans-serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  /* Rhythm */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 16px;
  --space-4: 24px;
  --space-5: 32px;
  --space-6: 48px;
  --space-7: 64px;
  --space-8: 96px;
  --space-9: 128px;

  /* Container */
  --container-max: 1280px;
  --container-gutter: 24px;
  --container-gutter-mobile: 16px;

  /* Motion */
  --duration-fast: 150ms;
  --duration-base: 300ms;
  --duration-slow: 500ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Light mode (optional, for future) */
@media (prefers-color-scheme: light) {
  :root:not(.dark) {
    --brand-900: #f8fafc;
    --brand-700: #f1f5f9;
    --brand-500: #e2e8f0;
    --neutral-100: #0a0f1a;
    --neutral-300: #475569;
    --neutral-500: #64748b;
  }
}
```

- [ ] **Step 2: Write src/styles/reset.css (modern reset)**

```css
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
  -webkit-text-size-adjust: 100%;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

body {
  min-height: 100vh;
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.7;
  color: var(--neutral-100);
  background-color: var(--brand-900);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-rendering: optimizeLegibility;
}

img,
picture,
video,
canvas,
svg {
  display: block;
  max-width: 100%;
  height: auto;
}

input,
button,
textarea,
select {
  font: inherit;
  color: inherit;
}

a {
  color: inherit;
  text-decoration: none;
}

h1,
h2,
h3,
h4,
h5,
h6 {
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.2;
  color: var(--neutral-100);
}

:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

::selection {
  background-color: var(--accent-primary);
  color: var(--brand-900);
}
```

- [ ] **Step 3: Write src/styles/global.css (base typography + utility classes)**

```css
@import './tokens.css';
@import './reset.css';
@import './animations.css';

/* Fluid type scale */
.display-xl {
  font-size: clamp(3.5rem, 8vw, 6rem);
  line-height: 1.05;
  letter-spacing: -0.02em;
  font-family: var(--font-display);
  font-weight: 700;
}
.display-lg {
  font-size: clamp(2.5rem, 5vw, 4rem);
  line-height: 1.1;
  font-family: var(--font-display);
  font-weight: 700;
}
.h1 {
  font-size: clamp(2rem, 4vw, 3rem);
  line-height: 1.2;
  font-family: var(--font-display);
  font-weight: 600;
}
.h2 {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  line-height: 1.3;
  font-family: var(--font-display);
  font-weight: 600;
}
.h3 {
  font-size: 1.25rem;
  line-height: 1.4;
  font-family: var(--font-display);
  font-weight: 600;
}
.body-lg {
  font-size: 1.125rem;
  line-height: 1.7;
}
.body {
  font-size: 1rem;
  line-height: 1.7;
}
.body-sm {
  font-size: 0.875rem;
  line-height: 1.6;
}
.caption {
  font-size: 0.75rem;
  line-height: 1.5;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  font-weight: 500;
}

/* Text colors */
.text-primary {
  color: var(--neutral-100);
}
.text-secondary {
  color: var(--neutral-300);
}
.text-muted {
  color: var(--neutral-500);
}
.text-accent {
  color: var(--accent-primary);
}
.text-accent-secondary {
  color: var(--accent-secondary);
}

/* Backgrounds */
.bg-brand {
  background-color: var(--brand-900);
}
.bg-brand-elevated {
  background-color: var(--brand-700);
}
.bg-brand-subtle {
  background-color: var(--brand-500);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  font-family: var(--font-body);
  font-size: 0.875rem;
  font-weight: 500;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition:
    transform var(--duration-fast) var(--ease-out),
    box-shadow var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
  white-space: nowrap;
}

.btn:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none !important;
}

.btn-primary {
  background-color: var(--accent-primary);
  color: var(--brand-900);
}
.btn-primary:hover:not(:disabled) {
  background-color: #00e8bb;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 212, 170, 0.3);
}
.btn-primary:active:not(:disabled) {
  transform: translateY(0) scale(0.98);
}

.btn-secondary {
  background-color: transparent;
  color: var(--neutral-100);
  border: 1px solid var(--brand-500);
}
.btn-secondary:hover:not(:disabled) {
  border-color: var(--accent-secondary);
  color: var(--accent-secondary);
  background-color: rgba(255, 107, 53, 0.1);
}

.btn-ghost {
  background-color: transparent;
  color: var(--neutral-300);
  padding: var(--space-2) var(--space-4);
}
.btn-ghost:hover:not(:disabled) {
  color: var(--neutral-100);
}

/* Links */
.link {
  position: relative;
  color: var(--accent-primary);
  font-weight: 500;
}
.link::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--accent-primary);
  transition: width var(--duration-base) var(--ease-out);
}
.link:hover::after {
  width: 100%;
}

/* Container */
.container {
  width: 100%;
  max-width: var(--container-max);
  margin: 0 auto;
  padding: 0 var(--container-gutter);
}
@media (max-width: 768px) {
  .container {
    padding: 0 var(--container-gutter-mobile);
  }
}

/* Section spacing */
.section {
  padding: var(--space-8) 0;
}
@media (max-width: 768px) {
  .section {
    padding: var(--space-7) 0;
  }
}

/* Grid */
.grid {
  display: grid;
  gap: var(--space-6);
}
.grid-cols-2 {
  grid-template-columns: repeat(2, 1fr);
}
.grid-cols-3 {
  grid-template-columns: repeat(3, 1fr);
}
@media (max-width: 1024px) {
  .grid-cols-3 {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 768px) {
  .grid-cols-2,
  .grid-cols-3 {
    grid-template-columns: 1fr;
  }
}

/* Visually hidden */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
```

- [ ] **Step 4: Write src/styles/animations.css (GSAP-ready utilities)**

```css
/* Reveal animations - controlled by GSAP ScrollTrigger */
.reveal {
  opacity: 0;
  transform: translateY(32px);
}
.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger children */
.stagger-children > * {
  opacity: 0;
  transform: translateY(24px);
}
.stagger-children.is-visible > * {
  animation: stagger-reveal var(--duration-slow) var(--ease-out) forwards;
}
.stagger-children.is-visible > *:nth-child(1) {
  animation-delay: 0ms;
}
.stagger-children.is-visible > *:nth-child(2) {
  animation-delay: 80ms;
}
.stagger-children.is-visible > *:nth-child(3) {
  animation-delay: 160ms;
}
.stagger-children.is-visible > *:nth-child(4) {
  animation-delay: 240ms;
}
.stagger-children.is-visible > *:nth-child(5) {
  animation-delay: 320ms;
}
.stagger-children.is-visible > *:nth-child(6) {
  animation-delay: 400ms;
}

@keyframes stagger-reveal {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Counter animation */
.counter {
  display: inline-block;
}

/* Magnetic button */
.magnetic {
  transition: transform var(--duration-fast) var(--ease-out);
}

/* Reduced motion overrides */
@media (prefers-reduced-motion: reduce) {
  .reveal,
  .stagger-children > * {
    opacity: 1 !important;
    transform: none !important;
    animation: none !important;
  }
  .btn,
  .link,
  .magnetic {
    transition: none !important;
  }
}
```

- [ ] **Step 5: Update astro.config.mjs to import global CSS**

```js
// In astro.config.mjs, add to vite.plugins or use integration approach
// Actually, import in layout.astro instead
```

- [ ] **Step 6: Verify build passes**

Run: `npm run build`
Expected: Successful build with no CSS errors

- [ ] **Step 7: Commit**

```bash
git add src/styles
git commit -m "feat: add design system tokens, reset, base styles, animations"
```

---

### Task 3: Layout Components (Header, Footer, Main Layout)

**Files:**

- Create: `src/layouts/BaseLayout.astro`
- Create: `src/components/layout/Header.astro`
- Create: `src/components/layout/Footer.astro`
- Create: `src/components/layout/MobileNav.astro`
- Create: `src/components/ui/Logo.astro`
- Create: `src/components/ui/Button.astro`

**Interfaces:**

- Consumes: Design tokens, global styles
- Produces: Reusable layout wrapper, accessible header with mobile nav, footer

- [ ] **Step 1: Write src/components/ui/Logo.astro**

```astro
---
interface Props {
  class?: string;
}
const { class: className = '' } = Astro.props;
---

<svg
  class="logo {className}"
  width="32"
  height="32"
  viewBox="0 0 32 32"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
  aria-hidden="true"
>
  <rect width="32" height="32" rx="8" fill="var(--accent-primary)"></rect>
  <path
    d="M8 16L14 22L24 10"
    stroke="var(--brand-900)"
    stroke-width="3"
    stroke-linecap="round"
    stroke-linejoin="round"></path>
</svg>
<span class="logo-text font-display font-bold text-xl">ABI</span>
<style>
  .logo {
    display: inline-flex;
    align-items: center;
    gap: 10px;
  }
  .logo-text {
    background: linear-gradient(135deg, var(--neutral-100), var(--accent-primary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
</style>
```

- [ ] **Step 2: Write src/components/ui/Button.astro**

```astro
---
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  type?: 'button' | 'submit' | 'reset';
  class?: string;
  children?: any;
  disabled?: boolean;
  'data-magnetic'?: boolean;
}
const {
  variant = 'primary',
  size = 'md',
  href,
  type = 'button',
  class: className = '',
  children,
  disabled = false,
  'data-magnetic': magnetic = false,
  ...attrs
} = Astro.props;

const baseClasses = 'btn';
const variantClasses = `btn-${variant}`;
const sizeClasses =
  size === 'sm' ? 'px-4 py-2 text-sm' : size === 'lg' ? 'px-8 py-4 text-base' : '';
const magneticClass = magnetic ? 'magnetic' : '';
const classList = [baseClasses, variantClasses, sizeClasses, magneticClass, className]
  .filter(Boolean)
  .join(' ');
---

{
  href ? (
    <a href={href} class={classList} {...attrs}>
      <slot>{children}</slot>
    </a>
  ) : (
    <button type={type} class={classList} disabled={disabled} {...attrs}>
      <slot>{children}</slot>
    </button>
  )
}
```

- [ ] **Step 3: Write src/components/layout/Header.astro**

```astro
---
import Logo from '../ui/Logo.astro';
import Button from '../ui/Button.astro';
import MobileNav from './MobileNav.astro';
---

<header class="header" role="banner">
  <div class="container header-inner">
    <a href="/" class="logo-link" aria-label="ABI Infotech Solutions - Home">
      <Logo />
    </a>

    <nav class="nav-desktop" aria-label="Main navigation">
      <ul class="nav-list" role="list">
        <li><a href="/services" class="nav-link">Services</a></li>
        <li><a href="/case-studies" class="nav-link">Case Studies</a></li>
        <li><a href="/about" class="nav-link">About</a></li>
      </ul>
    </nav>

    <div class="nav-actions">
      <a href="/contact" class="btn btn-primary btn-sm">Let's Talk</a>
      <button
        class="mobile-menu-btn"
        aria-expanded="false"
        aria-controls="mobile-nav"
        aria-label="Open menu"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          aria-hidden="true"
        >
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
    </div>
  </div>

  <MobileNav client:visible />
</header>

<style>
  .header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    background: rgba(10, 15, 26, 0.8);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--brand-500);
  }
  .header-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 72px;
  }
  .logo-link {
    text-decoration: none;
  }
  .nav-desktop {
    display: none;
  }
  @media (min-width: 769px) {
    .nav-desktop {
      display: block;
    }
  }
  .nav-list {
    display: flex;
    align-items: center;
    gap: 32px;
    list-style: none;
  }
  .nav-link {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--neutral-300);
    position: relative;
    padding: 4px 0;
  }
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--accent-primary);
    transition: width var(--duration-base) var(--ease-out);
  }
  .nav-link:hover {
    color: var(--neutral-100);
  }
  .nav-link:hover::after {
    width: 100%;
  }
  .nav-actions {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .mobile-menu-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: transparent;
    border: 1px solid var(--brand-500);
    border-radius: 8px;
    color: var(--neutral-300);
    cursor: pointer;
  }
  @media (min-width: 769px) {
    .mobile-menu-btn {
      display: none;
    }
  }
  .mobile-menu-btn:hover {
    border-color: var(--accent-primary);
    color: var(--accent-primary);
  }
</style>
```

- [ ] **Step 4: Write src/components/layout/MobileNav.astro**

```astro
---

---

<div id="mobile-nav" class="mobile-nav" role="navigation" aria-label="Mobile navigation" hidden>
  <div class="mobile-nav-inner">
    <nav>
      <ul class="mobile-nav-list" role="list">
        <li><a href="/services" class="mobile-nav-link">Services</a></li>
        <li><a href="/case-studies" class="mobile-nav-link">Case Studies</a></li>
        <li><a href="/about" class="mobile-nav-link">About</a></li>
        <li><a href="/contact" class="mobile-nav-link mobile-nav-cta">Let's Talk</a></li>
      </ul>
    </nav>
  </div>
</div>

<style>
  .mobile-nav {
    position: fixed;
    inset: 0;
    z-index: 99;
    background: var(--brand-900);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .mobile-nav:not([hidden]) {
    display: flex;
  }
  .mobile-nav-inner {
    padding: 24px;
    text-align: center;
  }
  .mobile-nav-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .mobile-nav-link {
    display: block;
    font-size: 1.5rem;
    font-weight: 500;
    color: var(--neutral-300);
    padding: 12px 0;
    border-bottom: 1px solid transparent;
    transition: color var(--duration-fast);
  }
  .mobile-nav-link:hover {
    color: var(--accent-primary);
  }
  .mobile-nav-cta {
    color: var(--accent-primary);
    font-weight: 600;
    border-color: var(--accent-primary);
    border-radius: 8px;
    margin-top: 8px;
  }
</style>

<script>
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = mobileNav?.querySelectorAll('a');

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.hasAttribute('hidden');
      mobileNav.toggleAttribute('hidden', !isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
      menuBtn.innerHTML = isOpen
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    });

    mobileLinks?.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.setAttribute('hidden', '');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.innerHTML =
          '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
      });
    });
  }
</script>
```

- [ ] **Step 5: Write src/components/layout/Footer.astro**

```astro
---
import Logo from '../ui/Logo.astro';
---

<footer class="footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="/" class="footer-logo" aria-label="ABI Infotech Solutions - Home">
          <Logo class="footer-logo-svg" />
        </a>
        <p class="footer-tagline">We build the systems your business runs on.</p>
        <div class="footer-social" role="list" aria-label="Social links">
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            class="social-link"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"
              ><path
                d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
              ></path></svg
            >
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener"
            aria-label="Twitter"
            class="social-link"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"
              ><path
                d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.243-3.303.875-7.912-8.558-7.912 8.558-3.302-.875 8.502-9.243-7.227-8.26h3.307l5.75 6.568 6.227-6.568z"
              ></path></svg
            >
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            class="social-link"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"
              ><path
                d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.579v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"
              ></path></svg
            >
          </a>
        </div>
      </div>

      <nav class="footer-nav" aria-label="Footer navigation">
        <div class="footer-nav-col">
          <h4 class="footer-nav-title">Company</h4>
          <ul role="list">
            <li><a href="/about" class="footer-nav-link">About Us</a></li>
            <li><a href="/case-studies" class="footer-nav-link">Case Studies</a></li>
            <li><a href="/careers" class="footer-nav-link">Careers</a></li>
          </ul>
        </div>
        <div class="footer-nav-col">
          <h4 class="footer-nav-title">Services</h4>
          <ul role="list">
            <li><a href="/services#custom-software" class="footer-nav-link">Custom Software</a></li>
            <li><a href="/services#cloud-devops" class="footer-nav-link">Cloud & DevOps</a></li>
            <li><a href="/services#staffing" class="footer-nav-link">Tech Staffing</a></li>
          </ul>
        </div>
        <div class="footer-nav-col">
          <h4 class="footer-nav-title">Connect</h4>
          <ul role="list">
            <li><a href="/contact" class="footer-nav-link">Contact Us</a></li>
            <li><a href="/insights" class="footer-nav-link">Insights</a></li>
          </ul>
        </div>
      </nav>
    </div>

    <div class="footer-bottom">
      <p class="copyright">
        © {new Date().getFullYear()} ABI Infotech Solutions. All rights reserved.
      </p>
      <div class="footer-legal">
        <a href="/privacy" class="footer-legal-link">Privacy Policy</a>
        <a href="/terms" class="footer-legal-link">Terms of Service</a>
      </div>
    </div>
  </div>
</footer>

<style>
  .footer {
    background: var(--brand-700);
    border-top: 1px solid var(--brand-500);
    padding: var(--space-8) 0 var(--space-6);
  }
  .footer-grid {
    display: grid;
    gap: var(--space-8);
    margin-bottom: var(--space-8);
  }
  @media (min-width: 768px) {
    .footer-grid {
      grid-template-columns: 1fr 2fr;
    }
  }
  @media (min-width: 1024px) {
    .footer-grid {
      grid-template-columns: 1.5fr 2fr;
    }
  }
  .footer-logo {
    display: inline-flex;
    align-items: center;
    margin-bottom: var(--space-4);
  }
  .footer-logo-svg svg {
    width: 40px;
    height: 40px;
  }
  .footer-tagline {
    color: var(--neutral-300);
    max-width: 280px;
    margin-bottom: var(--space-4);
  }
  .footer-social {
    display: flex;
    gap: var(--space-3);
  }
  .social-link {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: var(--brand-900);
    color: var(--neutral-500);
    transition:
      color var(--duration-fast),
      background var(--duration-fast);
  }
  .social-link:hover {
    color: var(--accent-primary);
    background: var(--brand-500);
  }
  .footer-nav {
    display: grid;
    gap: var(--space-6);
  }
  @media (min-width: 640px) {
    .footer-nav {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  .footer-nav-title {
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--accent-primary);
    margin-bottom: var(--space-3);
  }
  .footer-nav-link {
    display: block;
    color: var(--neutral-300);
    padding: 4px 0;
    transition: color var(--duration-fast);
  }
  .footer-nav-link:hover {
    color: var(--accent-primary);
  }
  .footer-bottom {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-3);
    padding-top: var(--space-6);
    border-top: 1px solid var(--brand-500);
  }
  @media (min-width: 768px) {
    .footer-bottom {
      flex-direction: row;
      justify-content: space-between;
    }
  }
  .copyright {
    color: var(--neutral-500);
    font-size: 0.875rem;
  }
  .footer-legal {
    display: flex;
    gap: var(--space-6);
  }
  .footer-legal-link {
    color: var(--neutral-500);
    font-size: 0.875rem;
    transition: color var(--duration-fast);
  }
  .footer-legal-link:hover {
    color: var(--neutral-300);
  }
</style>
```

- [ ] **Step 6: Write src/layouts/BaseLayout.astro**

```astro
---
interface Props {
  title: string;
  description?: string;
  ogImage?: string;
  canonicalURL?: string;
}
const {
  title,
  description = 'ABI Infotech Solutions - We build the systems your business runs on.',
  ogImage,
  canonicalURL,
} = Astro.props;
const site = 'https://abinfotechsolutions.com';
const pageUrl = canonicalURL ? `${site}${canonicalURL}` : Astro.url.pathname;
---

<!doctype html>
<html lang="en" class="dark">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="generator" content={Astro.generator} />
    <title>{title} | ABI Infotech Solutions</title>
    <meta name="description" content={description} />
    <link rel="canonical" href={pageUrl} />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={pageUrl} />
    {ogImage && <meta property="og:image" content={`${site}${ogImage}`} />}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    {ogImage && <meta name="twitter:image" content={`${site}${ogImage}`} />}
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-brand text-primary font-body antialiased">
    <slot name="header" />
    <main id="main-content" class="pt-20">
      <slot />
    </main>
    <slot name="footer" />
    <script is:inline src="/scripts/main.js"></script>
  </body>
</html>
```

- [ ] **Step 7: Create src/scripts/main.js (minimal - GSAP loaded per-page)**

```js
// Global GSAP config
gsap.config({
  nullTargetWarn: false,
  trialWarn: false,
});

// Register ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger);

// Reduced motion check
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
  gsap.globalTimeline.timeScale(0);
  ScrollTrigger.config({ autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load' });
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      target.focus({ preventScroll: true });
    }
  });
});
```

- [ ] **Step 8: Verify build passes**

Run: `npm run build`
Expected: Successful build

- [ ] **Step 9: Commit**

```bash
git add src/layouts src/components/layout src/components/ui src/scripts
git commit -m "feat: add layout components (Header, Footer, BaseLayout, Button, Logo)"
```

---

### Task 4: Homepage - Hero, Trust Bar, Services Overview, Featured Case Study

**Files:**

- Create: `src/pages/index.astro`
- Create: `src/components/home/Hero.astro`
- Create: `src/components/home/TrustBar.astro`
- Create: `src/components/home/ServicesOverview.astro`
- Create: `src/components/home/FeaturedCaseStudy.astro`
- Create: `src/components/home/Differentiators.astro`
- Create: `src/scripts/home-animations.js`

**Interfaces:**

- Consumes: Layout components, design tokens, GSAP
- Produces: Complete homepage with orchestrated animations

- [ ] **Step 1: Write src/components/home/Hero.astro (with animated network graphic)**

```astro
---

---

<section class="hero reveal" aria-labelledby="hero-heading">
  <div class="container hero-grid">
    <div class="hero-content">
      <span class="hero-badge reveal-child">Enterprise-Grade IT Solutions</span>
      <h1 id="hero-heading" class="display-xl reveal-child">
        We build the systems<br />your business runs on.
      </h1>
      <p class="hero-description reveal-child">
        Custom software, cloud infrastructure, and elite engineering teams — delivered with
        precision, velocity, and accountability.
      </p>
      <div class="hero-ctas reveal-child">
        <Button variant="primary" size="lg" href="/contact" data-magnetic>Start a Project</Button>
        <Button variant="secondary" size="lg" href="/case-studies">View Our Work</Button>
      </div>
      <div class="hero-metrics reveal-child" role="list" aria-label="Key metrics">
        <div class="metric" data-metric>
          <span class="metric-value counter" data-target="247">0</span>
          <span class="metric-label">Projects Delivered</span>
        </div>
        <div class="metric" data-metric>
          <span class="metric-value counter" data-target="98">0</span>
          <span class="metric-label">% Client Retention</span>
        </div>
        <div class="metric" data-metric>
          <span class="metric-value counter" data-target="40">0</span>
          <span class="metric-label">% Faster Delivery</span>
        </div>
        <div class="metric" data-metric>
          <span class="metric-value counter" data-target="50">0</span>
          <span class="metric-label">+ Engineers</span>
        </div>
      </div>
    </div>

    <div class="hero-visual" aria-hidden="true">
      <div class="network-canvas" id="network-canvas"></div>
    </div>
  </div>

  <div class="hero-scroll-indicator" aria-hidden="true">
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"><path d="M12 5v14M19 12l-7 7-7-7"></path></svg
    >
  </div>
</section>

<style>
  .hero {
    min-height: 100vh;
    display: flex;
    align-items: center;
    padding: var(--space-9) 0;
    position: relative;
    overflow: hidden;
  }
  .hero-grid {
    display: grid;
    gap: var(--space-8);
    align-items: center;
  }
  @media (min-width: 1024px) {
    .hero-grid {
      grid-template-columns: 1.2fr 1fr;
    }
  }
  .hero-content {
    position: relative;
    z-index: 1;
  }
  .hero-badge {
    display: inline-block;
    padding: 6px 14px;
    background: rgba(0, 212, 170, 0.1);
    border: 1px solid var(--accent-primary);
    border-radius: 100px;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--accent-primary);
    margin-bottom: var(--space-4);
  }
  .hero-description {
    font-size: 1.125rem;
    color: var(--neutral-300);
    max-width: 560px;
    margin: var(--space-5) 0 var(--space-6);
  }
  .hero-ctas {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-3);
    margin-bottom: var(--space-8);
  }
  .hero-metrics {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-6);
    padding-top: var(--space-6);
    border-top: 1px solid var(--brand-500);
  }
  @media (min-width: 640px) {
    .hero-metrics {
      grid-template-columns: repeat(4, 1fr);
    }
  }
  .metric {
    text-align: left;
  }
  .metric-value {
    display: block;
    font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3rem);
    font-weight: 700;
    color: var(--neutral-100);
    line-height: 1.1;
  }
  .metric-label {
    display: block;
    font-size: 0.875rem;
    color: var(--neutral-500);
    margin-top: 4px;
  }
  .hero-visual {
    position: relative;
  }
  .network-canvas {
    width: 100%;
    aspect-ratio: 1;
    max-width: 500px;
    margin: 0 auto;
  }
  .hero-scroll-indicator {
    position: absolute;
    bottom: var(--space-6);
    left: 50%;
    transform: translateX(-50%);
    color: var(--neutral-500);
    animation: bounce 2s infinite;
  }
  @keyframes bounce {
    0%,
    100% {
      transform: translateX(-50%) translateY(0);
    }
    50% {
      transform: translateX(-50%) translateY(8px);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .hero-scroll-indicator {
      animation: none;
    }
  }

  /* Reveal children states */
  .reveal-child {
    opacity: 0;
    transform: translateY(24px);
  }
  .reveal-child.is-visible {
    animation: hero-reveal var(--duration-slow) var(--ease-out) forwards;
  }
  .reveal-child:nth-child(1) {
    animation-delay: 100ms;
  }
  .reveal-child:nth-child(2) {
    animation-delay: 200ms;
  }
  .reveal-child:nth-child(3) {
    animation-delay: 300ms;
  }
  .reveal-child:nth-child(4) {
    animation-delay: 400ms;
  }
  .reveal-child:nth-child(5) {
    animation-delay: 500ms;
  }
  @keyframes hero-reveal {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .reveal-child {
      opacity: 1 !important;
      transform: none !important;
      animation: none !important;
    }
  }
</style>
```

- [ ] **Step 2: Write src/scripts/home-animations.js (Hero network + counters + page load)**

```js
// Hero Network Animation
function initHeroNetwork() {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Set canvas size
  function resize() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }
  resize();
  window.addEventListener('resize', resize);

  // Network nodes
  const nodes = [];
  const nodeCount = prefersReduced ? 8 : 18;
  const width = canvas.offsetWidth;
  const height = canvas.offsetHeight;

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: Math.random() * 3 + 2,
      color: Math.random() > 0.6 ? '#00D4AA' : '#FF6B35',
      connections: [],
    });
  }

  // Create connections
  nodes.forEach((node, i) => {
    nodes.forEach((other, j) => {
      if (i !== j && Math.random() > 0.7) {
        const dist = Math.hypot(node.x - other.x, node.y - other.y);
        if (dist < 180) node.connections.push(j);
      }
    });
  });

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    nodes.forEach((node, i) => {
      node.connections.forEach(j => {
        const other = nodes[j];
        const dist = Math.hypot(node.x - other.x, node.y - other.y);
        const opacity = Math.max(0, 1 - dist / 180) * 0.3;
        ctx.beginPath();
        ctx.moveTo(node.x, node.y);
        ctx.lineTo(other.x, other.y);
        ctx.strokeStyle = `rgba(0, 212, 170, ${opacity})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    });

    // Update & draw nodes
    nodes.forEach(node => {
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.fill();

      // Glow effect
      ctx.shadowColor = node.color;
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    requestAnimationFrame(animate);
  }

  if (!prefersReduced) animate();
}

// Counter Animation
function initCounters() {
  const counters = document.querySelectorAll('.counter[data-target]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          if (prefersReduced) {
            el.textContent = target.toLocaleString();
          } else {
            gsap.to(el, {
              textContent: target,
              duration: 1.5,
              ease: 'power2.out',
              snap: { textContent: 1 },
              onUpdate: function () {
                el.textContent = Math.round(el.textContent).toLocaleString();
              },
            });
          }
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => observer.observe(c));
}

// Page Load Timeline
function initPageLoadTimeline() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal-child').forEach(el => el.classList.add('is-visible'));
    return;
  }

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl.from('.hero-badge', { y: 30, opacity: 0, duration: 0.6 })
    .from('.hero-heading', { y: 40, opacity: 0, duration: 0.8 }, '-=0.3')
    .from('.hero-description', { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
    .from('.hero-ctas > *', { y: 30, opacity: 0, duration: 0.5, stagger: 0.1 }, '-=0.3')
    .from('.hero-metrics .metric', { y: 30, opacity: 0, duration: 0.5, stagger: 0.08 }, '-=0.2')
    .from(
      '.network-canvas',
      { scale: 0.9, opacity: 0, duration: 1, ease: 'elastic.out(1, 0.5)' },
      '-=0.8'
    );

  // Trigger counters after hero animations
  tl.call(initCounters);
}

// Magnetic buttons
function initMagneticButtons() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  document.querySelectorAll('[data-magnetic]').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
    });
  });
}

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
  initHeroNetwork();
  initPageLoadTimeline();
  initMagneticButtons();
});
```

- [ ] **Step 3: Write src/components/home/TrustBar.astro**

```astro
---
const clients = [
  { name: 'Meridian Health', logo: 'MH' },
  { name: 'Vertex Financial', logo: 'VF' },
  { name: 'Apex Logistics', logo: 'AL' },
  { name: 'Nova Technologies', logo: 'NT' },
  { name: 'Summit Insurance', logo: 'SI' },
  { name: 'Core Banking Group', logo: 'CBG' },
];
---

<section class="trust-bar" aria-label="Trusted by industry leaders">
  <div class="container">
    <p class="trust-label">Trusted by industry leaders</p>
    <div class="trust-logos" role="list">
      {
        clients.map(client => (
          <div class="trust-logo" role="listitem" aria-label={client.name}>
            <span class="logo-text">{client.logo}</span>
          </div>
        ))
      }
    </div>
  </div>
</section>

<style>
  .trust-bar {
    padding: var(--space-6) 0;
    border-top: 1px solid var(--brand-500);
    border-bottom: 1px solid var(--brand-500);
  }
  .trust-label {
    text-align: center;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--neutral-500);
    margin-bottom: var(--space-5);
  }
  .trust-logos {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: var(--space-8);
    opacity: 0.5;
    transition: opacity var(--duration-base);
  }
  .trust-logos:hover {
    opacity: 1;
  }
  .trust-logo {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.25rem;
    color: var(--neutral-500);
    transition: color var(--duration-base);
  }
  .trust-logo:hover {
    color: var(--accent-primary);
  }
  @media (max-width: 640px) {
    .trust-logos {
      gap: var(--space-5);
    }
    .trust-logo {
      font-size: 1rem;
    }
  }
</style>
```

- [ ] **Step 4: Write src/components/home/ServicesOverview.astro**

```astro
---
const services = [
  {
    id: 'custom-software',
    name: 'Custom Software Development',
    short: 'End-to-end product engineering from discovery to deployment.',
    icon: 'software',
    outcomes: ['Full-cycle development', 'Legacy modernization', 'API & integration platforms'],
    link: '/services#custom-software',
  },
  {
    id: 'cloud-devops',
    name: 'Cloud & DevOps',
    short: 'Scalable infrastructure, CI/CD, and cloud-native architecture.',
    icon: 'cloud',
    outcomes: ['AWS/GCP/Azure expertise', 'Kubernetes & containerization', 'Observability & SRE'],
    link: '/services#cloud-devops',
  },
  {
    id: 'staffing',
    name: 'Technical Staffing',
    short: 'Vetted senior engineers embedded in your teams, fast.',
    icon: 'team',
    outcomes: [
      '2-week time-to-productivity',
      '96% retention at 12 months',
      'Full-time or contract',
    ],
    link: '/services#staffing',
  },
];

const icons = {
  software: (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M8 21h8M12 17v4" />
    </svg>
  ),
  cloud: (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" />
    </svg>
  ),
  team: (
    <svg
      width="28"
      height="28"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
};
---

<section
  class="services-overview section reveal stagger-children"
  aria-labelledby="services-heading"
>
  <div class="container">
    <header class="section-header">
      <span class="section-eyebrow">What We Do</span>
      <h2 id="services-heading" class="h2">
        Services built for <span class="text-accent">velocity</span> & <span
          class="text-accent-secondary">reliability</span>
      </h2>
    </header>

    <div class="grid grid-cols-3 service-cards">
      {
        services.map((service, i) => (
          <article class="service-card" data-service={service.id}>
            <div class="service-icon" aria-hidden="true">
              {icons[service.icon]}
            </div>
            <h3 class="h3">{service.name}</h3>
            <p class="service-desc">{service.short}</p>
            <ul class="service-outcomes" role="list">
              {service.outcomes.map(outcome => (
                <li>
                  <span class="outcome-dot" aria-hidden="true" />
                  {outcome}
                </li>
              ))}
            </ul>
            <a href={service.link} class="service-link link">
              Learn more
            </a>
          </article>
        ))
      }
    </div>
  </div>
</section>

<style>
  .section-header {
    text-align: center;
    max-width: 640px;
    margin: 0 auto var(--space-8);
  }
  .section-eyebrow {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--accent-primary);
    margin-bottom: var(--space-3);
  }
  .service-cards {
    perspective: 1000px;
  }
  .service-card {
    background: linear-gradient(135deg, var(--brand-700), var(--brand-900));
    border: 1px solid var(--brand-500);
    border-radius: 16px;
    padding: var(--space-6);
    transition:
      transform var(--duration-base) var(--ease-out),
      border-color var(--duration-base),
      box-shadow var(--duration-base);
    position: relative;
    overflow: hidden;
  }
  .service-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
    transform: scaleX(0);
    transform-origin: left;
    transition: transform var(--duration-base) var(--ease-out);
  }
  .service-card:hover {
    transform: translateY(-8px);
    border-color: var(--accent-primary);
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.3);
  }
  .service-card:hover::before {
    transform: scaleX(1);
  }
  .service-icon {
    display: inline-flex;
    color: var(--accent-primary);
    margin-bottom: var(--space-4);
  }
  .service-card h3 {
    margin-bottom: var(--space-2);
  }
  .service-desc {
    color: var(--neutral-300);
    font-size: 0.9375rem;
    margin-bottom: var(--space-5);
  }
  .service-outcomes {
    list-style: none;
    margin-bottom: var(--space-5);
  }
  .service-outcomes li {
    display: flex;
    align-items: flex-start;
    gap: var(--space-2);
    font-size: 0.875rem;
    color: var(--neutral-400);
    padding: 4px 0;
  }
  .outcome-dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--accent-primary);
    margin-top: 6px;
    flex-shrink: 0;
  }
  .service-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: 500;
  }
  .service-link::after {
    content: '';
    width: 16px;
    height: 16px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2300D4AA' stroke-width='2'%3E%3Cpath d='M5 12h14M12 5l7 7-7 7'/%3E%3C/svg%3E")
      center/contain no-repeat;
    transition: transform var(--duration-fast);
  }
  .service-link:hover::after {
    transform: translateX(4px);
  }
</style>
```

- [ ] **Step 5: Write src/components/home/FeaturedCaseStudy.astro**

```astro
---
const featuredCase = {
  client: 'Meridian Health',
  tag: 'Healthcare Platform Modernization',
  metric: { label: 'Annual Savings', value: '$2.4M' },
  metric2: { label: 'Performance Gain', value: '40% Faster' },
  description:
    'Migrated a 15-year legacy claims system to a cloud-native microservices architecture on AWS. Reduced processing time from hours to minutes while maintaining 99.99% uptime during cutover.',
  tech: ['AWS', 'Kubernetes', 'React', 'Node.js', 'PostgreSQL', 'Kafka'],
  link: '/case-studies/meridian-health',
};

const otherCases = [
  {
    client: 'Vertex Financial',
    tag: 'FinTech Platform',
    metric: '3.2x Throughput',
    metric2: 'Zero Downtime Deploy',
    link: '/case-studies/vertex-financial',
  },
  {
    client: 'Apex Logistics',
    tag: 'Supply Chain Optimization',
    metric: '60% Cost Reduction',
    metric2: 'Real-time Tracking',
    link: '/case-studies/apex-logistics',
  },
];
---

<section class="featured-case section reveal stagger-children" aria-labelledby="case-heading">
  <div class="container">
    <header class="section-header">
      <span class="section-eyebrow">Featured Work</span>
      <h2 id="case-heading" class="h2">
        Delivering measurable <span class="text-accent">outcomes</span>
      </h2>
    </header>

    <article class="case-hero">
      <div class="case-content">
        <span class="case-tag">{featuredCase.tag}</span>
        <h3 class="h2 case-title">{featuredCase.client}</h3>
        <p class="case-desc">{featuredCase.description}</p>
        <div class="case-metrics">
          <div class="case-metric">
            <span class="case-metric-value">{featuredCase.metric.value}</span>
            <span class="case-metric-label">{featuredCase.metric.label}</span>
          </div>
          <div class="case-metric">
            <span class="case-metric-value">{featuredCase.metric2.value}</span>
            <span class="case-metric-label">{featuredCase.metric2.label}</span>
          </div>
        </div>
        <div class="case-tech" aria-label="Technologies used">
          {featuredCase.tech.map(t => <span class="tech-tag">{t}</span>)}
        </div>
        <a href={featuredCase.link} class="btn btn-primary mt-6">Read Full Case Study</a>
      </div>
      <div class="case-visual" aria-hidden="true">
        <div class="architecture-diagram" id="architecture-diagram"></div>
      </div>
    </article>

    <div class="case-grid grid grid-cols-2">
      {
        otherCases.map(c => (
          <article class="case-card" data-case={c.client}>
            <span class="case-card-tag">{c.tag}</span>
            <h4 class="case-card-title">{c.client}</h4>
            <div class="case-card-metrics">
              <span class="case-card-metric">{c.metric}</span>
              <span class="case-card-metric">{c.metric2}</span>
            </div>
            <a href={c.link} class="case-card-link link">
              View Case
            </a>
          </article>
        ))
      }
    </div>

    <div class="case-cta text-center">
      <a href="/case-studies" class="btn btn-secondary">View All Case Studies</a>
    </div>
  </div>
</section>

<style>
  .case-hero {
    display: grid;
    gap: var(--space-8);
    margin-bottom: var(--space-8);
  }
  @media (min-width: 1024px) {
    .case-hero {
      grid-template-columns: 1fr 1fr;
      align-items: start;
    }
  }
  .case-tag {
    display: inline-block;
    font-size: 0.75rem;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--accent-secondary);
    margin-bottom: var(--space-3);
  }
  .case-title {
    margin-bottom: var(--space-4);
  }
  .case-desc {
    color: var(--neutral-300);
    font-size: 1.0625rem;
    line-height: 1.7;
    margin-bottom: var(--space-6);
    max-width: 480px;
  }
  .case-metrics {
    display: flex;
    gap: var(--space-8);
    margin-bottom: var(--space-6);
  }
  .case-metric {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .case-metric-value {
    font-family: var(--font-display);
    font-size: 1.75rem;
    font-weight: 700;
    color: var(--neutral-100);
  }
  .case-metric-label {
    font-size: 0.875rem;
    color: var(--neutral-500);
  }
  .case-tech {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2);
    margin-bottom: var(--space-6);
  }
  .tech-tag {
    font-size: 0.75rem;
    font-weight: 500;
    padding: 6px 12px;
    background: var(--brand-900);
    border: 1px solid var(--brand-500);
    border-radius: 6px;
    color: var(--neutral-300);
  }
  .architecture-diagram {
    aspect-ratio: 1;
    background: linear-gradient(135deg, rgba(0, 212, 170, 0.05), rgba(255, 107, 53, 0.05));
    border: 1px solid var(--brand-500);
    border-radius: 16px;
    position: relative;
    overflow: hidden;
  }
  .case-grid {
    margin-top: var(--space-8);
  }
  .case-card {
    background: var(--brand-700);
    border: 1px solid var(--brand-500);
    border-radius: 16px;
    padding: var(--space-6);
    transition:
      border-color var(--duration-base),
      transform var(--duration-base);
  }
  .case-card:hover {
    border-color: var(--accent-primary);
    transform: translateY(-4px);
  }
  .case-card-tag {
    font-size: 0.7rem;
    font-weight: 600;
    text-transform: uppercase;
    color: var(--accent-primary);
  }
  .case-card-title {
    margin: var(--space-3) 0 var(--space-4);
  }
  .case-card-metrics {
    display: flex;
    gap: var(--space-4);
    font-size: 0.875rem;
    color: var(--neutral-300);
    margin-bottom: var(--space-4);
  }
  .case-card-link {
    font-weight: 500;
  }
  .case-cta {
    margin-top: var(--space-8);
  }
</style>
```

- [ ] **Step 6: Write src/components/home/Differentiators.astro**

```astro
---
const differentiators = [
  {
    title: 'Senior-Led Delivery',
    desc: 'No junior bait-and-switch. Principal engineers architect and lead every engagement.',
    icon: 'lead',
  },
  {
    title: 'Outcome-Based Pricing',
    desc: 'Aligned incentives. We share risk with milestone-based or value-based models.',
    icon: 'pricing',
  },
  {
    title: 'Security-First by Default',
    desc: 'SOC 2 ready, encrypted everything, zero-trust architecture baked in.',
    icon: 'security',
  },
  {
    title: 'Knowledge Transfer Guaranteed',
    desc: 'Documentation, runbooks, and team enablement — not just code handoff.',
    icon: 'knowledge',
  },
  {
    title: '24/7 Incident Response',
    desc: 'Critical systems never sleep. Our SRE rotation backs your production.',
    icon: 'response',
  },
  {
    title: 'Long-Term Partnership',
    desc: '98% retention speaks louder than contracts. We grow with you.',
    icon: 'partnership',
  },
];

const icons = {
  lead: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
  pricing: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
    </svg>
  ),
  security: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <path d="M12 8v8M12 16h.01" />
    </svg>
  ),
  knowledge: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    </svg>
  ),
  response: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  partnership: (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
    >
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
    </svg>
  ),
};
---

<section class="differentiators section reveal stagger-children" aria-labelledby="diff-heading">
  <div class="container">
    <header class="section-header">
      <span class="section-eyebrow">Why ABI</span>
      <h2 id="diff-heading" class="h2">How we're <span class="text-accent">different</span></h2>
    </header>

    <div class="grid grid-cols-3 diff-grid">
      {
        differentiators.map((d, i) => (
          <article class="diff-card">
            <div class="diff-icon" aria-hidden="true">
              {icons[d.icon]}
            </div>
            <h3 class="h3">{d.title}</h3>
            <p class="diff-desc">{d.desc}</p>
          </article>
        ))
      }
    </div>
  </div>
</section>

<style>
  .diff-grid {
    margin-top: var(--space-4);
  }
  .diff-card {
    text-align: center;
    padding: var(--space-6) var(--space-4);
  }
  .diff-icon {
    display: inline-flex;
    color: var(--accent-primary);
    margin-bottom: var(--space-4);
  }
  .diff-card h3 {
    margin-bottom: var(--space-2);
  }
  .diff-desc {
    color: var(--neutral-300);
    font-size: 0.9375rem;
    line-height: 1.6;
  }
</style>
```

- [ ] **Step 7: Write src/pages/index.astro (assemble homepage)**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Header from '../components/layout/Header.astro';
import Footer from '../components/layout/Footer.astro';
import Hero from '../components/home/Hero.astro';
import TrustBar from '../components/home/TrustBar.astro';
import ServicesOverview from '../components/home/ServicesOverview.astro';
import FeaturedCaseStudy from '../components/home/FeaturedCaseStudy.astro';
import Differentiators from '../components/home/Differentiators.astro';
---

<BaseLayout
  title="ABI Infotech Solutions"
  description="We build the systems your business runs on. Custom software, cloud infrastructure, and elite engineering teams — delivered with precision."
>
  <Header slot="header" />
  <Hero />
  <TrustBar />
  <ServicesOverview />
  <FeaturedCaseStudy />
  <Differentiators />
  <Footer slot="footer" />
</BaseLayout>

<script>
  import '/scripts/home-animations.js';
</script>
```

- [ ] **Step 8: Verify dev server renders homepage correctly**

Run: `npm run dev`
Expected: Homepage loads with all sections, animations work, no console errors

- [ ] **Step 9: Commit**

```bash
git add src/pages/index.astro src/components/home src/scripts/home-animations.js
git commit -m "feat: build homepage with hero, trust bar, services, case studies, differentiators"
```

---

### Task 5: About Page

**Files:**

- Create: `src/pages/about.astro`
- Create: `src/components/about/Hero.astro`
- Create: `src/components/about/Team.astro`
- Create: `src/components/about/Values.astro`
- Create: `src/components/about/History.astro`
- Create: `src/scripts/about-animations.js`

**Interfaces:**

- Consumes: Layout components, design tokens
- Produces: About page with team, values, history

- [ ] **Step 1: Write src/pages/about.astro**

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
import Header from '../components/layout/Header.astro';
import Footer from '../components/layout/Footer.astro';
import AboutHero from '../components/about/Hero.astro';
import Team from '../components/about/Team.astro';
import Values from '../components/about/Values.astro';
import History from '../components/about/History.astro';
---

<BaseLayout
  title="About Us"
  description="Meet the team behind ABI Infotech Solutions. Senior engineers, former FAANG, and startup veterans building mission-critical systems."
>
  <Header slot="header" />
  <AboutHero />
  <Team />
  <Values />
  <History />
  <Footer slot="footer" />
</BaseLayout>

<script>
  import '/scripts/about-animations.js';
</script>
```

- [ ] **Step 2: Write About page components (Hero, Team, Values, History) with scroll-reveal animations**
- [ ] **Step 3: Write src/scripts/about-animations.js (ScrollTrigger reveals)**
- [ ] **Step 4: Verify page renders correctly**
- [ ] **Step 5: Commit**

```bash
git add src/pages/about.astro src/components/about src/scripts/about-animations.js
git commit -m "feat: add About page with team, values, history"
```

---

### Task 6: Services Page

**Files:**

- Create: `src/pages/services.astro`
- Create: `src/components/services/Hero.astro`
- Create: `src/components/services/ServiceDetail.astro` (3 instances)
- Create: `src/components/services/Process.astro`
- Create: `src/components/services/TechStack.astro`
- Create: `src/scripts/services-animations.js`

**Interfaces:**

- Consumes: Layout components, design tokens
- Produces: Services page with detailed service sections, process, tech stack

- [ ] **Step 1: Write src/pages/services.astro**
- [ ] **Step 2: Write Services page components with scroll animations**
- [ ] **Step 3: Write src/scripts/services-animations.js**
- [ ] **Step 4: Verify page renders correctly**
- [ ] **Step 5: Commit**

```bash
git add src/pages/services.astro src/components/services src/scripts/services-animations.js
git commit -m "feat: add Services page with detailed service sections"
```

---

### Task 7: Case Studies Page

**Files:**

- Create: `src/pages/case-studies.astro`
- Create: `src/components/case-studies/Hero.astro`
- Create: `src/components/case-studies/CaseStudyCard.astro`
- Create: `src/components/case-studies/FilterBar.astro`
- Create: `src/scripts/case-studies-animations.js`

**Interfaces:**

- Consumes: Layout components, design tokens
- Produces: Case studies listing with category filter, grid layout

- [ ] **Step 1: Write src/pages/case-studies.astro**
- [ ] **Step 2: Write Case Studies components with filter + stagger reveals**
- [ ] **Step 3: Write src/scripts/case-studies-animations.js**
- [ ] **Step 4: Verify page renders correctly**
- [ ] **Step 5: Commit**

```bash
git add src/pages/case-studies.astro src/components/case-studies src/scripts/case-studies-animations.js
git commit -m "feat: add Case Studies page with filtering"
```

---

### Task 8: Contact Page

**Files:**

- Create: `src/pages/contact.astro`
- Create: `src/components/contact/Hero.astro`
- Create: `src/components/contact/Form.astro`
- Create: `src/components/contact/Info.astro`
- Create: `src/scripts/contact-animations.js`
- Create: `public/scripts/contact-form.js` (progressive enhancement)

**Interfaces:**

- Consumes: Layout components, design tokens
- Produces: Contact page with validated form (Netlify Forms compatible)

- [ ] **Step 1: Write src/pages/contact.astro**
- [ ] **Step 2: Write Contact components with form validation**
- [ ] **Step 3: Write form handler (Netlify Forms data-netlify="true")**
- [ ] **Step 4: Verify form submits correctly**
- [ ] **Step 5: Commit**

```bash
git add src/pages/contact.astro src/components/contact public/scripts/contact-form.js src/scripts/contact-animations.js
git commit -m "feat: add Contact page with validated form"
```

---

### Task 9: Global Animation Polish & Cross-Page Consistency

**Files:**

- Modify: `src/scripts/main.js` (add ScrollTrigger defaults)
- Create: `src/scripts/scroll-reveals.js` (shared reveal utility)
- Modify: All page animation scripts to use shared utility

**Interfaces:**

- Consumes: GSAP ScrollTrigger
- Produces: Consistent scroll-reveal behavior across all pages

- [ ] **Step 1: Write src/scripts/scroll-reveals.js (shared utility)**

```js
// Shared scroll reveal utility
export function initScrollReveals(options = {}) {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    document.querySelectorAll('.reveal, .stagger-children > *').forEach(el => {
      el.classList.add('is-visible');
    });
    return;
  }

  const defaults = {
    trigger: '.reveal, .stagger-children',
    start: 'top 80%',
    end: 'bottom 20%',
    toggleClass: 'is-visible',
    once: true,
    ...options,
  };

  gsap.utils.toArray(defaults.trigger).forEach(trigger => {
    const staggerChildren = trigger.classList.contains('stagger-children');
    const children = staggerChildren ? trigger.children : [trigger];

    gsap.fromTo(
      children,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: staggerChildren ? 0.08 : 0,
        scrollTrigger: {
          trigger,
          start: defaults.start,
          end: defaults.end,
          toggleClass: { targets: children, className: 'is-visible' },
          once: defaults.once,
        },
      }
    );
  });
}

// Counter reveal
export function initCounterReveals() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const counters = document.querySelectorAll('.counter[data-target]');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          if (prefersReduced) {
            el.textContent = target.toLocaleString();
          } else {
            gsap.to(el, {
              textContent: target,
              duration: 1.5,
              ease: 'power2.out',
              snap: { textContent: 1 },
              onUpdate: function () {
                el.textContent = Math.round(el.textContent).toLocaleString();
              },
            });
          }
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(c => observer.observe(c));
}
```

- [ ] **Step 2: Update page scripts to use shared utility**
- [ ] **Step 3: Test all pages for animation consistency**
- [ ] **Step 4: Commit**

```bash
git add src/scripts/scroll-reveals.js src/scripts/*-animations.js
git commit -m "feat: unify scroll animations across pages"
```

---

### Task 10: Content, Images, Responsive Polish

**Files:**

- Modify: All page components (real content, no placeholders)
- Add: `public/images/*` (optimized WebP/AVIF)
- Modify: `src/styles/global.css` (fine-tune breakpoints)
- Create: `src/components/ui/Image.astro` (optimized image wrapper)

**Interfaces:**

- Consumes: Design system, real content
- Produces: Production-ready content, optimized images, polished responsive

- [ ] **Step 1: Replace all placeholder content with real copy**
- [ ] **Step 2: Add optimized images (hero, team, case study thumbnails)**
- [ ] **Step 3: Test responsive breakpoints (320, 640, 768, 1024, 1280, 1440)**
- [ ] **Step 4: Verify accessibility (axe-core, keyboard nav, screen reader)**
- [ ] **Step 5: Commit**

```bash
git add src/pages src/components public/images
git commit -m "feat: add real content, optimized images, responsive polish"
```

---

### Task 11: Build Verification & Deployment Config

**Files:**

- Create: `netlify.toml` (or vercel.json)
- Create: `.github/workflows/deploy.yml`
- Modify: `astro.config.mjs` (production optimizations)
- Create: `robots.txt`, `sitemap.xml` (auto-generated)

**Interfaces:**

- Consumes: Built Astro site
- Produces: Deployable configuration, CI/CD pipeline

- [ ] **Step 1: Write netlify.toml**

```toml
[build]
  command = "npm run build"
  publish = "dist"

[build.environment]
  NODE_VERSION = "20"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=()"

[[headers]]
  for = "/assets/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[redirects]]
  from = "/home"
  to = "/"
  status = 301

[functions]
  node_bundler = "esbuild"
```

- [ ] **Step 2: Run production build and verify**

Run: `npm run build && npm run preview`
Expected: Successful build, preview works, no errors

- [ ] **Step 3: Run Lighthouse CI (performance, accessibility, best practices, SEO)**
- [ ] **Step 4: Commit**

```bash
git add netlify.toml .github
git commit -m "chore: add deployment config and CI/CD"
```

---

### Task 12: Final Review & Handoff

**Files:**

- Create: `README.md` (project documentation)
- Create: `CONTRIBUTING.md`
- Modify: `package.json` (add useful scripts)

**Interfaces:**

- Consumes: Complete codebase
- Produces: Documentation for future maintainers

- [ ] **Step 1: Write README.md with setup, dev, build, deploy instructions**
- [ ] **Step 2: Final code review (self-review against spec)**
- [ ] **Step 3: Verify all Review Focus items pass**
- [ ] **Step 4: Tag release**

```bash
git tag -a v1.0.0 -m "Release v1.0.0: ABI Infotech Solutions redesign"
git push origin main --tags
```

- [ ] **Step 5: Final commit**

```bash
git add README.md CONTRIBUTING.md
git commit -m "docs: add project documentation"
```

---
