import { useEffect, useRef } from "react";
import { Badge } from "../../components/ui/Badge.jsx";
import { Button, LinkButton } from "../../components/ui/Button.jsx";
import styles from "./SubmissionSummary.module.css";

function formatTimestamp(isoString) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export default function SubmissionSummary({ submission, onReset }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [submission.referenceId]);

  return (
    <section
      className={styles.panel}
      aria-labelledby="submission-receipt-heading"
    >
      <div className={styles.header}>
        <div>
          <Badge tone="accent" dot>
            Brief Logged (Demo)
          </Badge>
        </div>

        <h2
          id="submission-receipt-heading"
          ref={headingRef}
          tabIndex={-1}
          className={styles.title}
        >
          Inquiry captured in session memory.
        </h2>

        <p className={styles.lead}>
          Your validated brief generated a local reference receipt and cleared
          the form draft from memory.
        </p>
      </div>

      <dl className={styles.receipt}>
        <div className={styles.row}>
          <dt>Reference ID</dt>
          <dd className={styles.mono}>{submission.referenceId}</dd>
        </div>
        <div className={styles.row}>
          <dt>Practice focus</dt>
          <dd>{submission.serviceLabel}</dd>
        </div>
        <div className={styles.row}>
          <dt>Recorded at</dt>
          <dd>{formatTimestamp(submission.submittedAt)}</dd>
        </div>
      </dl>

      <p className={styles.notice} role="status">
        Client-side simulation notice: no network request or email was sent, and
        no personal form fields were written to browser storage.
      </p>

      <div className={styles.actions}>
        <Button onClick={onReset}>Start another inquiry</Button>
        <LinkButton to="/" variant="secondary">
          Back to Home
        </LinkButton>
      </div>
    </section>
  );
}
