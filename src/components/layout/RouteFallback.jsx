import styles from "./RouteFallback.module.css";

export default function RouteFallback() {
  return (
    <div className={styles.fallback} role="status" aria-live="polite">
      <span className={styles.pulse} aria-hidden="true" />
      <span>Loading view…</span>
    </div>
  );
}
