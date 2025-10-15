/**
 * Component: TopGainersLosers
 * Displays the top gaining and losing cryptocurrencies
 */

'use client';

import { CoinMarketData } from '@/models/CoinData';
import React from 'react';

interface TopGainersLosersProps {
  topGainers: CoinMarketData[];
  topLosers: CoinMarketData[];
}

const CoinRow: React.FC<{ coin: CoinMarketData; isGainer: boolean }> = ({ coin, isGainer }) => {
  const changePercent = coin.price_change_percentage_24h || 0;
  
  return (
    <div className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg hover:bg-gray-800/50 transition-all duration-200">
      <div className="flex items-center gap-3 flex-1">
        <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
        <div>
          <p className="text-white font-semibold text-sm">{coin.name}</p>
          <p className="text-gray-400 text-xs uppercase">{coin.symbol}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="text-white font-semibold text-sm">
          ${coin.current_price.toLocaleString()}
        </p>
        <p className={`text-xs font-bold ${isGainer ? 'text-green-400' : 'text-red-400'}`}>
          {changePercent >= 0 ? '+' : ''}{changePercent.toFixed(2)}%
        </p>
      </div>
    </div>
  );
};

export const TopGainersLosers: React.FC<TopGainersLosersProps> = ({ topGainers, topLosers }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fadeIn">
      {/* Top Gainers */}
      <div className="bg-gray-900/50 border border-green-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">
            Top Gainers (24h)
          </h3>
        </div>
        <div className="space-y-2">
          {topGainers.map((coin, index) => (
            <CoinRow key={coin.id} coin={coin} isGainer={true} />
          ))}
        </div>
      </div>

      {/* Top Losers */}
      <div className="bg-gray-900/50 border border-red-500/30 rounded-2xl p-6 backdrop-blur-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500">
            Top Losers (24h)
          </h3>
        </div>
        <div className="space-y-2">
          {topLosers.map((coin, index) => (
            <CoinRow key={coin.id} coin={coin} isGainer={false} />
          ))}
        </div>
      </div>
    </div>
  );
};
