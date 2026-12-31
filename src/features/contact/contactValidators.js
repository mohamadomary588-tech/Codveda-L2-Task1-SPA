import { SERVICE_ID_SET, TIMELINE_OPTIONS } from "../../data/studioData.js";

export const FIELD_LIMITS = Object.freeze({
  nameMin: 2,
  nameMax: 80,
  companyMax: 100,
  emailMax: 254,
  messageMin: 20,
  messageMax: 1500,
});

const ALLOWED_TIMELINES = new Set(TIMELINE_OPTIONS.map((opt) => opt.value));
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function hasControlCharacters(value, { allowWhitespace = false } = {}) {
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (allowWhitespace && (code === 9 || code === 10 || code === 13)) {
      continue;
    }
    if (code < 32 || code === 127) {
      return true;
    }
  }
  return false;
}

export function validateContactField(field, rawValue) {
  const value = typeof rawValue === "string" ? rawValue : "";
  const trimmed = value.trim();

  switch (field) {
    case "name": {
      if (!trimmed) {
        return "Enter your name.";
      }
      if (trimmed.length < FIELD_LIMITS.nameMin) {
        return `Name must be at least ${FIELD_LIMITS.nameMin} characters.`;
      }
      if (trimmed.length > FIELD_LIMITS.nameMax) {
        return `Name must be ${FIELD_LIMITS.nameMax} characters or fewer.`;
      }
      if (hasControlCharacters(value)) {
        return "Name contains unsupported characters.";
      }
      return "";
    }

    case "email": {
      if (!trimmed) {
        return "Enter a work or personal email address.";
      }
      if (trimmed.length > FIELD_LIMITS.emailMax) {
        return "Email address is too long.";
      }
      if (
        hasControlCharacters(value) ||
        trimmed.includes("..") ||
        !EMAIL_PATTERN.test(trimmed)
      ) {
        return "Enter a valid email address (for example, alex@studio.com).";
      }
      return "";
    }

    case "company": {
      if (!trimmed) {
        return "";
      }
      if (trimmed.length > FIELD_LIMITS.companyMax) {
        return `Company or team name must be ${FIELD_LIMITS.companyMax} characters or fewer.`;
      }
      if (hasControlCharacters(value)) {
        return "Company name contains unsupported characters.";
      }
      return "";
    }

    case "timeline": {
      if (!ALLOWED_TIMELINES.has(value)) {
        return "Choose a valid target timeline.";
      }
      return "";
    }

    case "message": {
      if (!trimmed) {
        return "Describe your project goals, stack, or key constraints.";
      }
      if (trimmed.length < FIELD_LIMITS.messageMin) {
        return `Please share at least ${FIELD_LIMITS.messageMin} characters so the brief has enough context.`;
      }
      if (value.length > FIELD_LIMITS.messageMax) {
        return `Project brief must be ${FIELD_LIMITS.messageMax} characters or fewer.`;
      }
      if (hasControlCharacters(value, { allowWhitespace: true })) {
        return "Project brief contains unsupported control characters.";
      }
      return "";
    }

    default:
      return "";
  }
}

export function validateContactDraft(draft, selectedServiceId = null) {
  const safeDraft = draft && typeof draft === "object" ? draft : {};
  const errors = {
    name: validateContactField("name", safeDraft.name),
    email: validateContactField("email", safeDraft.email),
    company: validateContactField("company", safeDraft.company),
    timeline: validateContactField("timeline", safeDraft.timeline),
    message: validateContactField("message", safeDraft.message),
    service:
      selectedServiceId !== null &&
      selectedServiceId !== "" &&
      !SERVICE_ID_SET.has(selectedServiceId)
        ? "Select a valid studio practice."
        : "",
  };

  const isValid = Object.values(errors).every((message) => message === "");
  return { isValid, errors };
}
