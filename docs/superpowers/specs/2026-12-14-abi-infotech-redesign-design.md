# ABI Infotech Solutions - Website Redesign Design Document

**Date**: 2026-12-14  
**Status**: Pending Approval  
**Project**: Complete website redesign for abinfotechsolutions.com

---

## Intent & Why

ABI Infotech Solutions is an IT services/consulting company (custom software, staffing, managed services, cloud, DevOps) whose current website looks like generic "AI-generated" template — purple gradient, glassmorphism, zero credibility signals. The goal is to create a **bold, differentiated brand statement** that immediately communicates expertise, credibility, and uniqueness — the kind of site that makes prospects think "these people are serious professionals" within 3 seconds.

The redesign must serve a mixed audience: enterprise decision-makers, startup founders, and technical buyers — all evaluating whether ABI is the right partner.

---

## Goals

1. **Credibility First**: Every page element reinforces expertise — real case studies, metrics, team, client logos, technical depth
2. **Differentiated Visual Identity**: Ownable brand system (color, typography, graphic language) that stands apart from the sea of blue/purple IT consulting sites
3. **Premium Motion**: GSAP-driven animations that feel crafted, not decorative — meaningful interactions that guide understanding
4. **Performance & SEO**: Static-first Astro build for instant loads, perfect Core Web Vitals, search visibility
5. **Content-First Architecture**: Information architecture that lets prospects self-qualify and find what they need fast

## Non-Goals

- No generic "SaaS card kit" layouts (identical rounded cards, soft shadows, gradient washes)
- No template chrome: ALL-CAPS eyebrow labels, middle-dot meta strings, monospace micro-labels, tinted near-blacks
- No warm cream/terracotta or acid-green/vermilion default palettes
- No animation for animation's sake — every motion serves a purpose

## Anti-Goals (What Would Make This a Failure)

- Site still feels "template-y" or "AI-generated" after launch
- Prospects can't quickly understand what ABI does or why they're different
- Slow loads, poor mobile, accessibility gaps
- Brand system that can't scale to sales decks, proposals, swag

---

## Constraints

- **Tech**: Astro + Tailwind CSS + GSAP (static-first, island hydration)
- **Pages**: Home, About, Services, Case Studies, Contact (5 core pages)
- **Content**: Must work with real content (case studies, team bios, service details) — no lorem ipsum in final
- **Brand**: Created from scratch — no existing assets to constrain
- **Budget/Timeline**: Single developer build, pragmatic scope

---

## Approaches Considered

### Technical Approach

| Option                             | Pros                                                                                                     | Cons                                                                 | Verdict       |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------- | ------------- |
| **Astro + Tailwind + GSAP**        | Static-first, island arch, best SEO/perf, industry standard for marketing sites, GSAP for premium motion | Learning curve if new to Astro                                       | ✅ **Chosen** |
| Next.js + Tailwind + Framer Motion | Full React ecosystem, future app features                                                                | Heavier, overkill for content site, client-side hydration by default | Rejected      |
| Vanilla JS + Vite + Custom CSS     | Zero overhead, total control                                                                             | More dev time, no component model, harder to maintain                | Rejected      |
| React + Vite SPA + GSAP            | App-like transitions                                                                                     | SEO challenges, heavier, over-engineered                             | Rejected      |

### Visual Direction

| Option                                    | Pros                                                | Cons                                               | Verdict       |
| ----------------------------------------- | --------------------------------------------------- | -------------------------------------------------- | ------------- |
| **Bold / Differentiated Brand Statement** | Ownable identity, memorable, stands out in category | Requires strong design POV, risk of polarizing     | ✅ **Chosen** |
| Technical Precision / Systems             | Credible, engineer-friendly                         | Can feel cold, many competitors do this            | Rejected      |
| Human-Centered / Partnership              | Approachable, trust-building                        | Hard to differentiate, photography dependent       | Rejected      |
| Minimal / Content-First Authority         | Premium, confident                                  | Risk of feeling sterile without strong type system | Rejected      |

---

## The Chosen Approach: Bold Differentiated Brand Statement

### Brand Concept: "Precision in Motion"

ABI solves complex technical problems for companies that can't afford to get it wrong. The visual language reflects **controlled power** — systems that move with intent, not chaos. Think: a well-architected distributed system, not a startup MVP.

### Color System (4-6 Core Values)

```
--brand-900: #0A0F1A     // Deep space navy - primary background
--brand-700: #141E3A     // Elevated surfaces
--brand-500: #1E3A5F     // Subtle borders, dividers

--accent-primary: #00D4AA  // Electric teal - energy, precision, forward motion
--accent-secondary: #FF6B35 // Coral/Orange - human warmth, urgency, deploy
--accent-tertiary: #FFD600  // Sharp yellow - attention, highlights, warnings

--neutral-100: #F8FAFC    // Clean white for light mode / inverse
--neutral-300: #94A3B8    // Muted text
--neutral-500: #64748B    // Secondary text
```

**Usage Rules**:

