import React from 'react';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error('ErrorBoundary caught an unhandled error:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    if (this.props.onNavigateHome) {
      this.props.onNavigateHome();
    } else {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[#F7F0EB] dark:bg-[#121018] text-[#2E3433] dark:text-[#FDF9F3] transition-colors">
          <div className="max-w-md w-full bg-white dark:bg-[#1E1A29] rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-2xl p-8 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#A96A75] dark:text-[#FF8C42]">
                Application Notice
              </span>
              <h2 className="text-2xl font-black text-[#2E3433] dark:text-white">
                Something unexpected happened
              </h2>
              <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9]">
                Don't worry — your data and connection are safe. A temporary display issue occurred while rendering this view.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#A96A75] hover:bg-[#955863] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white text-xs font-bold shadow-md transition-all cursor-pointer touch-manipulation"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  this.setState({ hasError: false });
                  if (this.props.onNavigateHome) {
                    this.props.onNavigateHome();
                  } else {
                    window.location.reload();
                  }
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-transparent border border-[#D5BFAE] dark:border-[#3D3550] hover:bg-[#F7F0EB] dark:hover:bg-[#121018] text-[#2E3433] dark:text-white text-xs font-bold transition-all cursor-pointer touch-manipulation"
              >
                <Home className="w-4 h-4" />
                <span>Go to Home</span>
              </button>
            </div>

            {this.state.error && (
              <details className="text-left text-[11px] bg-[#F7F0EB] dark:bg-[#121018] p-3 rounded-xl border border-[#D5BFAE]/50 dark:border-[#3D3550]/50 text-[#5F6650] dark:text-[#D4AFB9]">
                <summary className="cursor-pointer font-mono font-bold select-none">
                  Technical Details
                </summary>
                <pre className="mt-2 whitespace-pre-wrap font-mono overflow-x-auto text-[10px]">
                  {this.state.error.toString()}
                </pre>
              </details>
            )}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
