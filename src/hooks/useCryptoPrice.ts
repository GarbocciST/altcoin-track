import { useState, useEffect, useRef, useCallback } from 'react';
import { PriceData, CryptoSymbol } from '../types/crypto';
import { fetchCurrentPrices } from '../services/cryptoApi';

export const useCryptoPrice = (symbols: CryptoSymbol[], refreshInterval?: number) => {
  const [prices, setPrices] = useState<PriceData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const lastFetch = useRef<number>(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const MIN_FETCH_INTERVAL = 3000; // 3 seconds

  const fetchPrices = useCallback(async (forceRefresh = false) => {
    const now = Date.now();
    if (!forceRefresh && now - lastFetch.current < MIN_FETCH_INTERVAL) {
      console.log('[useCryptoPrice] Debounced - too soon');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      lastFetch.current = now;

      const priceData = await fetchCurrentPrices(symbols, forceRefresh);
      setPrices(priceData);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('[useCryptoPrice] Error:', errorMessage);
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [symbols]);

  const refetch = useCallback(() => {
    return fetchPrices(true); // Forzar refresh al hacer pull-to-refresh
  }, [fetchPrices]);

  useEffect(() => {
    fetchPrices(false); // No forzar en carga inicial

    if (refreshInterval) {
      intervalRef.current = setInterval(() => fetchPrices(false), refreshInterval);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [fetchPrices, refreshInterval]);

  return {
    prices,
    loading,
    error,
    refetch,
  };
};
