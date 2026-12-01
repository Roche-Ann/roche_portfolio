import React from 'react';
import { Compass, Home, ArrowLeft } from 'lucide-react';

export default function NotFound({ onNavigateHome }) {
  return (
    <div className="view-fade min-h-[calc(100vh-140px)] flex items-center justify-center py-16 px-4 bg-transparent text-[#2E3433] dark:text-[#FDF9F3] transition-colors">
      <div className="max-w-lg w-full bg-white dark:bg-[#1E1A29] p-8 sm:p-10 rounded-3xl border border-[#D5BFAE] dark:border-[#3D3550] shadow-xl text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#A96A75]/10 dark:bg-[#FF8C42]/10 border border-[#A96A75]/20 dark:border-[#FF8C42]/20 text-[#A96A75] dark:text-[#FF8C42] flex items-center justify-center">
          <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '8s' }} />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-[#A96A75] dark:text-[#FF8C42]">
            404 • Page Not Found
          </span>
          <h1 className="text-3xl font-black text-[#2E3433] dark:text-white">
            Lost In Cyberspace?
          </h1>
          <p className="text-xs sm:text-sm text-[#5F6650] dark:text-[#D4AFB9] max-w-sm mx-auto">
            The page or URL you are trying to view doesn't exist, was renamed, or has been moved.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={onNavigateHome}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#A96A75] hover:bg-[#955863] dark:bg-[#FF8C42] dark:hover:bg-[#E87A30] text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer touch-manipulation"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-transparent border border-[#D5BFAE] dark:border-[#3D3550] hover:bg-[#F7F0EB] dark:hover:bg-[#121018] text-[#2E3433] dark:text-white text-xs font-bold transition-all cursor-pointer touch-manipulation"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous Page</span>
          </button>
        </div>
      </div>
    </div>
  );
}
