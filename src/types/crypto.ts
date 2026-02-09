/**
 * Core TypeScript types for crypto tracking application
 */

// Supported cryptocurrency symbols
export type CryptoSymbol = 'BTC' | 'ETH' | 'ADA' | 'SOL' | 'BNB' | 'XRP' | 'DOGE' | 'DOT' | 'MATIC';

// Available chart timeframes
export type Timeframe = '1m' | '5m' | '1d' | '1w' | '1M';

// Main price data structure for real-time display
export interface PriceData {
  symbol: CryptoSymbol;
  name: string;
  price: number;
  change24h: number; // Absolute change in USD
  changePercent24h: number; // Percentage change
  timestamp: number; // Unix timestamp in milliseconds
  image?: string; // Logo URL
}

// Individual data point for historical charts
export interface PricePoint {
  timestamp: number;
  price: number;
}

// Historical price data grouped by timeframe
export interface PriceHistory {
  symbol: CryptoSymbol;
  timeframe: Timeframe;
  data: PricePoint[];
  lastUpdated: number;
}

// Alert configuration and state
export interface PriceAlert {
  id: string;
  symbol: CryptoSymbol;
  threshold: number; // Percentage threshold (e.g., 5 for ±5%)
  enabled: boolean;
  lastPrice: number; // Last price when alert was checked/triggered
  lastTriggered?: number; // Timestamp of last trigger
}

// Timeframe metadata for UI display
export interface TimeframeOption {
  value: Timeframe;
  label: string;
  intervalMinutes: number; // Update interval for this timeframe
}
