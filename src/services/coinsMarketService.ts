/**
 * Service: Coins Market Service
 * Fetches market data for multiple coins
 */

import { CoinMarketData } from '@/models/CoinData';
import { Coingecko, coinGeckoClient } from './coinGeckoClient';

export interface FetchCoinsMarketParams {
  vsCurrency?: string;
  order?: 'market_cap_desc' | 'market_cap_asc' | 'volume_asc' | 'volume_desc' | 'id_asc' | 'id_desc';
  perPage?: number;
  page?: number;
  sparkline?: boolean;
  priceChangePercentage?: string;
}

/**
 * Fetches market data for multiple cryptocurrencies
 * @param params - Parameters for the API request
 * @returns Array of coin market data
 */
export async function fetchCoinsMarket(
  params: FetchCoinsMarketParams = {}
): Promise<CoinMarketData[]> {
  try {
    const {
      vsCurrency = 'usd',
      order = 'market_cap_desc',
      perPage = 20,
      page = 1,
      sparkline = false,
      priceChangePercentage = '24h',
    } = params;

    const response = await coinGeckoClient.coins.markets.get({
      vs_currency: vsCurrency,
      order,
      per_page: perPage,
      page,
      sparkline,
      price_change_percentage: priceChangePercentage,
    });

    return response as CoinMarketData[];
  } catch (err) {
    if (err instanceof Coingecko.RateLimitError) {
      console.error('Rate limit exceeded. Please try again later.');
      throw new Error('API rate limit exceeded. Please wait and try again.');
    } else if (err instanceof Coingecko.APIError) {
      console.error(
        `CoinGecko API error: ${err.name} (Status: ${err.status})`
      );
      throw new Error(`Failed to fetch coins market data: ${err.message}`);
    } else {
      console.error('An unexpected error occurred:', err);
      throw new Error('An unexpected error occurred while fetching data.');
    }
  }
}

/**
 * Fetches top gainers and losers (simulated from market data)
 */
export async function fetchTopGainersLosers(): Promise<{
  topGainers: CoinMarketData[];
  topLosers: CoinMarketData[];
}> {
  try {
    const coins = await fetchCoinsMarket({ perPage: 100 });
    
    // Sort by price change percentage
    const sorted = [...coins].sort(
      (a, b) => (b.price_change_percentage_24h || 0) - (a.price_change_percentage_24h || 0)
    );

    return {
      topGainers: sorted.slice(0, 5),
      topLosers: sorted.slice(-5).reverse(),
    };
  } catch (err) {
    throw err;
  }
}
