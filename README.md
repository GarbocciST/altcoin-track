# 📱 Crypto Price Tracker

A React Native mobile app built with Expo and TypeScript that tracks BTC/USD and ETH/USD prices and sends alerts for significant price changes.

## 🚀 Features

- **Real-time Price Tracking**: Fetch current BTC and ETH prices from FreeCryptoAPI
- **Multi-Timeframe Charts**: View price charts for Monthly, Weekly, Daily, 5 Minutes, and 1 Minute intervals
- **Price Alerts**: Receive push notifications when prices change by more than ±5%
- **Background Monitoring**: App monitors prices even when closed
- **Offline-Friendly**: Local data caching with AsyncStorage
- **Clean UI**: Dark-themed, mobile-first dashboard

## 🏗️ Project Structure

```
track-mobile/
├── app/                          # Expo Router screens
│   ├── index.tsx                # Main dashboard screen
│   └── _layout.tsx              # Root layout with background task init
├── src/
│   ├── components/              # Reusable UI components
│   │   ├── PriceCard.tsx       # Price display card
│   │   ├── Chart.tsx           # Line chart component
│   │   └── TimeframeSelector.tsx # Timeframe toggle buttons
│   ├── services/               # Business logic & APIs
│   │   ├── cryptoApi.ts        # FreeCryptoAPI integration
│   │   ├── notificationService.ts # Push notifications
│   │   ├── storageService.ts   # AsyncStorage helpers
│   │   └── backgroundService.ts # Background fetch tasks
│   ├── hooks/                  # Custom React hooks
│   │   ├── useCryptoPrice.ts   # Fetch & manage price data
│   │   ├── usePriceAlert.ts    # Alert monitoring logic
│   │   └── usePriceHistory.ts  # Historical data fetching
│   ├── types/                  # TypeScript definitions
│   │   ├── crypto.ts           # Core data types
│   │   └── api.ts              # API response types
│   ├── utils/                  # Helper functions
│   │   ├── priceCalculations.ts # Price formatting & calculations
│   │   └── constants.ts        # App constants
│   └── theme/                  # Design system
│       └── colors.ts           # Color palette & tokens
├── app.json                    # Expo configuration
├── package.json
└── tsconfig.json
```

## 🛠️ Tech Stack

- **Framework**: Expo SDK 54 + React Native
- **Language**: TypeScript
- **Navigation**: Expo Router
- **Charts**: react-native-chart-kit + react-native-svg
- **Notifications**: expo-notifications
- **Background Tasks**: expo-background-fetch + expo-task-manager
- **Storage**: @react-native-async-storage/async-storage
- **API**: FreeCryptoAPI (requires free API key)

## 📦 Installation

1. **Clone and install dependencies**:
```bash
cd track-mobile
npm install
```

2. **Configure FreeCryptoAPI**:
```bash
# Copy the example environment file
cp .env.example .env
```

Edit `.env` and add your FreeCryptoAPI key:
```bash
FREECRYPTO_API_KEY=your_actual_api_key_here
```

