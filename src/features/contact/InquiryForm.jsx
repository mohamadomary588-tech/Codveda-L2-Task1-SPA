import { useRef, useState } from "react";
import { Button } from "../../components/ui/Button.jsx";
import { SERVICES, TIMELINE_OPTIONS } from "../../data/studioData.js";
import { useInquiry } from "../../hooks/useInquiry.js";
import { FIELD_LIMITS, validateContactDraft } from "./contactValidators.js";
import styles from "./InquiryForm.module.css";

const FOCUS_ORDER = ["name", "email", "company", "timeline", "message"];

export default function InquiryForm() {
  const {
    selectedServiceId,
    selectedService,
    selectService,
    clearSelectedService,
    draft,
    updateDraft,
    resetDraft,
    recordSubmission,
  } = useInquiry();

  const [touched, setTouched] = useState({});
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const companyRef = useRef(null);
  const timelineRef = useRef(null);
  const messageRef = useRef(null);

  const validation = validateContactDraft(draft, selectedServiceId);

  function getVisibleError(field) {
    if (!hasSubmitted && !touched[field]) {
      return "";
    }
    return validation.errors[field];
  }

  function handleBlur(field) {
    setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
  }

  function handleServiceChange(event) {
    const nextId = event.target.value;
    if (nextId === "") {
      clearSelectedService();
      return;
    }
    selectService(nextId);
  }

  function handleClearDraft() {
    resetDraft();
    setTouched({});
    setHasSubmitted(false);
    nameRef.current?.focus();
  }

  function handleSubmit(event) {
    event.preventDefault();
    setHasSubmitted(true);

    const result = validateContactDraft(draft, selectedServiceId);
    if (!result.isValid) {
      const refsByField = {
        name: nameRef,
        email: emailRef,
        company: companyRef,
        timeline: timelineRef,
        message: messageRef,
      };
      const firstInvalidField = FOCUS_ORDER.find(
        (field) => result.errors[field],
      );
      if (firstInvalidField) {
        refsByField[firstInvalidField].current?.focus();
      }
      return;
    }

    recordSubmission(selectedService?.title ?? "General inquiry");
  }

  const hasDraftInput =
    draft.name.length > 0 ||
    draft.email.length > 0 ||
    draft.company.length > 0 ||
    draft.message.length > 0;

  const nameError = getVisibleError("name");
  const emailError = getVisibleError("email");
  const companyError = getVisibleError("company");
  const timelineError = getVisibleError("timeline");
  const messageError = getVisibleError("message");

  const errorCount = hasSubmitted
    ? FOCUS_ORDER.filter((field) => validation.errors[field]).length
    : 0;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formHeader}>
        <h2 className={styles.formTitle}>Project Brief</h2>
        <p className={styles.formSubtitle}>
          Fields marked optional can be left blank. Unsubmitted text stays in
          session memory while you navigate across Home and About.
        </p>
      </div>

      {errorCount > 0 && (
        <div className={styles.errorBanner} role="alert">
          Please review {errorCount === 1 ? "1 field" : `${errorCount} fields`}{" "}
          highlighted below before submitting.
        </div>
      )}

      <div className={styles.field}>
        <label htmlFor="contact-service" className={styles.label}>
          Practice focus
        </label>
        <select
          id="contact-service"
          name="service"
          className={styles.select}
          value={selectedServiceId ?? ""}
          onChange={handleServiceChange}
          aria-describedby="contact-service-hint"
        >
          <option value="">General inquiry (no specific practice)</option>
          {SERVICES.map((service) => (
            <option key={service.id} value={service.id}>
              {service.index} — {service.title} ({service.typicalDuration})
            </option>
          ))}
        </select>
        <p id="contact-service-hint" className={styles.hint}>
          Synced live with Home, About, and the navigation badge.
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="contact-name" className={styles.label}>
            Your name
          </label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={FIELD_LIMITS.nameMax}
            className={[styles.input, nameError && styles.invalid]
              .filter(Boolean)
              .join(" ")}
            placeholder="Alex Rivera"
            value={draft.name}
            onChange={(e) => updateDraft("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? "contact-name-error" : undefined}
            required
          />
          {nameError && (
            <p id="contact-name-error" className={styles.error}>
              {nameError}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-email" className={styles.label}>
            Email address
          </label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={FIELD_LIMITS.emailMax}
            className={[styles.input, emailError && styles.invalid]
              .filter(Boolean)
              .join(" ")}
            placeholder="alex@company.com"
            value={draft.email}
            onChange={(e) => updateDraft("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "contact-email-error" : undefined}
            required
          />
          {emailError && (
            <p id="contact-email-error" className={styles.error}>
              {emailError}
            </p>
          )}
        </div>
      </div>

      <div className={styles.grid}>
        <div className={styles.field}>
          <div className={styles.labelRow}>
            <label htmlFor="contact-company" className={styles.label}>
              Company or team
            </label>
            <span className={styles.optional}>Optional</span>
          </div>
          <input
            ref={companyRef}
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={FIELD_LIMITS.companyMax}
            className={[styles.input, companyError && styles.invalid]
              .filter(Boolean)
              .join(" ")}
            placeholder="Northline Labs"
            value={draft.company}
            onChange={(e) => updateDraft("company", e.target.value)}
            onBlur={() => handleBlur("company")}
            aria-invalid={Boolean(companyError)}
            aria-describedby={
              companyError ? "contact-company-error" : undefined
            }
          />
          {companyError && (
            <p id="contact-company-error" className={styles.error}>
              {companyError}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="contact-timeline" className={styles.label}>
            Target timeline
          </label>
          <select
            ref={timelineRef}
            id="contact-timeline"
            name="timeline"
            className={[styles.select, timelineError && styles.invalid]
              .filter(Boolean)
              .join(" ")}
            value={draft.timeline}
            onChange={(e) => updateDraft("timeline", e.target.value)}
            onBlur={() => handleBlur("timeline")}
            aria-invalid={Boolean(timelineError)}
            aria-describedby={
              timelineError ? "contact-timeline-error" : undefined
            }
          >
            {TIMELINE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {timelineError && (
            <p id="contact-timeline-error" className={styles.error}>
              {timelineError}
            </p>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <div className={styles.labelRow}>
          <label htmlFor="contact-message" className={styles.label}>
            Project overview
          </label>
          <span className={styles.counter} aria-live="off">
            {draft.message.length}/{FIELD_LIMITS.messageMax}
          </span>
        </div>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          maxLength={FIELD_LIMITS.messageMax}
          className={[styles.textarea, messageError && styles.invalid]
            .filter(Boolean)
            .join(" ")}
          placeholder="Outline what you are building, current technical bottlenecks, or what you would like audited..."
          value={draft.message}
          onChange={(e) => updateDraft("message", e.target.value)}
          onBlur={() => handleBlur("message")}
          aria-invalid={Boolean(messageError)}
          aria-describedby={
            messageError ? "contact-message-error" : "contact-message-hint"
          }
          required
        />
        {messageError ? (
          <p id="contact-message-error" className={styles.error}>
            {messageError}
          </p>
        ) : (
          <p id="contact-message-hint" className={styles.hint}>
            Minimum {FIELD_LIMITS.messageMin} characters.{" "}
            {validation.errors.message === "" ? "Ready to submit." : ""}
          </p>
        )}
      </div>

      <div className={styles.footer}>
        <p className={styles.disclosure}>
          Demo disclosure: submitting validates your brief locally and generates
          a session receipt without transmitting personal data or saving it to{" "}
          <code>localStorage</code>.
        </p>

        <div className={styles.actions}>
          <Button type="submit">
            <span>Submit project brief</span>
            <span aria-hidden="true">→</span>
          </Button>
          <Button
            variant="ghost"
            onClick={handleClearDraft}
            disabled={!hasDraftInput && !hasSubmitted}
          >
            Clear draft
          </Button>
        </div>
      </div>
    </form>
  );
}
