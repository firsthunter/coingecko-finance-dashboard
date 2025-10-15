/**
 * Component: MarketOverview
 * Displays top cryptocurrencies by market cap in a table
 */

'use client';

import { CoinMarketData } from '@/models/CoinData';
import { formatLargeNumber } from '@/services/dataTransformer';
import React from 'react';

interface MarketOverviewProps {
  coins: CoinMarketData[];
}

export const MarketOverview: React.FC<MarketOverviewProps> = ({ coins }) => {
  return (
    <div className="bg-gray-900/50 border border-gray-700/50 rounded-2xl p-6 backdrop-blur-sm animate-fadeIn">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
          <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Market Overview
        </h3>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-700/50">
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">#</th>
              <th className="text-left py-3 px-4 text-gray-400 font-semibold text-sm">Coin</th>
              <th className="text-right py-3 px-4 text-gray-400 font-semibold text-sm">Price</th>
              <th className="text-right py-3 px-4 text-gray-400 font-semibold text-sm">24h %</th>
              <th className="text-right py-3 px-4 text-gray-400 font-semibold text-sm">Market Cap</th>
              <th className="text-right py-3 px-4 text-gray-400 font-semibold text-sm">Volume (24h)</th>
            </tr>
          </thead>
          <tbody>
            {coins.map((coin) => (
              <tr 
                key={coin.id} 
                className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors duration-200"
              >
                <td className="py-4 px-4 text-gray-400 font-semibold">{coin.market_cap_rank}</td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-3">
                    <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <p className="text-white font-semibold">{coin.name}</p>
                      <p className="text-gray-400 text-sm uppercase">{coin.symbol}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-4 text-right text-white font-semibold">
                  ${coin.current_price.toLocaleString()}
                </td>
                <td className={`py-4 px-4 text-right font-bold ${
                  (coin.price_change_percentage_24h || 0) >= 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {(coin.price_change_percentage_24h || 0) >= 0 ? '+' : ''}
                  {(coin.price_change_percentage_24h || 0).toFixed(2)}%
                </td>
                <td className="py-4 px-4 text-right text-white">
                  {formatLargeNumber(coin.market_cap)}
                </td>
                <td className="py-4 px-4 text-right text-gray-300">
                  {formatLargeNumber(coin.total_volume)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-3">
        {coins.map((coin) => (
          <div key={coin.id} className="bg-gray-800/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className="text-gray-500 font-bold text-sm">#{coin.market_cap_rank}</span>
                <img src={coin.image} alt={coin.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="text-white font-semibold">{coin.name}</p>
                  <p className="text-gray-400 text-xs uppercase">{coin.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-white font-semibold">${coin.current_price.toLocaleString()}</p>
                <p className={`text-sm font-bold ${
                  (coin.price_change_percentage_24h || 0) >= 0 ? 'text-green-400' : 'text-red-400'
                }`}>
                  {(coin.price_change_percentage_24h || 0) >= 0 ? '+' : ''}
                  {(coin.price_change_percentage_24h || 0).toFixed(2)}%
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <p className="text-gray-400">Market Cap</p>
                <p className="text-white font-semibold">{formatLargeNumber(coin.market_cap)}</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400">Volume (24h)</p>
                <p className="text-white font-semibold">{formatLargeNumber(coin.total_volume)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
