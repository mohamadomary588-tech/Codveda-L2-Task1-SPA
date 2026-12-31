import { Badge } from "../components/ui/Badge.jsx";
import { LinkButton } from "../components/ui/Button.jsx";
import { SectionHeader } from "../components/ui/SectionHeader.jsx";
import InquiryForm from "../features/contact/InquiryForm.jsx";
import SubmissionSummary from "../features/contact/SubmissionSummary.jsx";
import { useDocumentTitle } from "../hooks/useDocumentTitle.js";
import { useInquiry } from "../hooks/useInquiry.js";
import styles from "./ContactPage.module.css";

export default function ContactPage() {
  useDocumentTitle("Contact");
  const { selectedService, lastSubmission, clearLastSubmission } = useInquiry();

  return (
    <div className={styles.wrapper}>
      <SectionHeader
        id="contact-hero-heading"
        eyebrow="Contact · Start a Brief"
        title="Outline the system you want to ship."
        description="Your selected practice pre-fills below, and your unsubmitted draft stays intact if you switch back to Home or About."
        as="h1"
        size="display"
      />

      <div className={styles.layout}>
        <div className={styles.mainColumn}>
          {lastSubmission ? (
            <SubmissionSummary
              submission={lastSubmission}
              onReset={clearLastSubmission}
            />
          ) : (
            <InquiryForm />
          )}
        </div>

        <aside className={styles.sideColumn} aria-label="Brief specifications">
          <div className={styles.specCard}>
            <div className={styles.specHeader}>
              <span className={styles.specTitle}>Brief Context</span>
              <span className={styles.specCode}>NS / 03</span>
            </div>

            <dl className={styles.specList}>
              <div className={styles.specRow}>
                <dt>Selected focus</dt>
                <dd>
                  {selectedService ? (
                    <Badge tone="accent" dot>
                      {selectedService.shortLabel}
                    </Badge>
                  ) : (
                    <span className={styles.muted}>General inquiry</span>
                  )}
                </dd>
              </div>
              <div className={styles.specRow}>
                <dt>Typical window</dt>
                <dd>
                  {selectedService ? (
                    selectedService.typicalDuration
                  ) : (
                    <span className={styles.muted}>Scoped on discovery</span>
                  )}
                </dd>
              </div>
              <div className={styles.specRow}>
                <dt>Draft storage</dt>
                <dd>In-memory only (no PII persisted)</dd>
              </div>
              <div className={styles.specRow}>
                <dt>Submission</dt>
                <dd>Client-side validation demo</dd>
              </div>
            </dl>
          </div>

          {selectedService && (
            <div className={styles.deliverablesBox}>
              <h2 className={styles.boxTitle}>Included Deliverables</h2>
              <ul className={styles.deliverablesList}>
                {selectedService.deliverables.map((item) => (
                  <li key={item} className={styles.deliverableItem}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className={styles.sideLinks}>
            <LinkButton to="/about" variant="secondary" size="sm">
              Review methodology
            </LinkButton>
            <LinkButton to="/" variant="ghost" size="sm">
              Compare practices
            </LinkButton>
          </div>
        </aside>
      </div>
    </div>
  );
}
