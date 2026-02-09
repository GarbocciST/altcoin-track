/**
 * CoinGecko API service
 */

import {
  CoinGeckoPriceResponse,
  COINGECKO_IDS,
  DISPLAY_NAMES,
} from '../types/api';
import { CryptoSymbol, PriceData } from '../types/crypto';
import { API_BASE_URL } from '../utils/constants';

// Cache para evitar exceder el rate limit
interface PriceCache {
  data: PriceData[];
  timestamp: number;
}

let priceCache: PriceCache | null = null;
const CACHE_DURATION = 60000; // 60 segundos

// Función para esperar con retry exponencial
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchCurrentPrices = async (
  symbols: CryptoSymbol[],
  forceRefresh = false
): Promise<PriceData[]> => {
  try {
    // Verificar caché si no es refresh forzado
    if (!forceRefresh && priceCache && Date.now() - priceCache.timestamp < CACHE_DURATION) {
      console.log('[API] Using cached data');
      return priceCache.data;
    }

    const ids = symbols.map(symbol => COINGECKO_IDS[symbol]).join(',');
    
    const response = await fetch(
      `${API_BASE_URL}/coins/markets?ids=${ids}&vs_currency=usd&order=market_cap_desc&sparkline=false&price_change_percentage=24h`
    );

    if (!response.ok) {
      if (response.status === 429) {
        // Si hay rate limit, devolver caché si existe
        if (priceCache) {
          console.log('[API] Rate limit - using stale cache');
          return priceCache.data;
        }
        throw new Error('Too many requests. Please wait a moment and try again.');
      }
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();

    const results: PriceData[] = symbols.map(symbol => {
      const coinId = COINGECKO_IDS[symbol];
      const coinData = data.find((coin: any) => coin.id === coinId);
      
      if (!coinData) {
        return {
          symbol,
          name: DISPLAY_NAMES[symbol],
          price: 0,
          change24h: 0,
          changePercent24h: 0,
          timestamp: Date.now(),
        };
      }

      const price = coinData.current_price;
      const changePercent = coinData.price_change_percentage_24h || 0;
      const changeAbsolute = (price * changePercent) / 100;

      return {
        symbol,
        name: DISPLAY_NAMES[symbol],
        price,
        change24h: changeAbsolute,
        changePercent24h: changePercent,
        timestamp: Date.now(),
        image: coinData.image,
      };
    });

    // Guardar en caché
    priceCache = {
      data: results,
      timestamp: Date.now(),
    };

    return results;
  } catch (error) {
    console.error('Error fetching prices:', error);
    // Si hay error pero tenemos caché, devolverla
    if (priceCache) {
      console.log('[API] Error - using stale cache');
      return priceCache.data;
    }
    throw error;
  }
};

export const fetchSinglePrice = async (symbol: CryptoSymbol): Promise<number> => {
  try {
    const coinId = COINGECKO_IDS[symbol];
    const response = await fetch(
      `${API_BASE_URL}/simple/price?ids=${coinId}&vs_currencies=usd`
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data: CoinGeckoPriceResponse = await response.json();
    return data[coinId]?.usd || 0;
  } catch (error) {
    console.error('Error fetching price:', error);
    throw error;
  }
};
