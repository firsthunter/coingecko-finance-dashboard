/**
 * Component: MarketCapAreaChart
 * Displays the market capitalization trend using Recharts AreaChart
 */

'use client';

import { TransformedData } from '@/models/CoinData';
import { formatLargeNumber } from '@/services/dataTransformer';
import React from 'react';
import {
    Area,
    AreaChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

interface MarketCapAreaChartProps {
  data: TransformedData[];
}

const CustomTooltip: React.FC<any> = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900/95 border border-emerald-500/30 rounded-lg p-4 backdrop-blur-sm shadow-xl">
        <p className="text-emerald-400 font-semibold mb-2">{label}</p>
        <p className="text-white text-sm">
          Market Cap: <span className="font-bold text-emerald-300">{formatLargeNumber(payload[0].value as number)}</span>
        </p>
      </div>
    );
  }
  return null;
};

export const MarketCapAreaChart: React.FC<MarketCapAreaChartProps> = ({ data }) => {
  return (
    <div className="w-full h-full animate-fadeIn animation-delay-400">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-500">
          Market Capitalization
        </h3>
        <p className="text-gray-400 text-sm mt-1">Total Market Cap Evolution</p>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="marketCapGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#059669" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
          <XAxis
            dataKey="date"
            stroke="#9ca3af"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            tickLine={{ stroke: '#4b5563' }}
          />
          <YAxis
            stroke="#9ca3af"
            tick={{ fill: '#9ca3af', fontSize: 12 }}
            tickLine={{ stroke: '#4b5563' }}
            tickFormatter={(value) => formatLargeNumber(value)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="marketCap"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#marketCapGradient)"
            animationDuration={1500}
            animationEasing="ease-in-out"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
