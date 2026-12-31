import { Badge } from "../../components/ui/Badge.jsx";
import { Button, LinkButton } from "../../components/ui/Button.jsx";
import styles from "./ServiceCard.module.css";

export default function ServiceCard({
  service,
  isSelected,
  onToggle,
  onDiscuss,
}) {
  return (
    <article
      className={styles.card}
      data-selected={isSelected ? "true" : "false"}
    >
      <div className={styles.body}>
        <header className={styles.header}>
          <div className={styles.meta}>
            <span className={styles.index}>{service.index}</span>
            <span className={styles.duration}>{service.typicalDuration}</span>
          </div>
          {isSelected && (
            <Badge tone="accent" dot>
              Active
            </Badge>
          )}
        </header>

        <h3 className={styles.title}>{service.title}</h3>
        <p className={styles.summary}>{service.summary}</p>

        <ul className={styles.deliverables}>
          {service.deliverables.map((item) => (
            <li key={item} className={styles.deliverableItem}>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <footer className={styles.footer}>
        <Button
          variant={isSelected ? "secondary" : "primary"}
          size="sm"
          aria-pressed={isSelected}
          aria-label={
            isSelected
              ? `Selected: ${service.title}. Activate to clear.`
              : `Select focus: ${service.title}`
          }
          onClick={() => onToggle(service.id)}
        >
          {isSelected ? "Selected" : "Select focus"}
        </Button>

        <LinkButton
          to="/contact"
          variant="ghost"
          size="sm"
          aria-label={`Start inquiry for ${service.title}`}
          onClick={() => onDiscuss(service.id)}
        >
          <span>Start inquiry</span>
          <span aria-hidden="true">→</span>
        </LinkButton>
      </footer>
    </article>
  );
}
