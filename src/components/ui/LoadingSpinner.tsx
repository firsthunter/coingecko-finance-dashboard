/**
 * Component: LoadingSpinner
 * Displays an animated loading spinner
 */

'use client';

import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-cyan-200/20 rounded-full"></div>
        <div className="w-24 h-24 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin absolute top-0 left-0"></div>
      </div>
      <p className="mt-6 text-cyan-400 text-lg font-semibold animate-pulse">
        Fetching real-time data from CoinGecko...
      </p>
      <div className="mt-4 flex space-x-2">
        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce animation-delay-200"></div>
        <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce animation-delay-400"></div>
      </div>
    </div>
  );
};
