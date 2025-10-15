/**
 * Component: PriceLineChart
 * Displays the historical price movement using Recharts LineChart
 */

'use client';

import { TransformedData } from '@/models/CoinData';
import React from 'react';
import {
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

interface PriceLineChartProps {
  data: TransformedData[];
}

const CustomTooltip: React.FC<any> = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900/95 border border-cyan-500/30 rounded-lg p-4 backdrop-blur-sm shadow-xl">
        <p className="text-cyan-400 font-semibold mb-2">{label}</p>
        <p className="text-white text-sm">
          Price: <span className="font-bold text-cyan-300">${payload[0].value?.toLocaleString()}</span>
        </p>
      </div>
    );
  }
  return null;
};

export const PriceLineChart: React.FC<PriceLineChartProps> = ({ data }) => {
  return (
    <div className="w-full h-full animate-fadeIn">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
          Price Trend
        </h3>
        <p className="text-gray-400 text-sm mt-1">90-Day Historical Price Movement</p>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.2} />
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
            tickFormatter={(value) => `$${value.toLocaleString()}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="price"
            stroke="url(#priceGradient)"
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: '#06b6d4', stroke: '#fff', strokeWidth: 2 }}
            animationDuration={1500}
            animationEasing="ease-in-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
