# 🚀 Quick Start Guide

This guide will help you get the Crypto Price Tracker app running quickly.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn
- Expo Go app (for testing on physical device)
- OR Android Studio / Xcode (for emulator)

## Step 1: Start the Development Server

```bash
npm start
```

This will start the Expo development server and show a QR code.

## Step 2: Run on Device

### Option A: Physical Device (Recommended for notifications)

1. Install **Expo Go** from:
   - App Store (iOS)
   - Google Play (Android)

2. Scan the QR code from the terminal

3. Grant notification permissions when prompted

### Option B: Android Emulator

```bash
npm run android
```

### Option C: iOS Simulator (macOS only)

```bash
npm run ios
```

**Note**: iOS simulator doesn't support push notifications. Use a physical device to test alerts.

## Step 3: Test the App

### Price Display
- You should see BTC and ETH prices load within a few seconds
- Pull down to refresh prices manually

### Charts
- Tap on BTC or ETH buttons to switch between coins
- Select different timeframes (1m, 5m, 1d, 1w, 1M)
- Charts will update with historical data

### Alerts
- When you first open the app, it will request notification permissions
- Grant permissions to enable price alerts
- Look for the "🔔 Alerts Active" badge at the top

### Testing Background Monitoring
Background tasks run every 15 minutes when the app is closed. To test:

1. Note the current prices
2. Close the app completely
3. Wait 15+ minutes
4. If prices change by >5%, you'll receive a notification

**Note**: Background tasks may not run consistently during development. They work better in production builds.

## Common Issues

### "Cannot connect to Metro"
- Make sure the development server is running (`npm start`)
- Check that your device/emulator is on the same network
- Try restarting the Metro bundler

### No prices loading
- Check your internet connection
- Verify CoinGecko API is accessible
- Look for error messages in the console

### Charts not showing
- Wait a moment for data to load
- Check network connection
- Pull down to refresh

### Notifications not appearing
- Ensure you granted notification permissions
- Test on a physical device (not simulator)
- Check device notification settings
- Verify "Alerts Active" badge is shown

## Development Tips

### View Console Logs
```bash
# The Metro bundler shows logs in the terminal
# Look for:
# - [Background] messages for background tasks
# - API errors
# - Component lifecycle logs
```

### Reload the App
- Press `r` in the terminal to reload
- Or shake your device and tap "Reload"

### Clear Cache
If you encounter issues:
```bash
npm start --clear
```

### Debug Background Tasks
Add this to your dashboard screen temporarily:
```typescript
import { getBackgroundFetchStatus } from '@/services/backgroundService';

// In component:
const checkStatus = async () => {
  const status = await getBackgroundFetchStatus();
  console.log('Background status:', status);
};
```

## Next Steps

Once the app is running successfully:

1. **Customize**: Edit `src/utils/constants.ts` to change alert thresholds
2. **Add Coins**: Follow README instructions to add more cryptocurrencies
3. **Style**: Modify `src/theme/colors.ts` to customize the design
4. **Build**: Create a production build for app stores

## Building for Production

### Android APK
```bash
eas build --platform android --profile preview
```

### iOS IPA
```bash
eas build --platform ios --profile preview
```

**Note**: Requires Expo Application Services (EAS) account

## Getting Help

- Check the main README.md for detailed documentation
- Review the code comments for implementation details
- Open an issue on GitHub for bugs or questions

---

**Happy tracking! 📈**
