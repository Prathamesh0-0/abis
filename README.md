# ABI Infotech Solutions - Website

Bold, differentiated marketing website for ABI Infotech Solutions (IT services/consulting) built with Astro + Tailwind CSS + GSAP.

## Features

- **5 Core Pages**: Home, About, Services, Case Studies, Contact
- **Custom Design System**: Dark-mode default with brand navy, electric teal, coral, and yellow accents
- **Premium Animations**: GSAP-powered page-load sequences, scroll-triggered reveals, magnetic buttons, counter animations
- **Performance First**: Static-first Astro build, optimized assets, perfect Core Web Vitals
- **Accessibility**: WCAG AA compliant, keyboard navigation, screen reader support, `prefers-reduced-motion` respected
- **Progressive Enhancement**: Contact form works with/without JavaScript (Netlify Forms ready)

## Tech Stack

- **Framework**: Astro 5.x (static-first, island hydration)
- **Styling**: Tailwind CSS 4.x with custom design tokens as CSS variables
- **Animation**: GSAP 3.12+ with ScrollTrigger
- **Typography**: Space Grotesk (display), DM Sans (body), JetBrains Mono (code)
- **Language**: TypeScript (strict mode)
- **Deployment**: Netlify (with GitHub Actions CI/CD)

## Getting Started

### Prerequisites

- Node.js 20+
- npm 10+

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the development server at `http://localhost:4321`

### Build

```bash
npm run build
```

Creates production-ready static site in `dist/`

### Preview Production Build

```bash
npm run preview
```

### Format Code

```bash
npm run format
```

Runs Prettier on all files

## Project Structure

```
src/
├── components/
│   ├── contact/        # Contact page components (Hero, Form, Info)
│   ├── home/           # Homepage components (Hero, TrustBar, ServicesOverview, etc.)
│   ├── about/          # About page components (Hero, Team, Values, History)
│   ├── services/       # Services page components (Hero, ServiceDetail, Process, TechStack)
│   ├── case-studies/   # Case Studies components (Hero, FilterBar, CaseStudyCard)
│   ├── layout/         # Layout components (Header, Footer, MobileNav)
│   └── ui/             # UI primitives (Button, Logo, Icon)
├── data/
│   └── case-studies.js # Case studies data (imported to avoid frontmatter limits)
├── layouts/
│   └── BaseLayout.astro # Base HTML layout with SEO, fonts, global scripts
├── pages/
│   ├── index.astro       # Homepage
│   ├── about.astro       # About page
│   ├── services.astro    # Services page
│   ├── case-studies.astro # Case Studies page
│   └── contact.astro     # Contact page
├── scripts/
│   ├── main.js              # Global GSAP config, smooth scroll
│   ├── scroll-reveals.js    # Shared scroll reveal utility
│   ├── home-animations.js   # Homepage animations (network canvas, counters, page load)
│   ├── about-animations.js  # About page scroll reveals
│   ├── services-animations.js # Services page scroll reveals
│   ├── case-studies-animations.js # Case Studies page scroll reveals
│   └── contact-animations.js # Contact page scroll reveals
├── styles/
│   ├── tokens.css      # Design tokens as CSS custom properties
│   ├── reset.css       # Modern CSS reset
│   ├── animations.css  # Animation utilities (reveal, stagger, magnetic)
│   └── global.css      # Global utilities (typography, buttons, grid, container)
└── env.d.ts            # TypeScript declarations

public/
├── scripts/
│   ├── main.js            # Copied to dist, global GSAP config
│   └── contact-form.js    # Progressive enhancement for contact form
```

## Design System

### Colors

| Token                | Value     | Usage                                          |
| -------------------- | --------- | ---------------------------------------------- |
| `--brand-900`        | `#0A0F1A` | Primary background (dark mode default)         |
| `--brand-700`        | `#141E3A` | Elevated surfaces, cards                       |
| `--brand-500`        | `#1E3A5F` | Borders, dividers                              |
| `--accent-primary`   | `#00D4AA` | Primary CTAs, active states, key metrics       |
| `--accent-secondary` | `#FF6B35` | Secondary CTAs, hover states, "deploy" actions |
| `--accent-tertiary`  | `#FFD600` | Critical alerts, badges, micro-interactions    |
| `--neutral-100`      | `#F8FAFC` | Primary text                                   |
| `--neutral-300`      | `#94A3B8` | Secondary text                                 |
| `--neutral-500`      | `#64748B` | Muted text                                     |

### Typography

- **Display**: Space Grotesk (400-700)
- **Body**: DM Sans (400-600)
- **Code**: JetBrains Mono (400-500)

Fluid type scale using `clamp()` for responsive sizing.

### Spacing

8px base unit with scale: 4, 8, 16, 24, 32, 48, 64, 96, 128px

### Container

Max-width: 1280px, Gutters: 24px desktop / 16px mobile

## Animation Principles

1. **Orchestrated Page Load**: Single timeline (~1.2s) - hero graphic draws, headline types in, CTAs fade up, metrics count up
2. **Scroll-Triggered Reveals**: Sections fade/slide up on viewport entry, staggered by 80ms
3. **Meaningful Micro-interactions**: Magnetic buttons, card lift + border glow, link underline draw, counter animations
4. **Reduced Motion**: All non-essential motion instantly disabled via `prefers-reduced-motion: reduce`

## Deployment

### Netlify (Recommended)

1. Connect repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variables:
   - `NETLIFY_AUTH_TOKEN` (for GitHub Actions)
   - `NETLIFY_SITE_ID` (for GitHub Actions)

### GitHub Actions CI/CD

The `.github/workflows/deploy.yml` handles:

- Type checking (`astro check`)
- Production build
- Preview deployments for PRs
- Production deployment on merge to main

Required secrets:

- `NETLIFY_AUTH_TOKEN`
- `NETLIFY_SITE_ID`

## Contact Form

The contact form uses Netlify Forms with progressive enhancement:

- Works without JavaScript (standard form POST)
- Enhanced with client-side validation when JS loads
- Shows loading/success states
- Honeypot spam protection included

## Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start development server         |
| `npm run build`   | Build for production             |
| `npm run preview` | Preview production build locally |
| `npm run format`  | Format code with Prettier        |
| `npx astro check` | Type-check Astro files           |

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

Private - All rights reserved.
