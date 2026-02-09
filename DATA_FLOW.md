# 🔄 Data Flow Diagram

This document visualizes how data flows through the Crypto Price Tracker app.

## 📊 Price Fetching Flow

```
┌──────────────────────────────────────────────────────────────┐
│                     User Opens App                           │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│              Dashboard Screen (index.tsx)                    │
│  - Mounts and initializes hooks                             │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│           useCryptoPrice Hook                                │
│  - Accepts: ['BTC', 'ETH'], refreshInterval                 │
│  - Manages: prices[], loading, error states                 │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         fetchCurrentPrices(['BTC', 'ETH'])                   │
│         (cryptoApi.ts service)                               │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│              CoinGecko API                                   │
│  GET /simple/price?ids=bitcoin,ethereum                     │
│      &vs_currencies=usd&include_24hr_change=true            │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│           Transform API Response                             │
│  {                                                           │
│    bitcoin: { usd: 45000, usd_24h_change: 2.5 }            │
│  }                                                           │
│  ↓                                                           │
│  [                                                           │
│    { symbol: 'BTC', price: 45000, change: 2.5, ... }       │
│  ]                                                           │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         Update Hook State                                    │
│  setPrices(transformedData)                                 │
│  setLoading(false)                                          │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         Re-render Dashboard                                  │
│  - Display prices in PriceCard components                   │
│  - Show charts with updated data                            │
└──────────────────────────────────────────────────────────────┘
```

## 🔔 Alert Notification Flow

```
┌──────────────────────────────────────────────────────────────┐
│         App Initializes / Prices Update                      │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         usePriceAlert Hook                                   │
│  - initializeAlerts() on mount                              │
│  - checkPriceAlerts(prices) on price update                 │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Load Data from AsyncStorage                              │
│  - loadAlerts() → Get alert configurations                  │
│  - loadLastPrices() → Get baseline prices                   │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         For Each Price:                                      │
│  1. Find matching alert configuration                       │
│  2. Get last known price                                    │
│  3. Calculate percentage change                             │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
                    ┌─────┴─────┐
                    │   Change  │
                    │   > 5%?   │
                    └─────┬─────┘
                          │
            No            │              Yes
    ┌─────────────────────┴─────────────────────┐
    │                                             │
    ▼                                             ▼
┌─────────────────┐              ┌──────────────────────────────┐
│  Skip Alert     │              │  Check Cooldown Period       │
│  Save Price     │              │  (Last triggered > 1 hour?)  │
└─────────────────┘              └────────────┬─────────────────┘
                                              │
                                              ▼
                                    ┌─────────┴──────────┐
                                    │   Cooldown OK?     │
                                    └─────────┬──────────┘
                                              │
                            No                │               Yes
                    ┌─────────────────────────┴──────────────────┐
                    │                                             │
                    ▼                                             ▼
        ┌───────────────────────┐              ┌─────────────────────────────┐
        │  Skip (Prevent Spam)  │              │  Send Notification          │
        └───────────────────────┘              │  sendPriceAlert()           │
                                               └────────────┬────────────────┘
                                                            │
                                                            ▼
                                               ┌─────────────────────────────┐
                                               │  Update Alert State         │
                                               │  - lastTriggered = now()    │
                                               │  - lastPrice = currentPrice │
                                               │  - saveAlerts()             │
                                               └─────────────────────────────┘
```

## 🕐 Background Task Flow

```
┌──────────────────────────────────────────────────────────────┐
│         App Launches                                         │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         Root Layout (_layout.tsx)                            │
│  useEffect(() => {                                           │
│    registerBackgroundFetch()                                │
│  })                                                          │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Register Background Task                                  │
│  BackgroundFetch.registerTaskAsync(                         │
│    'crypto-price-monitor',                                  │
│    { minimumInterval: 900 } // 15 minutes                   │
│  )                                                           │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         App Runs Normally                                    │
│  - User interacts with app                                  │
│  - Prices update in foreground                              │
└──────────────────────────────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         User Closes App                                      │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
                    ⏰ Wait ~15 minutes
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         OS Triggers Background Task                          │
│  (Based on battery, usage patterns, etc.)                   │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    TaskManager Executes 'crypto-price-monitor'              │
│  1. Fetch current prices from CoinGecko                     │
│  2. Load alerts from AsyncStorage                           │
│  3. Load last prices from AsyncStorage                      │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Compare Prices & Check Thresholds                        │
│  for each price:                                            │
│    if (change > 5% && cooldown OK):                         │
│      sendPriceAlert()                                       │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Save Updated Prices                                       │
│  saveLastPrices(updatedPrices)                              │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Return Result                                             │
│  BackgroundFetch.BackgroundFetchResult.NewData              │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
                    ⏰ Wait ~15 minutes
                          │
                          ▼
                      (Repeat)
```

