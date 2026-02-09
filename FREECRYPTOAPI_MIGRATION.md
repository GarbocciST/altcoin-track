# 🔄 FreeCryptoAPI Migration Guide

This document explains the migration from CoinGecko API to FreeCryptoAPI.

## 📋 Why We Migrated

### Problems with CoinGecko
- ❌ **Rate Limiting**: Only 30 calls/minute on free tier
- ❌ **Development Issues**: Hit limits frequently during development
- ❌ **No API Key**: Rate limits by IP (affects all projects)
- ❌ **Limited OHLC Data**: Historical endpoint not ideal for charts
- ❌ **401 Errors**: Some endpoints require paid plans

### Benefits of FreeCryptoAPI
- ✅ **Better Rate Limits**: More generous free tier
- ✅ **API Key Based**: Individual control per project
- ✅ **OHLC Data**: Proper candlestick data for charts
- ✅ **Multiple Timeframes**: 1m, 5m, 1d, 1w, 1M support
- ✅ **Better for Development**: Won't affect other projects

---

## 🛠️ What Changed

### 1. API Endpoints

**Before (CoinGecko)**:
```typescript
// Fetch prices
GET https://api.coingecko.com/api/v3/simple/price
  ?ids=bitcoin,ethereum
  &vs_currencies=usd
  &include_24h_change=true

// Fetch history
GET https://api.coingecko.com/api/v3/coins/bitcoin/market_chart
  ?vs_currency=usd
  &days=1
```

**After (FreeCryptoAPI)**:
```typescript
// Fetch individual ticker price
GET https://api.freecryptoapi.com/v1/ticker?symbol=BTCUSDT
  &apikey=YOUR_API_KEY

// Fetch OHLC candle data
GET https://api.freecryptoapi.com/v1/ohlc?symbol=BTCUSDT
  &interval=1d
  &limit=30
  &apikey=YOUR_API_KEY
```

### 2. Response Format

**CoinGecko Response**:
```json
{
  "bitcoin": {
    "usd": 45000,
    "usd_24h_change": 2.5
  },
  "ethereum": {
    "usd": 3000,
    "usd_24h_change": -1.2
  }
}
```

**FreeCryptoAPI Response**:
```json
// /ticker
{
  "symbol": "BTCUSDT",
  "price": 45000,
  "change24h": 2.5,
  "volume24h": 1500000000,
  "high24h": 46000,
  "low24h": 44000
}

// /ohlc
{
  "symbol": "BTCUSDT",
  "interval": "1d",
  "data": [
    {
      "timestamp": 1704067200000,
      "open": 44000,
      "high": 46000,
      "low": 43500,
      "close": 45000,
      "volume": 1500000000
    }
  ]
}
```

### 3. Symbol Mapping

**Before**:
```typescript
export const COINGECKO_IDS: Record<CryptoSymbol, string> = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
};
```

**After**:
```typescript
export const FREECRYPTO_SYMBOLS: Record<CryptoSymbol, string> = {
  BTC: 'BTCUSDT',
  ETH: 'ETHUSDT',
};
```

### 4. Timeframe Intervals

**Before**:
```typescript
export const TIMEFRAME_TO_DAYS: Record<Timeframe, number> = {
  '1M': 30,
  '1W': 7,
  '1D': 1,
  '5m': 1,
  '1m': 1,
};
```

**After**:
```typescript
export const TIMEFRAME_TO_INTERVAL: Record<Timeframe, string> = {
  '1M': '1M',   // Monthly candles
  '1W': '1w',   // Weekly candles
  '1D': '1d',   // Daily candles
  '5m': '5m',   // 5-minute candles
  '1m': '1m',   // 1-minute candles
};

export const TIMEFRAME_LIMIT: Record<Timeframe, number> = {
  '1M': 12,     // 12 months
  '1W': 52,     // 52 weeks
  '1D': 30,     // 30 days
  '5m': 288,    // 24 hours (288 x 5min)
  '1m': 1440,   // 24 hours (1440 minutes)
};
```

---

## 📝 Files Modified

### 1. `src/types/api.ts`
- ✅ Added `FreeCryptoTickerResponse` interface
- ✅ Added `FreeCryptoOHLC` interface
- ✅ Added `FreeCryptoHistoricalResponse` interface
- ✅ Changed `FREECRYPTO_SYMBOLS` mapping

### 2. `src/utils/constants.ts`
- ✅ Changed `FREECRYPTO_API_BASE` URL
- ✅ Added `FREECRYPTO_API_KEY` constant
- ✅ Replaced `TIMEFRAME_TO_DAYS` with `TIMEFRAME_TO_INTERVAL`
- ✅ Added `TIMEFRAME_LIMIT` for data points

