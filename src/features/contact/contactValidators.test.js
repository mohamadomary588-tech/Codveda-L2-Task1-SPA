import { describe, expect, it } from "vitest";
import { SERVICES, TIMELINE_OPTIONS } from "../../data/studioData.js";
import {
  FIELD_LIMITS,
  validateContactDraft,
  validateContactField,
} from "./contactValidators.js";

const VALID_DRAFT = Object.freeze({
  name: "Alex Rivera",
  email: "alex@northline.dev",
  company: "Northline Labs",
  timeline: TIMELINE_OPTIONS[0].value,
  message:
    "We need a modular React architecture review and token audit before Q3.",
});

describe("contactValidators", () => {
  it("accepts a complete, valid inquiry draft with an allowlisted service", () => {
    const result = validateContactDraft(VALID_DRAFT, SERVICES[0].id);

    expect(result.isValid).toBe(true);
    expect(Object.values(result.errors).every((msg) => msg === "")).toBe(true);
  });

  it("allows an optional company and null service selection", () => {
    const result = validateContactDraft(
      { ...VALID_DRAFT, company: "   " },
      null,
    );

    expect(result.isValid).toBe(true);
    expect(result.errors.company).toBe("");
    expect(result.errors.service).toBe("");
  });

  it("rejects empty and out-of-bounds name values", () => {
    expect(validateContactField("name", "   ")).toMatch(/enter your name/i);
    expect(validateContactField("name", "A")).toMatch(/at least 2/i);
    expect(
      validateContactField("name", "a".repeat(FIELD_LIMITS.nameMax + 1)),
    ).toMatch(/or fewer/i);
  });

  it("rejects malformed emails, consecutive dots, and oversized addresses", () => {
    expect(validateContactField("email", "")).toMatch(/enter a work/i);
    expect(validateContactField("email", "not-an-email")).toMatch(
      /valid email/i,
    );
    expect(validateContactField("email", "alex..r@studio.com")).toMatch(
      /valid email/i,
    );
    expect(validateContactField("email", `${"a".repeat(250)}@b.co`)).toMatch(
      /too long/i,
    );
  });

  it("enforces message length boundaries and permits normal multiline text", () => {
    expect(validateContactField("message", "Too short")).toMatch(/at least/i);
    expect(
      validateContactField("message", "x".repeat(FIELD_LIMITS.messageMax + 1)),
    ).toMatch(/or fewer/i);
    expect(
      validateContactField(
        "message",
        "Line one of the brief.\n\tLine two with details.",
      ),
    ).toBe("");
  });

  it("rejects ASCII control characters in single-line and multiline fields", () => {
    expect(validateContactField("name", "Alex\u0000Rivera")).toMatch(
      /unsupported characters/i,
    );
    expect(validateContactField("company", "Northline\u001bLabs")).toMatch(
      /unsupported characters/i,
    );
    expect(
      validateContactField(
        "message",
        "Valid length overview text with null byte \u0000 injected.",
      ),
    ).toMatch(/unsupported control characters/i);
  });

  it("rejects tampered timeline and service values outside the allowlists", () => {
    const result = validateContactDraft(
      { ...VALID_DRAFT, timeline: "yesterday-hack" },
      "non-existent-service",
    );

    expect(result.isValid).toBe(false);
    expect(result.errors.timeline).toMatch(/valid target timeline/i);
    expect(result.errors.service).toMatch(/valid studio practice/i);
  });
});
