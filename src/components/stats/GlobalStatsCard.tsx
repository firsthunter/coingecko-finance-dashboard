/**
 * Component: GlobalStatsCard
 * Displays global cryptocurrency market statistics
 */

'use client';

import { GlobalCryptoStats } from '@/models/CoinData';
import { formatLargeNumber } from '@/services/dataTransformer';
import React from 'react';

interface GlobalStatsCardProps {
  stats: GlobalCryptoStats;
}

export const GlobalStatsCard: React.FC<GlobalStatsCardProps> = ({ stats }) => {
  const totalMarketCapUSD = stats.total_market_cap?.usd || 0;
  const totalVolumeUSD = stats.total_volume?.usd || 0;
  const btcDominance = stats.market_cap_percentage?.btc || 0;
  const ethDominance = stats.market_cap_percentage?.eth || 0;
  const marketCapChange = stats.market_cap_change_percentage_24h_usd || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn">
      <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 border border-blue-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-blue-400 text-xs font-semibold uppercase tracking-wide">Total Market Cap</p>
          </div>
        </div>
        <p className="text-2xl md:text-3xl font-black text-white mb-1">
          {formatLargeNumber(totalMarketCapUSD)}
        </p>
        <p className={`text-sm font-semibold ${marketCapChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {marketCapChange >= 0 ? '↑' : '↓'} {Math.abs(marketCapChange).toFixed(2)}% (24h)
        </p>
      </div>

      <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <div>
            <p className="text-purple-400 text-xs font-semibold uppercase tracking-wide">24h Volume</p>
          </div>
        </div>
        <p className="text-2xl md:text-3xl font-black text-white">
          {formatLargeNumber(totalVolumeUSD)}
        </p>
        <p className="text-gray-400 text-sm mt-1">Trading Volume</p>
      </div>

      <div className="bg-gradient-to-br from-orange-900/30 to-yellow-900/30 border border-orange-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
            <span className="text-orange-400 font-bold text-sm">₿</span>
          </div>
          <div>
            <p className="text-orange-400 text-xs font-semibold uppercase tracking-wide">BTC Dominance</p>
          </div>
        </div>
        <p className="text-2xl md:text-3xl font-black text-white">
          {btcDominance.toFixed(1)}%
        </p>
        <p className="text-gray-400 text-sm mt-1">Market Share</p>
      </div>

      <div className="bg-gradient-to-br from-emerald-900/30 to-teal-900/30 border border-emerald-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-emerald-400 text-xs font-semibold uppercase tracking-wide">Active Coins</p>
          </div>
        </div>
        <p className="text-2xl md:text-3xl font-black text-white">
          {stats.active_cryptocurrencies?.toLocaleString()}
        </p>
        <p className="text-gray-400 text-sm mt-1">{stats.markets?.toLocaleString()} Markets</p>
      </div>
    </div>
  );
};
