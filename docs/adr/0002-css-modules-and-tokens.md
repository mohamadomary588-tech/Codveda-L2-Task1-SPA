# ADR-002: Feature-Sliced Organization, Pure Validators, and CSS Modules

- **Status:** Accepted
- **Date:** 2026-12-31

## Context

The application uses a Swiss Editorial visual system with dual light/dark themes, hairline grids, service selection, and validated inquiry submission. Modules need clear boundaries, low runtime styling overhead, and isolated validation logic that can be unit-tested directly.

## Decision

1. Organize code by domain and responsibility: `src/app/` (shell wiring, routing, integration tests), `src/components/layout/` and `src/components/ui/` (shared chrome and primitives), `src/features/services/` and `src/features/contact/` (domain UI and validation), `src/context/`, `src/hooks/`, `src/data/studioData.js` (frozen single source of truth), and `src/styles/` (`reset.css`, `tokens.css`, `layout.css`).
2. Keep `contactValidators.js` pure (no React imports) with field length caps, a linear-time email regex, allowlist checks for timeline and service IDs, and ASCII control-character guards.
3. Style with semantic CSS custom properties (`tokens.css`) and scoped CSS Modules rather than runtime CSS-in-JS.

## Alternatives

- **Inline validation in `InquiryForm.jsx`:** Faster to write initially, rejected because rules become harder to reuse and unit-test independently.
- **Runtime CSS-in-JS:** Rejected to avoid runtime style injection overhead and keep strict CSP feasible.

## Consequences

- Positive: Validation rules are directly unit-testable; CSS Modules avoid selector collisions; frozen `studioData.js` removes duplicated copy across Home, About, and Contact.
- Negative: Missing custom property definitions fail silently at runtime (observed when omitted `--space-*` tokens collapsed padding until restored and verified visually).

## Risks and Mitigations

- **Silent CSS token regressions:** Check computed styles and visually inspect both themes at 320px, 768px, and 1280px+.
- **Client-side-only validation:** Sufficient for a frontend simulation; server-side validation is required before adding any real backend endpoint.

## Revisit Conditions

- Connecting a live submission API, sharing design tokens across multiple packages, or migrating to TypeScript.
