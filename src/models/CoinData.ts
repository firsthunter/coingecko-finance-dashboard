/**
 * Models: All Data Structures
 * Comprehensive data types for cryptocurrency market data
 */

// ===== Bitcoin Chart Data Models =====

export interface RawCoinGeckoData {
  prices: [number, number][];
  market_caps: [number, number][];
  total_volumes: [number, number][];
}

export interface TransformedData {
  date: string;       // Formatted as MM/DD
  price: number;      // Current price
  volume: number;     // 24hr trading volume
  marketCap: number;  // Market capitalization
}

export interface DashboardStats {
  latestPrice: number;
  latestVolume: number;
  latestMarketCap: number;
  priceChange: number;
  volumeChange: number;
}

// ===== Global Market Data Models =====

export interface GlobalCryptoStats {
  active_cryptocurrencies: number;
  markets: number;
  total_market_cap: Record<string, number>;
  total_volume: Record<string, number>;
  market_cap_percentage: Record<string, number>;
  market_cap_change_percentage_24h_usd: number;
  updated_at: number;
}

export interface CoinMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number;
  ath: number;
  ath_change_percentage: number;
  atl: number;
  atl_change_percentage: number;
}
