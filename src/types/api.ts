/**
 * TypeScript types for CoinGecko API responses
 * API Docs: https://www.coingecko.com/api/documentation
 */

import { CryptoSymbol } from './crypto';

// CoinGecko price response
export interface CoinGeckoPriceResponse {
  [key: string]: {
    usd: number;
    usd_24h_change: number;
  };
}

// Mapped crypto symbols for CoinGecko API
export const COINGECKO_IDS: Record<CryptoSymbol, string> = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  ADA: 'cardano',
  SOL: 'solana',
  BNB: 'binancecoin',
  XRP: 'ripple',
  DOGE: 'dogecoin',
  DOT: 'polkadot',
  MATIC: 'matic-network',
};

// Display names
export const DISPLAY_NAMES: Record<CryptoSymbol, string> = {
  BTC: 'Bitcoin',
  ETH: 'Ethereum',
  ADA: 'Cardano',
  SOL: 'Solana',
  BNB: 'BNB',
  XRP: 'Ripple',
  DOGE: 'Dogecoin',
  DOT: 'Polkadot',
  MATIC: 'Polygon',
};

// API error response
export interface ApiError {
  message: string;
  code?: string | number;
  status?: number;
}
