import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useInquiry } from "../../hooks/useInquiry.js";
import { useTheme } from "../../hooks/useTheme.js";
import { Badge } from "../ui/Badge.jsx";
import styles from "./Navbar.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { selectedService } = useInquiry();
  const [openForPath, setOpenForPath] = useState(null);
  const headerRef = useRef(null);
  const menuBtnRef = useRef(null);

  const menuOpen = openForPath === pathname;

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setOpenForPath(null);
        menuBtnRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpenForPath(null);
      }
    }

    const desktopQuery =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(min-width: 48rem)")
        : null;

    function handleBreakpointChange(event) {
      if (event.matches) {
        setOpenForPath(null);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktopQuery?.addEventListener("change", handleBreakpointChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktopQuery?.removeEventListener("change", handleBreakpointChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setOpenForPath(null);
  const toggleMenu = () =>
    setOpenForPath((prev) => (prev === pathname ? null : pathname));

  return (
    <header ref={headerRef} className={styles.header}>
      <div className={`shell-container ${styles.inner}`}>
        <Link to="/" className={styles.brand} onClick={closeMenu}>
          <svg
            className={styles.brandMark}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="20"
              height="20"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <line
              x1="8"
              y1="17"
              x2="16"
              y2="7"
              stroke="currentColor"
              strokeWidth="1.75"
            />
          </svg>
          <span>Northline Studio</span>
        </Link>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          {NAV_ITEMS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                isActive
                  ? `${styles.navLink} ${styles.navLinkActive}`
                  : styles.navLink
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.utilities}>
          {selectedService && (
            <Link
              to="/contact"
              className={styles.serviceLink}
              aria-label={`Selected service: ${selectedService.shortLabel}. Go to contact form.`}
            >
              <Badge tone="accent" dot>
                {selectedService.shortLabel}
              </Badge>
            </Link>
          )}

          <button
            type="button"
            className={styles.iconBtn}
            onClick={toggleTheme}
            aria-pressed={isDark}
            aria-label={
              isDark ? "Switch to light theme" : "Switch to dark theme"
            }
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
          >
            {isDark ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="4"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
                <path
                  d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>

          <button
            ref={menuBtnRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={toggleMenu}
          >
            {menuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="square"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div id="mobile-nav-panel" className={styles.mobilePanel}>
          <div className="shell-container">
            <nav className={styles.mobileLinks} aria-label="Mobile navigation">
              {NAV_ITEMS.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    isActive
                      ? `${styles.navLink} ${styles.navLinkActive}`
                      : styles.navLink
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {selectedService && (
              <div className={styles.mobileServiceRow}>
                <Link
                  to="/contact"
                  className={styles.mobileServiceLink}
                  onClick={closeMenu}
                >
                  <Badge tone="accent" dot>
                    Selected: {selectedService.shortLabel}
                  </Badge>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
