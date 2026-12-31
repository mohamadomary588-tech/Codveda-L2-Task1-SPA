# ADR-001: Split React Contexts and In-Memory PII Isolation

- **Status:** Accepted
- **Date:** 2026-12-31

## Context

Northline Studio shares two global state concerns across three routes (`/`, `/about`, `/contact`): the active theme (`light` | `dark`) and the inquiry workflow (selected practice focus, unsubmitted form draft, and client-side demo receipt). Putting both in one Context couples theme updates to form keystrokes, and persisting form fields in `localStorage` stores personal data on disk without a backend or user consent model.

## Decision

1. Split global state into `ThemeContext` and `InquiryContext`, composed in `AppProvider`.
2. Persist only two allowlisted, non-PII keys via `useLocalStorage`:
   - `northline:theme:v1` (`"light"` | `"dark"`)
   - `northline:service:v1` (allowlisted `SERVICE_ID_SET` ID or `null`)
3. Keep `draft` and `lastSubmission` strictly in React state (memory only), preserving drafts across client-side route transitions while clearing them on full page reload or explicit reset.

## Alternatives

- **Single `AppContext`:** Simpler provider tree, rejected because theme toggles and draft edits would trigger broader consumer re-renders.
- **Redux Toolkit / Zustand:** Additional dependency and boilerplate disproportionate to three routes and two small state domains.
- **Persisting form drafts in `localStorage`:** Survives reloads, rejected to avoid retaining unencrypted PII on shared browsers in a demo-only application.

## Consequences

- Positive: Narrower re-render surface, explicit privacy boundary covered by integration testing, and safe recovery from malformed JSON or tampered storage entries.
- Negative: Unsubmitted drafts clear on full page refresh or tab close (disclosed in the UI).
- Neutral: Uses built-in React APIs with no extra state library.

## Risks and Mitigations

- **Tampered or corrupt `localStorage` values:** Values are validated against `ALLOWED_THEMES` and `SERVICE_ID_SET`; malformed JSON falls back to defaults.
- **Multi-tab sync drift:** Not implemented today; acceptable for local theme and focus preference state.

## Revisit Conditions

- Adding a backend API, authentication, multi-step persistent wizards, or high-frequency client state needing selector subscriptions or server-cache management.