> **Get your free API key**: Visit [FreeCryptoAPI](https://freecryptoapi.com), sign up for free, and copy your API key from the dashboard.

Then update `src/utils/constants.ts`:
```typescript
export const FREECRYPTO_API_KEY = 'your_actual_api_key_here';
```

3. **Start the development server**:
```bash
npm start
```

4. **Run on device/emulator**:
```bash
# iOS (requires macOS)
npm run ios

# Android
npm run android

# Web (for testing UI)
npm run web
```

## 🔑 Key Implementation Details

### 1. Price Fetching Service (`cryptoApi.ts`)
- Uses FreeCryptoAPI with API key authentication
- Fetches real-time prices from `/ticker` endpoint (BTCUSDT, ETHUSDT)
- Retrieves OHLC (Open-High-Low-Close) historical data from `/ohlc` endpoint
- Supports multiple timeframe intervals: 1m, 5m, 1d, 1w, 1M
- Handles rate limiting and authentication errors gracefully

### 2. Notification System (`notificationService.ts`)
- Requests permissions on app start
- Sends local push notifications for price alerts
- Creates Android notification channel
- Prevents notification spam with cooldown period

### 3. Background Monitoring (`backgroundService.ts`)
- Runs every 15 minutes (minimum interval for iOS/Android)
- Checks prices against saved thresholds
- Triggers notifications when ±5% threshold exceeded
- Persists state between app sessions

### 4. Alert Logic (`usePriceAlert.ts`)
- Compares current prices with last known prices
- Only alerts once per hour per symbol (prevents spam)
- Stores alert state in AsyncStorage
- Auto-initializes default alerts for BTC and ETH

### 5. Chart Component (`Chart.tsx`)
- Displays historical price data as line charts
- Supports multiple timeframes
- Auto-scales Y-axis based on data
- Responsive to screen size

## 🎨 Design System

### Color Palette
- **Background**: Dark theme (#0A0E27, #1A1F3A)
- **Success**: Green (#10B981) for positive changes
- **Danger**: Red (#EF4444) for negative changes
- **Primary**: Indigo (#6366F1) for interactive elements
- **Text**: White with secondary gray variants

### Component Design
- **Cards**: Elevated surfaces with border radius
- **Typography**: Clear hierarchy with multiple sizes
- **Spacing**: Consistent padding/margins (8px increments)
- **Interactive**: Touch feedback on buttons and selectors

## ⚙️ Configuration

### Update Refresh Intervals
Edit `src/utils/constants.ts`:
```typescript
export const REFRESH_INTERVALS = {
  '1m': 60 * 1000,      // 1 minute
  '5m': 5 * 60 * 1000,  // 5 minutes (default)
  // ...
};
```

### Change Alert Threshold
Edit `src/utils/constants.ts`:
```typescript
export const ALERT_THRESHOLD_PERCENT = 5; // Change to desired percentage
```

### Add More Cryptocurrencies
1. Update types in `src/types/crypto.ts`:
```typescript
export type CryptoSymbol = 'BTC' | 'ETH' | 'SOL'; // Add new symbol
```

2. Add CoinGecko ID in `src/types/api.ts`:
```typescript
export const COINGECKO_IDS: Record<CryptoSymbol, string> = {
  BTC: 'bitcoin',
  ETH: 'ethereum',
  SOL: 'solana', // Add new mapping
};
```

3. Update hooks/components to include new symbol

## 📱 Testing

### On Device
- **iOS**: Requires physical device for notifications (simulator doesn't support push)
- **Android**: Works on emulator with Play Services

### Testing Alerts
1. Run app and grant notification permissions
2. Note current BTC/ETH prices
3. Manually trigger background task or wait 15 minutes
4. Price changes > 5% will trigger notifications

### Debug Background Tasks
```typescript
import { getBackgroundFetchStatus } from '@/services/backgroundService';

const status = await getBackgroundFetchStatus();
console.log('Background fetch status:', status); // Should be "Available"
```

## 🚨 Important Notes

### CoinGecko API Limits
- **Free tier**: 30 calls/minute
- No API key required for basic endpoints
- Rate limiting handled automatically
- Consider upgrading for production use

### Background Fetch Limitations
- **Minimum interval**: 15 minutes (iOS/Android restriction)
- **Not guaranteed**: OS manages execution based on battery/usage
- **Testing**: May not run consistently in development
- **Production**: Works better with regular app usage

### Notification Permissions
- Must be requested at runtime (handled in `usePriceAlert`)
- User can deny permissions (alerts won't work)
- Check permission status in app settings

## 🐛 Troubleshooting

### Charts not displaying
- Check network connection
- Verify CoinGecko API is accessible
- Look for errors in console logs
- Try pull-to-refresh

### Notifications not working
- Verify permissions are granted
- Check device notification settings
- Test on physical device (not simulator)
- Ensure background fetch is enabled

### Background tasks not running
- Check background fetch status
- Run app for a few minutes to "train" the OS
- Verify app has background refresh enabled in settings
- Check battery optimization settings

## 🔮 Future Enhancements

- [ ] Add more cryptocurrencies (SOL, DOGE, etc.)
- [ ] Customizable alert thresholds per coin
- [ ] Portfolio tracking
- [ ] Price target alerts
- [ ] Historical price comparison
- [ ] Dark/Light theme toggle
- [ ] Export price data to CSV
- [ ] Widget support (iOS 14+, Android)

## 📄 License

MIT License - feel free to use this project as a template or learning resource.

## 🤝 Contributing

Contributions welcome! Please open an issue or PR for:
- Bug fixes
- New features
- Documentation improvements
- Performance optimizations

---

**Built with ❤️ using Expo + TypeScript**
