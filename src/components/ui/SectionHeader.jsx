import styles from "./SectionHeader.module.css";

export function SectionHeader({
  eyebrow,
  title,
  description,
  as: HeadingTag = "h2",
  size = "default",
  align = "left",
  id,
  className = "",
}) {
  const headerClasses = [
    styles.header,
    align === "center" && styles.center,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const titleClasses = [styles.title, size === "display" && styles.display]
    .filter(Boolean)
    .join(" ");

  return (
    <header className={headerClasses}>
      {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
      <HeadingTag id={id} className={titleClasses}>
        {title}
      </HeadingTag>
      {description && <p className={styles.description}>{description}</p>}
    </header>
  );
}
