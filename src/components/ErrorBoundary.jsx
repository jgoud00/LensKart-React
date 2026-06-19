import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[80vh] flex items-center justify-center bg-transparent px-4">
          <div className="max-w-md w-full text-center space-y-6 p-8 bg-white dark:bg-gray-800 rounded-3xl shadow-xl border border-red-100 dark:border-red-900/30">
            <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">Oops!</h1>
            <p className="text-gray-500 dark:text-gray-400">Something went wrong while loading this section.</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-xl transition-colors cursor-pointer"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
