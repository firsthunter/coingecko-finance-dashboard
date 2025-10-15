/**
 * Service: Data Transformer
 * Transforms raw CoinGecko API data into a unified format for charting
 */

import { DashboardStats, RawCoinGeckoData, TransformedData } from '@/models/CoinData';

/**
 * Transforms raw CoinGecko market chart data into a unified array
 * @param rawData - Raw data from CoinGecko API
 * @returns Transformed data ready for charting
 */
export function transformMarketData(rawData: RawCoinGeckoData): TransformedData[] {
  const { prices, market_caps, total_volumes } = rawData;
  
  return prices.map(([timestamp, price], index) => {
    const date = new Date(timestamp);
    const formattedDate = `${date.getMonth() + 1}/${date.getDate()}`;
    
    return {
      date: formattedDate,
      price: Math.round(price * 100) / 100, // Round to 2 decimal places
      volume: market_caps[index]?.[1] || 0,
      marketCap: total_volumes[index]?.[1] || 0,
    };
  });
}

/**
 * Calculates dashboard statistics from transformed data
 * @param data - Transformed market data
 * @returns Dashboard statistics
 */
export function calculateStats(data: TransformedData[]): DashboardStats {
  if (data.length === 0) {
    return {
      latestPrice: 0,
      latestVolume: 0,
      latestMarketCap: 0,
      priceChange: 0,
      volumeChange: 0,
    };
  }

  const latest = data[data.length - 1];
  const previous = data[data.length - 2] || latest;

  const priceChange = ((latest.price - previous.price) / previous.price) * 100;
  const volumeChange = ((latest.volume - previous.volume) / previous.volume) * 100;

  return {
    latestPrice: latest.price,
    latestVolume: latest.volume,
    latestMarketCap: latest.marketCap,
    priceChange: Math.round(priceChange * 100) / 100,
    volumeChange: Math.round(volumeChange * 100) / 100,
  };
}

/**
 * Formats large numbers into readable strings (e.g., 1.2B, 3.4M)
 */
export function formatLargeNumber(num: number): string {
  if (num >= 1e9) {
    return `$${(num / 1e9).toFixed(2)}B`;
  }
  if (num >= 1e6) {
    return `$${(num / 1e6).toFixed(2)}M`;
  }
  if (num >= 1e3) {
    return `$${(num / 1e3).toFixed(2)}K`;
  }
  return `$${num.toFixed(2)}`;
}
