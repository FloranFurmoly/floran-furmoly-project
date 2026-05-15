/* ==========================================================
   📦 ENHANCED FILE: main.jsx
   🔖 DESCRIPTION:
   Application entry point with error handling, performance
   optimizations, and a customized toast system.
   Uses React.lazy to code-split the main App component.
   ========================================================== */

import React, { lazy, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './styles/index.css';

// ─── Lazy load the main App component for better initial load ───
const App = lazy(() => import('@/App.jsx'));

/* ==========================================================
   COMPONENT: ErrorBoundary
   DESCRIPTION: Catches JavaScript errors anywhere in the child
   component tree and displays a fallback UI.
   ========================================================== */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log the error to an external service in production
    if (import.meta.env.PROD) {
      console.error('App Error:', error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-[#0a0a0a] p-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Something went wrong
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-center mb-4">
            We're working on fixing this. Please try refreshing the page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors"
          >
            Refresh Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ==========================================================
   COMPONENT: LoadingFallback
   DESCRIPTION: Shown while the lazy-loaded App is loading.
   ========================================================== */
const LoadingFallback = () => (
  <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-[#0a0a0a]">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      <p className="text-sm text-gray-500 dark:text-gray-400">Loading application...</p>
    </div>
  </div>
);

/* ==========================================================
   RENDER: Mount the application
   ========================================================== */
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      {/* Preconnect to critical origins for performance */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      <BrowserRouter future={{ v7_relativeSplatPath: true }}>
        <Suspense fallback={<LoadingFallback />}>
          <App />
        </Suspense>
        
        {/* ─── Premium Toast Configuration ─── */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1a1d29',
              color: '#fff',
              border: '1px solid #2cc839',
              borderRadius: '12px',
              padding: '12px 16px',
              fontSize: '14px',
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
            },
            success: {
              style: {
                borderColor: '#2cc839',
                background: '#0f1f12',
              },
              icon: '🎉',
            },
            error: {
              style: {
                borderColor: '#ef4444',
                background: '#1f0f0f',
              },
              icon: '❌',
            },
            loading: {
              style: {
                borderColor: '#f59e0b',
                background: '#1f1a0f',
              },
              icon: '⏳',
            },
          }}
        />
      </BrowserRouter>
    </ErrorBoundary>
  </React.StrictMode>,
);