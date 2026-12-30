// Mirror THEME in index.html's pre-mount script to avoid theme flash on reload.
export const STORAGE_KEYS = Object.freeze({
  THEME: "northline:theme:v1",
  SELECTED_SERVICE: "northline:service:v1",
});

export const ALLOWED_THEMES = Object.freeze(["light", "dark"]);

export const STUDIO_METRICS = Object.freeze([
  Object.freeze({
    id: "practices",
    value: "03",
    label: "Core engineering practices",
  }),
  Object.freeze({
    id: "sprint-window",
    value: "2–6w",
    label: "Typical scoped delivery",
  }),
  Object.freeze({
    id: "direct-access",
    value: "1:1",
    label: "Direct frontend ownership",
  }),
  Object.freeze({
    id: "response-target",
    value: "24h",
    label: "Target inquiry response",
  }),
]);

export const SERVICES = Object.freeze([
  Object.freeze({
    id: "web-architecture",
    index: "01",
    title: "Frontend Architecture & SPAs",
    shortLabel: "Frontend SPA",
    typicalDuration: "3–6 weeks",
    summary:
      "Modular React applications engineered with clear state boundaries, lazy route loading, resilient error handling, and predictable deployments.",
    deliverables: Object.freeze([
      "Feature-sliced folder and routing architecture",
      "State ownership design with Context or minimal stores",
      "SPA deployment config with fallback rewrites and headers",
    ]),
  }),
  Object.freeze({
    id: "design-systems",
    index: "02",
    title: "Design Systems & UI Engineering",
    shortLabel: "Design System",
    typicalDuration: "2–4 weeks",
    summary:
      "Token-driven interfaces built with semantic HTML, scoped CSS Modules, responsive fluid grids, and dual-theme consistency without runtime bloat.",
    deliverables: Object.freeze([
      "Semantic color, type, spacing, and motion tokens",
      "Reusable accessible primitives (buttons, forms, badges)",
      "Responsive verification across mobile to widescreen",
    ]),
  }),
  Object.freeze({
    id: "performance-audit",
    index: "03",
    title: "Quality, Performance & A11y Audits",
    shortLabel: "Quality Audit",
    typicalDuration: "1–2 weeks",
    summary:
      "Structured reviews covering rendering bottlenecks, keyboard and screen-reader behavior, input validation safety, and maintainable code health.",
    deliverables: Object.freeze([
      "Severity-ranked findings with concrete remediation steps",
      "Bundle splitting and unnecessary re-render cleanup",
      "Keyboard navigation, focus flow, and contrast checks",
    ]),
  }),
]);

export const SERVICE_ID_SET = new Set(SERVICES.map((service) => service.id));

export function getServiceById(serviceId) {
  if (typeof serviceId !== "string" || !SERVICE_ID_SET.has(serviceId)) {
    return null;
  }

  return SERVICES.find((service) => service.id === serviceId) ?? null;
}

export const PROCESS_STEPS = Object.freeze([
  Object.freeze({
    index: "01",
    title: "Scope & Constraints",
    description:
      "Turn product goals into explicit functional boundaries, user journeys, and non-functional quality targets before writing UI code.",
  }),
  Object.freeze({
    index: "02",
    title: "Architecture & Tokens",
    description:
      "Define route structure, state ownership, persistence limits, and semantic CSS tokens so features stay decoupled as the app grows.",
  }),
  Object.freeze({
    index: "03",
    title: "Incremental Delivery",
    description:
      "Ship verified vertical slices in clean atomic commits—keeping builds passing after every routing, state, and UI milestone.",
  }),
  Object.freeze({
    index: "04",
    title: "Audit & Release Hardening",
    description:
      "Validate edge cases, keyboard focus flow, theme contrast, production chunking, and hosting fallback rewrites prior to launch.",
  }),
]);

export const TECH_STACK = Object.freeze([
  Object.freeze({
    group: "Core Runtime",
    items: Object.freeze(["React", "Vite", "JavaScript (ES Modules)"]),
  }),
  Object.freeze({
    group: "Routing & State",
    items: Object.freeze([
      "React Router",
      "Split React Contexts",
      "Custom Hooks",
    ]),
  }),
  Object.freeze({
    group: "Styling & Motion",
    items: Object.freeze([
      "CSS Design Tokens",
      "CSS Modules",
      "Reduced-Motion Queries",
    ]),
  }),
  Object.freeze({
    group: "Deployment & Hardening",
    items: Object.freeze([
      "Vercel SPA Rewrites",
      "Security Headers",
      "Client-Side Error Boundary",
    ]),
  }),
]);

export const TIMELINE_OPTIONS = Object.freeze([
  Object.freeze({ value: "immediate", label: "Within 2 weeks" }),
  Object.freeze({ value: "quarter", label: "This quarter (1–3 months)" }),
  Object.freeze({ value: "exploratory", label: "Exploring options" }),
]);
