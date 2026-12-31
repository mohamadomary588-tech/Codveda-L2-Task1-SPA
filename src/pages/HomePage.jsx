import { Badge } from "../components/ui/Badge.jsx";
import { LinkButton } from "../components/ui/Button.jsx";
import { SectionHeader } from "../components/ui/SectionHeader.jsx";
import { STUDIO_METRICS } from "../data/studioData.js";
import ServiceSelector from "../features/services/ServiceSelector.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useInquiry } from "../hooks/useInquiry.js";
import styles from "./HomePage.module.css";

export default function HomePage() {
  useDocumentTitle("Home");
  const { selectedService } = useInquiry();

  return (
    <>
      <section className={styles.hero} aria-labelledby="home-hero-heading">
        <div className={styles.heroLead}>
          <SectionHeader
            id="home-hero-heading"
            eyebrow="Northline Studio · Frontend Practice"
            title="Interfaces engineered for clarity and longevity."
            description="We architect modular React applications, token-driven design systems, and focused quality audits built to stay maintainable long after launch."
            as="h1"
            size="display"
          />

          <div className={styles.heroActions}>
            <LinkButton to="/contact">
              <span>Start a project</span>
              <span aria-hidden="true">→</span>
            </LinkButton>
            <LinkButton to="/about" variant="secondary">
              How we work
            </LinkButton>
          </div>
        </div>

        <aside className={styles.specCard} aria-label="Studio practice summary">
          <div className={styles.specHeader}>
            <span className={styles.specTitle}>Practice Spec</span>
            <span className={styles.specCode}>NS / 02</span>
          </div>

          <dl className={styles.specList}>
            <div className={styles.specRow}>
              <dt>Focus</dt>
              <dd>React SPAs & Design Systems</dd>
            </div>
            <div className={styles.specRow}>
              <dt>Architecture</dt>
              <dd>Feature-sliced, lazy routes</dd>
            </div>
            <div className={styles.specRow}>
              <dt>State model</dt>
              <dd>Split Contexts, in-memory PII</dd>
            </div>
            <div className={styles.specRow}>
              <dt>Active brief</dt>
              <dd>
                {selectedService ? (
                  <Badge tone="accent" dot>
                    {selectedService.shortLabel}
                  </Badge>
                ) : (
                  <span className={styles.specMuted}>None selected</span>
                )}
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <dl className={styles.metricsStrip} aria-label="Engagement parameters">
        {STUDIO_METRICS.map((metric) => (
          <div key={metric.id} className={styles.metricItem}>
            <dt className={styles.metricLabel}>{metric.label}</dt>
            <dd className={styles.metricValue}>{metric.value}</dd>
          </div>
        ))}
      </dl>

      <hr className="section-divider" />

      <ServiceSelector />

      <hr className="section-divider" />

      <section className={styles.bridge} aria-labelledby="bridge-heading">
        <div className={styles.bridgeCopy}>
          <p className={styles.bridgeEyebrow}>02 / Process</p>
          <h2 id="bridge-heading" className={styles.bridgeTitle}>
            Want to see how architecture decisions come together?
          </h2>
          <p className={styles.bridgeText}>
            Review our four-stage delivery workflow, runtime stack boundaries,
            and release checks on the About page.
          </p>
        </div>

        <div className={styles.bridgeActions}>
          <LinkButton to="/about" variant="secondary">
            Read the approach
          </LinkButton>
        </div>
      </section>
    </>
  );
}
