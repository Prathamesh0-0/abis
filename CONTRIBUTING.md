# Contributing to ABI Infotech Solutions Website

Thank you for considering contributing! This document outlines the development workflow and standards.

## Development Workflow

### 1. Branch Strategy

- `main` - Production-ready code, protected branch
- Feature branches: `feat/description` (e.g., `feat/add-testimonials`)
- Fix branches: `fix/description` (e.g., `fix/mobile-nav-toggle`)
- Chore branches: `chore/description` (e.g., `chore/update-dependencies`)

### 2. Commit Messages

Follow Conventional Commits:

```
type(scope): description

[optional body]

[optional footer]
```

Types:

- `feat` - New feature
- `fix` - Bug fix
- `chore` - Maintenance, dependencies, tooling
- `docs` - Documentation
- `style` - Formatting, missing semicolons, etc.
- `refactor` - Code restructuring without behavior change
- `perf` - Performance improvement
- `test` - Adding tests

Examples:

```
feat(contact): add form validation with progressive enhancement
fix(header): mobile nav toggle not closing on link click
chore(deps): update GSAP to 3.12.5
docs(readme): add deployment instructions
```

### 3. Pull Request Process

1. Create feature branch from `main`
2. Make changes with focused commits
3. Run `npm run build` and verify locally
4. Run `npm run format` to ensure consistent formatting
5. Open PR against `main`
6. Ensure CI passes (type check, build)
7. Request review
8. Merge after approval (squash and merge preferred)

## Code Standards

### TypeScript

- Strict mode enabled (`strict: true`, `noUncheckedIndexedAccess: true`)
- Prefer interfaces over type aliases for object shapes
- Use path aliases: `@/`, `@components/`, `@layouts/`, `@styles/`, `@utils/`
- Avoid `any` - use `unknown` or proper types

### Astro

- Use component props interfaces with JSDoc comments for complex props
- Prefer `<script is:inline>` for page-specific scripts
- Use `<script>` in components for component-scoped JS
- Keep frontmatter lean - move large data to separate files (see `src/data/`)

### CSS/Tailwind

- Design tokens defined in `src/styles/tokens.css` as CSS custom properties
- Use Tailwind utilities for layout/spacing, custom CSS for design-system-specific styles
- Component-scoped `<style>` blocks in `.astro` files
- Global utilities in `src/styles/global.css`
- Mobile-first responsive design (breakpoints: 640, 768, 1024, 1280)

### Animations (GSAP)

- Register ScrollTrigger in `public/scripts/main.js`
- Use shared utilities from `src/scripts/scroll-reveals.js`
- Respect `prefers-reduced-motion` - test with it enabled
- Keep animations performant: use `transform`/`opacity`, avoid layout thrashing
- Page load timelines in page-specific animation files

### Accessibility

- Semantic HTML5 elements (`<header>`, `<main>`, `<footer>`, `<section>`, `<article>`, `<nav>`)
- Proper heading hierarchy (h1 → h2 → h3)
- ARIA labels where needed (`aria-label`, `aria-labelledby`, `aria-describedby`)
- Focus visible states on all interactive elements
- Color contrast: WCAG AA minimum (4.5:1 text, 3:1 UI)
- Keyboard navigation: all interactive elements reachable and operable
- Screen reader testing: NVDA (Windows), VoiceOver (Mac)

## Adding New Pages

1. Create page in `src/pages/` (e.g., `pricing.astro`)
2. Create components in `src/components/[feature]/` if needed
3. Add page-specific animations in `src/scripts/[page]-animations.js`
4. Import shared scroll utilities from `scroll-reveals.js`
5. Update navigation in `Header.astro` and `Footer.astro`
6. Add to sitemap (Astro generates automatically)

## Adding Case Studies

Edit `src/data/case-studies.js` - this avoids Astro frontmatter parsing limits with large arrays.

Each case study needs:

- `client`, `tag`, `metric`, `metric2`, `description`, `tech`, `link`, `categories`
- Optional: `featured: true` for hero card on homepage

## Performance Guidelines

- Static-first: prefer server-rendered HTML over client-side hydration
- Use `client:visible` or `client:idle` for interactive islands only
- Optimize images: WebP/AVIF, appropriate dimensions, `loading="lazy"`
- Fonts: Preconnect to Google Fonts, use `font-display: swap`
- CSS: Critical styles inlined, non-critical deferred
- JS: Minimal, modular, code-split per page

## Testing Checklist

Before submitting PR:

- [ ] `npm run build` succeeds
- [ ] `npx astro check` passes (no TypeScript errors)
- [ ] `npm run format` shows no changes needed
- [ ] Dev server runs without console errors
- [ ] All 5 pages render correctly
- [ ] Mobile navigation works
- [ ] Contact form validates and submits
- [ ] Animations work and respect `prefers-reduced-motion`
- [ ] Keyboard navigation works on all pages
- [ ] No accessibility violations (run axe-core in browser DevTools)

## Questions?

Open an issue or ask in the PR. Happy coding!
