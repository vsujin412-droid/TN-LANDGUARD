/**
 * Top-level React Error Boundary for TN-LANDGUARD
 * Prevents blank screens in all browsers (Chrome, Edge, Firefox, Safari)
 */

import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('TN-LANDGUARD Runtime Exception Intercepted:', error, errorInfo);
  }

  handleReturnToDashboard = () => {
    try {
      window.location.hash = '#/dashboard';
      window.history.pushState({ page: 'dashboard' }, '', '/dashboard');
    } catch (e) {
      window.location.href = '/';
    }
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 text-slate-800 font-sans">
          <div className="bg-white rounded-md border border-slate-300 shadow-xl max-w-lg w-full p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-700 flex items-center justify-center mx-auto text-xl font-bold">
              !
            </div>
            <h2 className="text-base font-bold text-slate-900">
              TN-LANDGUARD encountered an unexpected error.
            </h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              The system intercepted a rendering exception and protected application integrity. You can safely return to the dashboard or reload the current session.
            </p>
            <div className="flex justify-center space-x-3 pt-2">
              <button
                onClick={this.handleReload}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded text-xs transition"
              >
                Reload Page
              </button>
              <button
                onClick={this.handleReturnToDashboard}
                className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded text-xs transition shadow-xs"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
