/**
 * Service: Market Data Fetcher
 * Fetches cryptocurrency market data from CoinGecko API
 */

import { RawCoinGeckoData } from '@/models/CoinData';
import { Coingecko, coinGeckoClient } from './coinGeckoClient';

export interface FetchMarketDataParams {
  coinId: string;
  vsCurrency: string;
  days: number;
}

/**
 * Fetches market chart data for a specific cryptocurrency
 * @param params - Parameters for the API request
 * @returns Raw market data from CoinGecko
 * @throws Error if the API request fails
 */
export async function fetchMarketData(
  params: FetchMarketDataParams
): Promise<RawCoinGeckoData> {
  try {
    const { coinId, vsCurrency, days } = params;
    
    // Using the official SDK to fetch market chart data
    const response = await coinGeckoClient.coins.marketChart.get(
      coinId,
      {
        vs_currency: vsCurrency,
        days: days.toString(),
        interval: 'daily',
      }
    );

    return {
      prices: (response.prices || []) as [number, number][],
      market_caps: (response.market_caps || []) as [number, number][],
      total_volumes: (response.total_volumes || []) as [number, number][],
    };
  } catch (err) {
    if (err instanceof Coingecko.RateLimitError) {
      console.error('Rate limit exceeded. Please try again later.');
      throw new Error('API rate limit exceeded. Please wait and try again.');
    } else if (err instanceof Coingecko.APIError) {
      console.error(
        `CoinGecko API error: ${err.name} (Status: ${err.status})`
      );
      throw new Error(`Failed to fetch market data: ${err.message}`);
    } else {
      console.error('An unexpected error occurred:', err);
      throw new Error('An unexpected error occurred while fetching data.');
    }
  }
}
