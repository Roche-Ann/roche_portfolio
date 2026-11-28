import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';

export default function NetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showRestored, setShowRestored] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowRestored(true);
      const timer = setTimeout(() => setShowRestored(false), 4000);
      return () => clearTimeout(timer);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowRestored(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline && !showRestored) {
    return null;
  }

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-300">
      {!isOnline && (
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-amber-600 text-white shadow-xl text-xs font-bold animate-bounce select-none">
          <WifiOff className="w-4 h-4 shrink-0" />
          <span>You are currently offline. Showing cached portfolio content.</span>
        </div>
      )}
      {isOnline && showRestored && (
        <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-emerald-600 text-white shadow-xl text-xs font-bold select-none transition-opacity">
          <Wifi className="w-4 h-4 shrink-0" />
          <span>Internet connection restored!</span>
        </div>
      )}
    </div>
  );
}
