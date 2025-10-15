'use client';

import { MarketCapAreaChart } from '@/components/charts/MarketCapAreaChart';
import { PriceLineChart } from '@/components/charts/PriceLineChart';
import { VolumeBarChart } from '@/components/charts/VolumeBarChart';
import { MarketOverview } from '@/components/market/MarketOverview';
import { TopGainersLosers } from '@/components/market/TopGainersLosers';
import { GlobalStatsCard } from '@/components/stats/GlobalStatsCard';
import { ErrorDisplay } from '@/components/ui/ErrorDisplay';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { useEnhancedDashboard } from '@/controllers/useEnhancedDashboard';
import { formatLargeNumber } from '@/services/dataTransformer';
import React, { useState } from 'react';

export const EnhancedCryptoFinanceDashboard: React.FC = () => {
  const {
    chartData,
    bitcoinStats,
    globalStats,
    topCoins,
    topGainers,
    topLosers,
    loading,
    error,
    refetch,
  } = useEnhancedDashboard();

  const [activeTab, setActiveTab] = useState<'overview' | 'bitcoin' | 'market'>('overview');

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorDisplay message={error} onRetry={refetch} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4 md:p-8">
      {/* Header Section */}
      <header className="mb-8 animate-fadeIn">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 mb-2">
              Crypto Market Dashboard
            </h1>
            <p className="text-gray-400 text-sm md:text-base">
              Real-time cryptocurrency market data powered by CoinGecko API
            </p>
          </div>
          <button
            onClick={refetch}
            className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-lg hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-cyan-500/50 flex items-center gap-2 self-start md:self-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh Data
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
              activeTab === 'overview'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800'
            }`}
          >
            Market Overview
          </button>
          <button
            onClick={() => setActiveTab('bitcoin')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
              activeTab === 'bitcoin'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800'
            }`}
          >
            Bitcoin Analysis
          </button>
          <button
            onClick={() => setActiveTab('market')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 whitespace-nowrap ${
              activeTab === 'market'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                : 'bg-gray-800/50 text-gray-400 hover:bg-gray-800'
            }`}
          >
            Top Movers
          </button>
        </div>

        {/* Global Stats */}
        {globalStats && <GlobalStatsCard stats={globalStats} />}
      </header>

      {/* Tab Content */}
      <main>
        {/* Market Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <MarketOverview coins={topCoins} />
          </div>
        )}

        {/* Bitcoin Analysis Tab */}
        {activeTab === 'bitcoin' && (
          <div className="space-y-8">
            {/* Bitcoin Stats Cards */}
            {bitcoinStats && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-2xl p-6 backdrop-blur-sm animate-slideInLeft">
                  <p className="text-cyan-400 text-sm font-semibold mb-2">Bitcoin Price</p>
                  <p className="text-3xl font-black text-white mb-1">
                    ${bitcoinStats.latestPrice.toLocaleString()}
                  </p>
                  <p className={`text-sm font-semibold ${bitcoinStats.priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {bitcoinStats.priceChange >= 0 ? '↑' : '↓'} {Math.abs(bitcoinStats.priceChange)}%
                  </p>
                </div>

                <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm animate-slideInLeft animation-delay-200">
                  <p className="text-purple-400 text-sm font-semibold mb-2">24h Volume</p>
                  <p className="text-3xl font-black text-white mb-1">
                    {formatLargeNumber(bitcoinStats.latestVolume)}
                  </p>
                  <p className={`text-sm font-semibold ${bitcoinStats.volumeChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {bitcoinStats.volumeChange >= 0 ? '↑' : '↓'} {Math.abs(bitcoinStats.volumeChange)}%
                  </p>
                </div>

                <div className="bg-gradient-to-br from-emerald-900/30 to-green-900/30 border border-emerald-500/30 rounded-2xl p-6 backdrop-blur-sm animate-slideInLeft animation-delay-400">
                  <p className="text-emerald-400 text-sm font-semibold mb-2">Market Cap</p>
                  <p className="text-3xl font-black text-white mb-1">
                    {formatLargeNumber(bitcoinStats.latestMarketCap)}
                  </p>
                  <p className="text-gray-400 text-sm">Total Market Value</p>
                </div>
              </div>
            )}

            {/* Charts Section */}
            <div className="grid grid-cols-1 gap-8">
              {/* Price Chart */}
              <div className="bg-gray-900/50 border border-gray-700/50 rounded-2xl p-6 backdrop-blur-sm shadow-2xl hover:shadow-cyan-500/10 transition-all duration-300 h-[400px]">
                <PriceLineChart data={chartData} />
              </div>

              {/* Volume and Market Cap Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-gray-900/50 border border-gray-700/50 rounded-2xl p-6 backdrop-blur-sm shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 h-[400px]">
                  <VolumeBarChart data={chartData} />
                </div>
                <div className="bg-gray-900/50 border border-gray-700/50 rounded-2xl p-6 backdrop-blur-sm shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 h-[400px]">
                  <MarketCapAreaChart data={chartData} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Top Movers Tab */}
        {activeTab === 'market' && (
          <div className="space-y-8">
            <TopGainersLosers topGainers={topGainers} topLosers={topLosers} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-500 text-sm animate-fadeIn">
        <p>
          Data provided by{' '}
          <a
            href="https://www.coingecko.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            CoinGecko API
          </a>
        </p>
      </footer>
    </div>
  );
};
