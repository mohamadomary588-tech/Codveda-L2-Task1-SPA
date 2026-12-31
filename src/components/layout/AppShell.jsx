import { Suspense, useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary.jsx";
import Footer from "./Footer.jsx";
import Navbar from "./Navbar.jsx";
import RouteFallback from "./RouteFallback.jsx";
import ScrollToTop from "./ScrollToTop.jsx";

const ROUTE_TITLES = Object.freeze({
  "/": "Home",
  "/about": "About",
  "/contact": "Contact",
});

export default function AppShell() {
  const { pathname } = useLocation();
  const mainRef = useRef(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  const routeLabel = ROUTE_TITLES[pathname] ?? "Page Not Found";

  return (
    <div className="app-shell">
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        Current page: {routeLabel}
      </div>

      <Navbar />

      <main
        ref={mainRef}
        id="main-content"
        className="shell-container main-content"
        tabIndex={-1}
      >
        <ErrorBoundary resetKey={pathname}>
          <Suspense fallback={<RouteFallback />}>
            <div key={pathname} className="page-enter">
              <Outlet />
            </div>
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
    </div>
  );
}