- Dark mode default (--brand-900 background) — IT buyers expect it
- Accent-primary (#00D4AA) for primary CTAs, active states, key data points
- Accent-secondary (#FF6B35) for secondary CTAs, hover states, "deploy" actions
- Accent-tertiary (#FFD600) sparingly — only for critical alerts, badges, micro-interactions
- Never use accent colors as large background fills — they're signals, not decoration

### Typography

| Role                  | Font                                   | Why                                                                            |
| --------------------- | -------------------------------------- | ------------------------------------------------------------------------------ |
| **Display/Headlines** | **Space Grotesk** (Variable: 400-700)  | Technical but distinctive, geometric precision, excellent at large sizes       |
| **UI/Body**           | **DM Sans** (Variable: 400-600)        | Clean, highly readable, neutral but not generic, pairs well with Space Grotesk |
| **Code/Technical**    | **JetBrains Mono** (Variable: 400-500) | Developer credibility, terminal authenticity                                   |

**Type Scale** (clamp-based, fluid):

- Display XL: clamp(3.5rem, 8vw, 6rem) / 1.05 leading / -0.02em tracking
- Display LG: clamp(2.5rem, 5vw, 4rem) / 1.1 leading
- H1: clamp(2rem, 4vw, 3rem) / 1.2 leading
- H2: clamp(1.5rem, 3vw, 2.25rem) / 1.3 leading
- H3: 1.25rem / 1.4 leading
- Body LG: 1.125rem / 1.7 leading
- Body: 1rem / 1.7 leading
- Body SM: 0.875rem / 1.6 leading
- Caption: 0.75rem / 1.5 leading / uppercase / 0.05em tracking

### Layout Concept

**Grid System**: 12-column fluid grid, max-width 1280px, 24px gutters desktop / 16px mobile

- **Alignment**: Left-aligned by default (technical, scannable), centered only for hero statements
- **Rhythm**: 8px base unit, vertical spacing scale: 4, 8, 16, 24, 32, 48, 64, 96, 128px
- **Sections**: Generous padding (96px desktop / 64px mobile) — content breathes

**ASCII Wireframe - Homepage**:

```
┌─────────────────────────────────────────────────────────────┐
│  NAV: Logo | Services | Case Studies | About | Contact [CTA] │
├─────────────────────────────────────────────────────────────┤
│  HERO                                                         │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │  [Animated Graphic: Network topology / Data flow]       │  │
│  │                                                         │  │
│  │  "We build the systems                                  │  │
│  │   your business runs on."                               │  │
│  │                                                         │  │
│  │  [Primary CTA]  [Secondary CTA]   [Metrics Strip]      │  │
│  └─────────────────────────────────────────────────────────┘  │
├─────────────────────────────────────────────────────────────┤
│  TRUST BAR: Client logos (grayscale, hover→color)            │
├─────────────────────────────────────────────────────────────┤
│  SERVICES OVERVIEW (3 columns, hover→expand)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │ Custom SW    │  │ Cloud/DevOps │  │ Staffing     │       │
│  │ [icon + desc]│  │ [icon + desc]│  │ [icon + desc]│       │
│  └──────────────┘  └──────────────┘  └──────────────┘       │
├─────────────────────────────────────────────────────────────┤
│  FEATURED CASE STUDY (1 hero + 2 cards)                      │
│  ┌────────────────────────┐  ┌──────────┐  ┌──────────┐     │
│  │ Enterprise Modernization│  │ FinTech  │  │ Health   │     │
│  │ $2.4M saved • 40% faster│  │ Platform │  │ Portal   │     │
│  └────────────────────────┘  └──────────┘  └──────────┘     │
├─────────────────────────────────────────────────────────────┤
│  DIFFERENTIATORS (Why ABI) - Icon + Statement grid           │
├─────────────────────────────────────────────────────────────┤
│  FOOTER: Newsletter | Links | Social | Copyright             │
└─────────────────────────────────────────────────────────────┘
```

### Motion Principles (GSAP)

1. **One orchestrated page-load sequence** — hero graphic draws, headline types in, CTAs fade up, metrics count up. Single timeline, ~1.2s total.
2. **Scroll-triggered reveals** — sections fade/slide up as they enter viewport, staggered by 0.08s. `prefers-reduced-motion` respected (instant).
3. **Meaningful micro-interactions**:
   - Nav links: underline draws on hover (not instant)
   - Cards: subtle lift + border glow on hover
   - Buttons: magnetic pull, ripple on click
   - Case study metrics: count-up on scroll into view
4. **No decoration-only animation** — if it doesn't guide attention or confirm action, cut it.

### Graphic Language

- **Primary Motif**: "Node & Edge" — abstract network topology visualized as animated SVG. Nodes = services/capabilities, edges = integrations/flow. Generative, never static.
- **Secondary Motif**: "Terminal Aesthetic" — monospace code snippets, command prompts, deploy logs as background texture (low opacity).
- **Data Visualization**: Real metrics displayed as mini sparklines, not static numbers.
- **Icon System**: Custom inline SVG set — geometric, 2px stroke, consistent 24×24 viewBox.

---

## What's Left to the Builder

1. **Content Strategy**: Finalize all copy (headlines, service descriptions, case study narratives, team bios) — client provides raw material, builder shapes it
2. **Photography/Imagery**: Source or art-direct team photos, office/environment shots, client work imagery
3. **Case Study Depth**: Determine structure for case study pages (problem/solution/results/tech stack/testimonial)
4. **Form Handling**: Contact form backend (Netlify Forms / Formspree / custom API)
5. **Analytics**: Plausible / GA4 / Umami setup
6. **Deployment**: Netlify / Vercel / Cloudflare Pages config with preview deploys

---

## Approval

**Please review and confirm:**

- [ ] Technical approach: Astro + Tailwind + GSAP
- [ ] Visual direction: Bold Differentiated Brand Statement ("Precision in Motion")
- [ ] Color system, typography, layout concept as described
- [ ] Motion principles and graphic language
- [ ] Page structure (5 pages) and homepage wireframe

**Once approved**, I'll invoke `superpowers:writing-plans` to create the detailed implementation plan with task breakdown.
