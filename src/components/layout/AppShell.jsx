import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary.jsx";
import Footer from "./Footer.jsx";
import Navbar from "./NavBar.jsx";
import RouteFallback from "./RouteFallback.jsx";
import ScrollToTop from "./ScrollToTop.jsx";

export default function AppShell() {
  const { pathname } = useLocation();

  return (
    <div className="app-shell">
      <ScrollToTop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main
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
