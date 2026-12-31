import { Link } from "react-router-dom";
import styles from "./Button.module.css";

function composeClasses(variant, size, fullWidth, className) {
  return [
    styles.control,
    styles[variant],
    styles[size],
    fullWidth && styles.fullWidth,
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  type = "button",
  className = "",
  children,
  ...props
}) {
  return (
    <button
      type={type}
      className={composeClasses(variant, size, fullWidth, className)}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  to,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  children,
  ...props
}) {
  return (
    <Link
      to={to}
      className={composeClasses(variant, size, fullWidth, className)}
      {...props}
    >
      {children}
    </Link>
  );
}
