/**
 * Component: VolumeBarChart
 * Displays the daily trading volume using Recharts BarChart
 */

'use client';

import { TransformedData } from '@/models/CoinData';
import { formatLargeNumber } from '@/services/dataTransformer';
import React from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';

interface VolumeBarChartProps {
  data: TransformedData[];
}

const CustomTooltip: React.FC<any> = ({
  active,
  payload,
  label,
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900/95 border border-purple-500/30 rounded-lg p-4 backdrop-blur-sm shadow-xl">
        <p className="text-purple-400 font-semibold mb-2">{label}</p>
        <p className="text-white text-sm">
          Volume: <span className="font-bold text-purple-300">{formatLargeNumber(payload[0].value as number)}</span>
        </p>
      </div>
    );
  }
  return null;
};

export const VolumeBarChart: React.FC<VolumeBarChartProps> = ({ data }) => {
  const maxVolume = Math.max(...data.map(d => d.volume));

  return (
    <div className="w-full h-full animate-fadeIn animation-delay-200">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Trading Volume
        </h3>
        <p className="text-gray-400 text-sm mt-1">Daily Trading Volume Analysis</p>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <defs>
            <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.9} />
              <stop offset="95%" stopColor="#ec4899" stopOpacity={0.4} />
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
          <Bar
            dataKey="volume"
            fill="url(#volumeGradient)"
            radius={[8, 8, 0, 0]}
            animationDuration={1500}
            animationEasing="ease-in-out"
          >
            {data.map((entry, index) => {
              const opacity = 0.3 + (entry.volume / maxVolume) * 0.7;
              return (
                <Cell key={`cell-${index}`} fillOpacity={opacity} />
              );
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
