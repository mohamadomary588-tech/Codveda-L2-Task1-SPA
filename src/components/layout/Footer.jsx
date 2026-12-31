import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`shell-container ${styles.inner}`}>
        <div className={styles.meta}>
          <p className={styles.brand}>Northline Studio</p>
          <p>React · React Router · Split Contexts · CSS Modules</p>
        </div>

        <nav className={styles.links} aria-label="Footer navigation">
          <Link to="/" className={styles.link}>
            Home
          </Link>
          <Link to="/about" className={styles.link}>
            About
          </Link>
          <Link to="/contact" className={styles.link}>
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
