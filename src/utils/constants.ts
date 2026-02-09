/**
 * Application-wide constants
 */

import { TimeframeOption } from '../types/crypto';

// CoinGecko API base URL (free tier, no API key needed)
export const API_BASE_URL = 'https://api.coingecko.com/api/v3';

// Price alert threshold (±5%)
export const ALERT_THRESHOLD_PERCENT = 5;

// Background fetch interval (15 minutes minimum for iOS/Android)
export const BACKGROUND_FETCH_INTERVAL = 15 * 60; // 15 minutes in seconds

// Refresh intervals for different timeframes (in milliseconds)
// Increased to prevent rate limiting
export const REFRESH_INTERVALS = {
  '1m': 2 * 60 * 1000, // 2 minutes
  '5m': 10 * 60 * 1000, // 10 minutes (default for dashboard)
  '1d': 60 * 60 * 1000, // 1 hour
  '1w': 60 * 60 * 1000, // 1 hour
  '1M': 60 * 60 * 1000, // 1 hour
};

// Timeframe options with metadata
export const TIMEFRAME_OPTIONS: TimeframeOption[] = [
  { value: '1m', label: '1 Minute', intervalMinutes: 1 },
  { value: '5m', label: '5 Minutes', intervalMinutes: 5 },
  { value: '1d', label: 'Daily', intervalMinutes: 1440 },
  { value: '1w', label: 'Weekly', intervalMinutes: 10080 },
  { value: '1M', label: 'Monthly', intervalMinutes: 43200 },
];

// Map timeframes to number of days for FreeCryptoAPI /getHistory endpoint
export const TIMEFRAME_LIMIT: Record<string, number> = {
  '1m': 1,     // Last 1 day (will show minute-by-minute if available)
  '5m': 1,     // Last 1 day
  '1d': 30,    // Last 30 days
  '1w': 90,    // Last 90 days (~13 weeks)
  '1M': 365,   // Last 365 days (~12 months)
};

// AsyncStorage keys
export const STORAGE_KEYS = {
  PRICE_HISTORY: 'price_history',
  ALERTS: 'price_alerts',
  LAST_PRICES: 'last_prices',
  API_CACHE: 'api_cache',
};
