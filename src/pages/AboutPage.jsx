import { useRef } from "react";
import { Badge } from "../components/ui/Badge.jsx";
import { Button, LinkButton } from "../components/ui/Button.jsx";
import { SectionHeader } from "../components/ui/SectionHeader.jsx";
import { PROCESS_STEPS, TECH_STACK } from "../data/studioData.js";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useInquiry } from "../hooks/useInquiry.js";
import styles from "./AboutPage.module.css";

export default function AboutPage() {
  useDocumentTitle("About");
  const { selectedService, clearSelectedService } = useInquiry();
  const contextStatusRef = useRef(null);

  function handleClearFocus() {
    clearSelectedService();
    contextStatusRef.current?.focus();
  }

  return (
    <>
      <section className={styles.intro} aria-labelledby="about-hero-heading">
        <SectionHeader
          id="about-hero-heading"
          eyebrow="About · Northline Studio"
          title="Small-surface engineering built to outlast its launch."
          description="We treat frontend architecture as a series of explicit decisions—clear module boundaries, minimal dependencies, accessible defaults, and verifiable releases."
          as="h1"
          size="display"
        />

        <aside
          className={styles.contextPanel}
          data-active={selectedService ? "true" : "false"}
          aria-label="Active project focus"
        >
          <div className={styles.contextHeader}>
            <div
              ref={contextStatusRef}
              className={styles.contextStatus}
              tabIndex={-1}
              role="status"
              aria-live="polite"
            >
              <div className={styles.contextMeta}>
                <span className={styles.contextLabel}>
                  Cross-Page Context State
                </span>
                {selectedService ? (
                  <Badge tone="accent" dot>
                    {selectedService.index} · {selectedService.typicalDuration}
                  </Badge>
                ) : (
                  <Badge tone="neutral">No focus selected</Badge>
                )}
              </div>

              {selectedService ? (
                <>
                  <h2 className={styles.contextTitle}>
                    Active brief focus: {selectedService.title}
                  </h2>
                  <p className={styles.contextSummary}>
                    {selectedService.summary}
                  </p>
                </>
              ) : (
                <>
                  <h2 className={styles.contextTitle}>
                    No practice focus selected yet.
                  </h2>
                  <p className={styles.contextSummary}>
                    Select any capability on the Home page to carry its scope
                    here and pre-fill the Contact form automatically.
                  </p>
                </>
              )}
            </div>

            <div className={styles.contextActions}>
              {selectedService ? (
                <>
                  <Button variant="ghost" size="sm" onClick={handleClearFocus}>
                    Clear focus
                  </Button>
                  <LinkButton to="/contact" size="sm">
                    <span>Continue to Contact</span>
                    <span aria-hidden="true">→</span>
                  </LinkButton>
                </>
              ) : (
                <LinkButton to="/" variant="secondary" size="sm">
                  Choose a practice on Home
                </LinkButton>
              )}
            </div>
          </div>

          {selectedService && (
            <ul className={styles.contextDeliverables}>
              {selectedService.deliverables.map((item) => (
                <li key={item} className={styles.contextDeliverable}>
                  {item}
                </li>
              ))}
            </ul>
          )}
        </aside>
      </section>

      <hr className="section-divider" />

      <section className={styles.section} aria-labelledby="process-heading">
        <SectionHeader
          id="process-heading"
          eyebrow="01 / Methodology"
          title="Four deliberate stages from scope to release."
          description="Every project ships in incremental, verifiable slices—keeping architecture, accessibility, and deployment hardening visible at each milestone."
        />

        <ol className={styles.processGrid}>
          {PROCESS_STEPS.map((step) => (
            <li key={step.index} className={styles.processStep}>
              <span className={styles.stepIndex}>{step.index}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <hr className="section-divider" />

      <section className={styles.section} aria-labelledby="stack-heading">
        <SectionHeader
          id="stack-heading"
          eyebrow="02 / Technical Boundaries"
          title="Intentional defaults, zero speculative bloat."
          description="Dependencies are added only when they solve a verified requirement. This application runs on React, React Router, split Contexts, and scoped CSS Modules."
        />

        <div className={styles.stackGrid}>
          {TECH_STACK.map((group) => (
            <article key={group.group} className={styles.stackGroup}>
              <header className={styles.stackHeader}>
                <h3 className={styles.stackGroupTitle}>{group.group}</h3>
                <span className={styles.stackCount}>0{group.items.length}</span>
              </header>

              <ul className={styles.stackList}>
                {group.items.map((item) => (
                  <li key={item} className={styles.stackItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <hr className="section-divider" />

      <section className={styles.ctaBanner} aria-labelledby="about-cta-heading">
        <div className={styles.ctaCopy}>
          <p className={styles.ctaEyebrow}>03 / Next Step</p>
          <h2 id="about-cta-heading" className={styles.ctaTitle}>
            Ready to outline your project brief?
          </h2>
          <p className={styles.ctaText}>
            Head to Contact to test the validated inquiry form—your selected
            focus and any in-progress draft remain intact as you move between
            pages.
          </p>
        </div>

        <div className={styles.ctaActions}>
          <LinkButton to="/contact">
            <span>Go to Contact</span>
            <span aria-hidden="true">→</span>
          </LinkButton>
          <LinkButton to="/" variant="secondary">
            Back to Home
          </LinkButton>
        </div>
      </section>
    </>
  );
}
