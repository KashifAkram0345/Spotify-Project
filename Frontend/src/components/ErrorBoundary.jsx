import { Component } from "react";
import styles from "./ErrorBoundary.module.scss";

export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  retry = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className={styles.error}>
          <h1>Something went wrong</h1>
          <p>The app hit a rendering error. Try again without losing your session.</p>
          <button onClick={this.retry}>Retry</button>
        </main>
      );
    }

    return this.props.children;
  }
}
