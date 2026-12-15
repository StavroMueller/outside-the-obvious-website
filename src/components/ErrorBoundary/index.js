import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-page">
          <h1 className="error-page-title">this page didn't load</h1>
          <p className="error-page-text">reload it, or go back to the home page.</p>
          <div className="error-page-actions">
            <button className="cta-button" onClick={() => window.location.reload()}>
              reload
            </button>
            <a className="cta-button cta-button-outline" href="#/">
              home page
            </a>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
