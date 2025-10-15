/**
 * Controller: Enhanced Dashboard Controller
 * Manages data fetching for all dashboard sections
 */

'use client';

import { DashboardStats, TransformedData } from '@/models/CoinData';
import { CoinMarketData, GlobalCryptoStats } from '@/models/CoinData';
import { fetchCoinsMarket, fetchTopGainersLosers } from '@/services/coinsMarketService';
import { calculateStats, transformMarketData } from '@/services/dataTransformer';
import { fetchGlobalStats } from '@/services/globalStatsService';
import { fetchMarketData } from '@/services/marketDataService';
import { useEffect, useState } from 'react';

export interface UseEnhancedDashboardReturn {
  // Bitcoin chart data
  chartData: TransformedData[];
  bitcoinStats: DashboardStats | null;
  
  // Global stats
  globalStats: GlobalCryptoStats | null;
  
  // Market data
  topCoins: CoinMarketData[];
  topGainers: CoinMarketData[];
  topLosers: CoinMarketData[];
  
  // State
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useEnhancedDashboard(): UseEnhancedDashboardReturn {
  const [chartData, setChartData] = useState<TransformedData[]>([]);
  const [bitcoinStats, setBitcoinStats] = useState<DashboardStats | null>(null);
  const [globalStats, setGlobalStats] = useState<GlobalCryptoStats | null>(null);
  const [topCoins, setTopCoins] = useState<CoinMarketData[]>([]);
  const [topGainers, setTopGainers] = useState<CoinMarketData[]>([]);
  const [topLosers, setTopLosers] = useState<CoinMarketData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all data in parallel for better performance
      const [
        bitcoinMarketData,
        globalData,
        coinsMarketData,
        gainersLosersData,
      ] = await Promise.all([
        fetchMarketData({ coinId: 'bitcoin', vsCurrency: 'usd', days: 90 }),
        fetchGlobalStats(),
        fetchCoinsMarket({ perPage: 20 }),
        fetchTopGainersLosers(),
      ]);

      // Transform Bitcoin data
      const transformedBitcoinData = transformMarketData(bitcoinMarketData);
      const bitcoinDashboardStats = calculateStats(transformedBitcoinData);

      // Update all state
      setChartData(transformedBitcoinData);
      setBitcoinStats(bitcoinDashboardStats);
      setGlobalStats(globalData);
      setTopCoins(coinsMarketData);
      setTopGainers(gainersLosersData.topGainers);
      setTopLosers(gainersLosersData.topLosers);
    } catch (err) {
      console.error('Enhanced dashboard data fetch error:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return {
    chartData,
    bitcoinStats,
    globalStats,
    topCoins,
    topGainers,
    topLosers,
    loading,
    error,
    refetch: fetchData,
  };
}
