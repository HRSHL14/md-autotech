/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  declare props: ErrorBoundaryProps;
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60svh] flex flex-col items-center justify-center px-4 text-center space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Something went wrong loading this page.</h2>
          <p className="text-sm text-slate-600 max-w-md">
            This usually happens after an update or on an unstable connection. Please reload to continue.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="cursor-pointer px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
