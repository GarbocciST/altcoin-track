/**
 * Utility functions for price calculations and formatting
 */

/**
 * Calculate percentage change between two prices
 */
export const calculatePercentChange = (
  currentPrice: number,
  previousPrice: number
): number => {
  if (previousPrice === 0) return 0;
  return ((currentPrice - previousPrice) / previousPrice) * 100;
};

/**
 * Check if price change exceeds threshold
 */
export const exceedsThreshold = (
  currentPrice: number,
  lastPrice: number,
  threshold: number
): boolean => {
  const percentChange = Math.abs(calculatePercentChange(currentPrice, lastPrice));
  return percentChange >= threshold;
};

/**
 * Format price with appropriate decimal places
 */
export const formatPrice = (price: number): string => {
  // Handle undefined, null, or invalid values
  if (price === undefined || price === null || isNaN(price)) {
    return '0.00';
  }
  
  if (price >= 1000) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  } else if (price >= 1) {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    });
  } else {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 4,
      maximumFractionDigits: 8,
    });
  }
};

/**
 * Format percentage change with sign
 */
export const formatPercentChange = (percent: number): string => {
  const sign = percent >= 0 ? '+' : '';
  return `${sign}${percent.toFixed(2)}%`;
};

/**
 * Format timestamp to readable date/time
 */
export const formatTimestamp = (timestamp: number): string => {
  return new Date(timestamp).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
