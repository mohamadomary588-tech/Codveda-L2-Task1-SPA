import { Component } from "react";
import styles from "./ErrorBoundary.module.css";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    this.handleRetry = this.handleRetry.bind(this);
    this.handleReload = this.handleReload.bind(this);
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught an error:", error, info);
    }
  }

  handleRetry() {
    this.setState({ hasError: false });
  }

  handleReload() {
    window.location.reload();
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    const isAppScope = this.props.scope === "app";
    const wrapperClass = [styles.wrapper, isAppScope && styles.appScope]
      .filter(Boolean)
      .join(" ");

    return (
      <section className={wrapperClass} role="alert" aria-live="assertive">
        <p className={styles.eyebrow}>Unexpected Error</p>
        <h2 className={styles.title}>This view could not be rendered.</h2>
        <p className={styles.message}>
          {isAppScope
            ? "An unexpected error interrupted the application shell. Try reloading the page."
            : "Try rendering the view again, or reload the page if a recent deployment updated this route."}
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={this.handleRetry}
          >
            Try again
          </button>
          <button
            type="button"
            className={styles.btn}
            onClick={this.handleReload}
          >
            Reload page
          </button>
        </div>
      </section>
    );
  }
}