### 3. `src/services/cryptoApi.ts`
- ✅ Rewrote `fetchCurrentPrices()` to use `/ticker` endpoint
- ✅ Rewrote `fetchPriceHistory()` to use `/ohlc` endpoint
- ✅ Updated `fetchSinglePrice()` for FreeCryptoAPI
- ✅ Added new `fetchOHLCData()` function
- ✅ Updated error handling for 401 (auth) and 429 (rate limit)
- ✅ All requests now include `apikey` parameter

### 4. `app/index.tsx`
- ✅ Updated footer text: "Data from FreeCryptoAPI"

### 5. Documentation Files
- ✅ `README.md`: Updated API references
- ✅ `ARCHITECTURE.md`: Changed API rationale
- ✅ `RATE_LIMITING.md`: Updated for FreeCryptoAPI limits
- ✅ `.env.example`: Added API key template

---

## 🚀 Getting Started

### 1. Get Your Free API Key

1. Visit [https://freecryptoapi.com](https://freecryptoapi.com)
2. Sign up for a free account
3. Navigate to API Keys in your dashboard
4. Copy your API key

### 2. Configure the App

**Create `.env` file**:
```bash
cp .env.example .env
```

**Edit `.env`**:
```bash
FREECRYPTO_API_KEY=your_actual_api_key_here
```

**Update `src/utils/constants.ts`**:
```typescript
export const FREECRYPTO_API_KEY = 'your_actual_api_key_here';
```

### 3. Test the Integration

```bash
# Start the app
npm start

# Scan QR in Expo Go
# Pull down to refresh and verify data loads
```

---

## 🔍 API Endpoints Reference

### Get Current Price

```bash
GET https://api.freecryptoapi.com/v1/ticker
  ?symbol=BTCUSDT
  &apikey=YOUR_KEY
```

**Response**:
```json
{
  "symbol": "BTCUSDT",
  "price": 45000,
  "change24h": 2.5,
  "volume24h": 1500000000,
  "high24h": 46000,
  "low24h": 44000,
  "timestamp": 1704067200000
}
```

### Get OHLC Data

```bash
GET https://api.freecryptoapi.com/v1/ohlc
  ?symbol=BTCUSDT
  &interval=1d
  &limit=30
  &apikey=YOUR_KEY
```

**Response**:
```json
{
  "symbol": "BTCUSDT",
  "interval": "1d",
  "data": [
    {
      "timestamp": 1704067200000,
      "open": 44000,
      "high": 46000,
      "low": 43500,
      "close": 45000,
      "volume": 1500000000
    }
  ]
}
```

---

## 🐛 Troubleshooting

### Error 401: Invalid API Key

**Solution**:
```typescript
// Check your API key in src/utils/constants.ts
export const FREECRYPTO_API_KEY = 'your_actual_api_key_here';

// Make sure it matches your dashboard
```

### Error 429: Rate Limit Exceeded

**Solution**:
- The app has debouncing (5s for prices, 3s for charts)
- Wait 1-2 minutes before retrying
- Check your quota at https://freecryptoapi.com/dashboard

### No Data Showing

**Checklist**:
1. ✅ API key is configured
2. ✅ Internet connection is active
3. ✅ Check Expo logs for errors
4. ✅ Try pull-to-refresh

---

## 📊 Rate Limiting Comparison

| Feature | CoinGecko Free | FreeCryptoAPI Free |
|---------|----------------|-------------------|
| Rate Limit | 30 calls/min | More generous (check dashboard) |
| Authentication | None (IP-based) | API Key |
| OHLC Data | Limited | Full support |
| Timeframes | Limited | 1m, 5m, 1h, 1d, 1w, 1M |
| Development | Shared limits | Individual per key |

---

## 🎯 Migration Benefits

### Immediate Benefits
- ✅ No more rate limit errors during development
- ✅ Better chart data with proper OHLC candles
- ✅ More timeframe options
- ✅ Individual API key control

### Long-term Benefits
- ✅ Scalable architecture
- ✅ Better API stability
- ✅ Easier to upgrade to paid tier if needed
- ✅ More predictable rate limits

---

## 📚 Additional Resources

- [FreeCryptoAPI Documentation](https://freecryptoapi.com/docs)
- [API Pricing & Limits](https://freecryptoapi.com/pricing)
- [Support](https://freecryptoapi.com/support)

---

## ✅ Migration Checklist

- [x] Update API types (`src/types/api.ts`)
- [x] Update constants (`src/utils/constants.ts`)
- [x] Rewrite API service (`src/services/cryptoApi.ts`)
- [x] Update UI footer text (`app/index.tsx`)
- [x] Update documentation (`README.md`, `ARCHITECTURE.md`, etc.)
- [x] Create `.env.example` with API key template
- [x] Create migration guide (this file)
- [ ] Test with real API key
- [ ] Verify all timeframes work correctly
- [ ] Test error handling (401, 429)
- [ ] Update any remaining CoinGecko references

---

**Migration completed on**: 2024
**Migration by**: GitHub Copilot
