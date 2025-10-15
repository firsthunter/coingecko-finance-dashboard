/**
 * Service: Global Crypto Stats Service
 * Fetches global cryptocurrency market statistics
 */

import { GlobalCryptoStats } from '@/models/CoinData';
import { Coingecko, coinGeckoClient } from './coinGeckoClient';

/**
 * Fetches global cryptocurrency market statistics
 * @returns Global market data
 */
export async function fetchGlobalStats(): Promise<GlobalCryptoStats> {
  try {
    const response = await coinGeckoClient.global.get();
    
    return response.data as GlobalCryptoStats;
  } catch (err) {
    if (err instanceof Coingecko.RateLimitError) {
      console.error('Rate limit exceeded. Please try again later.');
      throw new Error('API rate limit exceeded. Please wait and try again.');
    } else if (err instanceof Coingecko.APIError) {
      console.error(
        `CoinGecko API error: ${err.name} (Status: ${err.status})`
      );
      throw new Error(`Failed to fetch global stats: ${err.message}`);
    } else {
      console.error('An unexpected error occurred:', err);
      throw new Error('An unexpected error occurred while fetching data.');
    }
  }
}