## 📈 Chart Data Flow

```
┌──────────────────────────────────────────────────────────────┐
│    User Selects Symbol & Timeframe                          │
│  - Symbol: 'BTC' or 'ETH'                                   │
│  - Timeframe: '1m', '5m', '1d', '1w', '1M'                 │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         usePriceHistory(symbol, timeframe)                   │
│  - Triggers useEffect when deps change                      │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    fetchPriceHistory(symbol, timeframe)                     │
│  - Maps timeframe to 'days' parameter                       │
│  - Determines interval (minutely/hourly)                    │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         CoinGecko API                                        │
│  GET /coins/{id}/market_chart                               │
│      ?vs_currency=usd&days=1&interval=minutely              │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Transform Response                                        │
│  {                                                           │
│    prices: [[timestamp, price], [timestamp, price], ...]   │
│  }                                                           │
│  ↓                                                           │
│  [                                                           │
│    { timestamp: 1234567890, price: 45000 },                │
│    { timestamp: 1234567950, price: 45100 }, ...            │
│  ]                                                           │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Update Hook State                                         │
│  setData(transformedPricePoints)                            │
│  setLoading(false)                                          │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│         Chart Component                                      │
│  - Receives PricePoint[]                                    │
│  - Prepares data for react-native-chart-kit                 │
│  - Generates labels from timestamps                         │
└─────────────────────────┬────────────────────────────────────┘
                          │
                          ▼
┌──────────────────────────────────────────────────────────────┐
│    Render LineChart                                          │
│  <LineChart                                                  │
│    data={chartData}                                         │
│    width={screenWidth}                                      │
│    height={220}                                             │
│    chartConfig={config}                                     │
│  />                                                          │
└──────────────────────────────────────────────────────────────┘
```

## 💾 Storage Flow

```
┌──────────────────────────────────────────────────────────────┐
│         App Component / Hook                                 │
└─────────────────────────┬────────────────────────────────────┘
                          │
                ┌─────────┴─────────┐
                │   Need to Save?   │
                └─────────┬─────────┘
                          │
            Yes           │           No
    ┌─────────────────────┴─────────────────────┐
    │                                             │
    ▼                                             ▼
┌─────────────────────────┐         ┌─────────────────────────┐
│  savePriceHistory()     │         │  loadPriceHistory()     │
│  saveAlerts()           │         │  loadAlerts()           │
│  saveLastPrices()       │         │  loadLastPrices()       │
└──────────┬──────────────┘         └──────────┬──────────────┘
           │                                   │
           ▼                                   ▼
┌─────────────────────────┐         ┌─────────────────────────┐
│  JSON.stringify(data)   │         │  AsyncStorage.getItem() │
└──────────┬──────────────┘         └──────────┬──────────────┘
           │                                   │
           ▼                                   ▼
┌─────────────────────────┐         ┌─────────────────────────┐
│  AsyncStorage.setItem() │         │  JSON.parse(data)       │
└──────────┬──────────────┘         └──────────┬──────────────┘
           │                                   │
           ▼                                   ▼
┌──────────────────────────────────────────────────────────────┐
│         Device Local Storage                                 │
│  Key: 'price_history'  → PriceHistory[]                     │
│  Key: 'price_alerts'   → PriceAlert[]                       │
│  Key: 'last_prices'    → { BTC: 45000, ETH: 3000 }         │
└──────────────────────────────────────────────────────────────┘
```

## 🔄 Component Update Cycle

```
User Action
    │
    ▼
State Update (useState/useEffect)
    │
    ▼
Hook Re-executes
    │
    ▼
Component Re-renders
    │
    ▼
UI Updates
    │
    ▼
User Sees Change
```

---

**These diagrams show the complete data flow through the application, from user interaction to API calls to UI updates.**
