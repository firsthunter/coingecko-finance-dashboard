/**
 * Service: CoinGecko API Client
 * Handles all API communication using the official SDK
 */

import Coingecko from '@coingecko/coingecko-typescript';

// Initialize a single, reusable client instance
export const coinGeckoClient = new Coingecko({
  demoAPIKey: process.env.NEXT_PUBLIC_COINGECKO_PRO_API_KEY,
  environment: 'demo',
  maxRetries: 3, // Rely on the SDK's built-in retry mechanism
});

export { Coingecko };

