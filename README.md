# ADR-003: Pathname-Derived Drawer State and Programmatic Route Focus

- **Status:** Accepted
- **Date:** 2026-12-31

## Context

Client-side SPA navigation does not trigger a browser document reload, which can leave keyboard focus on clicked links or unmounted CTAs without notifying screen readers. Independently, storing mobile drawer visibility as a plain boolean can leave the panel open across browser Back/Forward navigation, outside clicks, or desktop breakpoint resizes.

## Decision

1. In `AppShell.jsx`, move focus to `<main id="main-content" tabIndex={-1}>` with `{ preventScroll: true }` on subsequent route transitions (guarded by `hasMountedRef` so initial load is unaffected) and expose a visually hidden `role="status"` `aria-live="polite"` route announcer.
2. In `Navbar.jsx`, store `openForPath` and derive `const menuOpen = openForPath === pathname`; attach `Escape` (restoring focus to the menu button), outside `pointerdown`, and `(min-width: 48rem)` media listeners only while open.
3. Gate `.page-enter` animations behind `@media (prefers-reduced-motion: reduce)` and set explicit `.select option` theme colors for dark-mode readability in Chromium-based browsers.

## Alternatives

- **`useEffect(() => setMenuOpen(false), [pathname])`:** Adds an extra render pass and conflicts with React 19's `react-hooks/set-state-in-effect` rule.
- **Focusing `<h1>` on every route:** Valid alternative; `<main>` was chosen here because lazy route chunks resolve asynchronously inside `<Suspense>`, whereas `<main>` stays mounted continuously inside `AppShell`.

## Consequences

- Positive: Predictable keyboard handoff across lazy routes, no effect-driven drawer reset, and clean behavior across history traversal and resizes.
- Negative: Real screen-reader phrasing (NVDA/VoiceOver/Narrator) still requires manual verification beyond jsdom tests.

## Risks and Mitigations

- **Lazy chunk latency:** The live announcer updates from `ROUTE_TITLES[pathname]` immediately while `RouteFallback` renders until the route chunk arrives.

## Revisit Conditions

- Migrating to a data router or introducing modal/drawer patterns that require full focus trapping (`inert` background / `aria-modal`).

npm install
npm run dev         # Start Vite dev server
npm test            # Run Vitest unit and integration suite once
npm run test:watch  # Interactive watch mode
npm run lint        # Run ESLint across app and test files
npm run build       # Create production bundle in dist/
npm run preview     # Preview built dist/ output locally

## WISH U HAPPY EXPERIENCE WITH MY SPA PROJECT THO ;)
