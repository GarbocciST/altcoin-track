# 🏛️ Architecture & Design Decisions

This document explains the technical architecture and key design decisions for the Crypto Price Tracker app.

## 📐 Architecture Overview

### **Layer Architecture**

```
┌─────────────────────────────────────────┐
│          Presentation Layer            │
│  (Screens, Components, UI)             │
├─────────────────────────────────────────┤
│          Business Logic Layer          │
│  (Hooks, State Management)             │
├─────────────────────────────────────────┤
│          Service Layer                 │
│  (API, Storage, Notifications)         │
├─────────────────────────────────────────┤
│          Data Layer                    │
│  (Types, Constants, Utils)             │
└─────────────────────────────────────────┘
```

## 🎯 Key Design Decisions

### 1. **Why Expo Instead of Pure React Native?**

**Decision**: Use Expo framework

**Rationale**:
- ✅ Built-in support for notifications, background tasks, and storage
- ✅ No native code configuration needed
- ✅ Faster development and easier testing
- ✅ Consistent API across iOS and Android
- ✅ Over-the-air updates for quick fixes

**Trade-offs**:
- ⚠️ Slightly larger app bundle size
- ⚠️ Limited to Expo-compatible libraries
- ⚠️ Some native features require custom dev clients

### 2. **Why FreeCryptoAPI?**

**Decision**: Use FreeCryptoAPI as the data source

**Rationale**:
- ✅ Free tier with generous limits
- ✅ OHLC (Open-High-Low-Close) candle data
- ✅ Multiple timeframe support (1m, 5m, 1d, 1w, 1M)
- ✅ Reliable uptime and good documentation
- ✅ API key-based authentication (better control)
- ✅ Better for development (per-key rate limiting)
- ✅ More suitable for financial chart data

**Migrated From**:
- CoinGecko (hit rate limits frequently, limited free tier)

**Alternatives Considered**:
- CoinMarketCap (requires paid API key)
- Binance API (requires account, complex auth)
- Crypto Compare (more complex authentication)

### 3. **Why Local-Only (No Backend)?**

**Decision**: Store all data locally with AsyncStorage

**Rationale**:
- ✅ Simpler architecture
- ✅ Faster development
- ✅ No server costs
- ✅ Works offline
- ✅ Better privacy (no data sent to servers)

**Trade-offs**:
- ⚠️ Data not synced across devices
- ⚠️ Limited analytics
- ⚠️ Can't implement advanced features (user accounts, etc.)

### 4. **Why react-native-chart-kit?**

**Decision**: Use react-native-chart-kit for charts

**Rationale**:
- ✅ Expo-compatible (uses react-native-svg)
- ✅ Simple API for line charts
- ✅ Good performance with moderate data
- ✅ Customizable styling
- ✅ Active maintenance

**Alternatives Considered**:
- Victory Native (more complex, heavier)
- React Native Chart Kit (chosen)
- Custom SVG implementation (too time-consuming)

### 5. **Component Architecture Pattern**

**Decision**: Functional components with hooks

**Pattern**:
```typescript
// Presentational Components (src/components/)
// - Pure, reusable UI components
// - Receive data via props
// - No business logic

// Container Components (app/)
// - Handle state and side effects
// - Use custom hooks for data fetching
// - Orchestrate presentational components
```

**Rationale**:
- ✅ Modern React best practices
- ✅ Easier to test
- ✅ Better code reusability
- ✅ Clearer separation of concerns

### 6. **State Management Strategy**

**Decision**: No global state library (Redux, MobX, etc.)

**Approach**:
- Use React hooks (useState, useEffect) for local state
- Custom hooks for reusable logic
- AsyncStorage for persistence
- No prop drilling issues with small app size

**Rationale**:
- ✅ Simpler codebase
- ✅ Less boilerplate
- ✅ Sufficient for app complexity
- ✅ Easy to refactor if needed later

**When to Add Redux/Context**:
- If app grows beyond 10+ screens
- If sharing state across many components
- If implementing undo/redo functionality

### 7. **Alert Strategy**

**Decision**: Local notifications with background fetch

**Implementation**:
- Check prices every 15 minutes (OS minimum)
- Send notification when >5% change
- One-hour cooldown to prevent spam
- Store last trigger time in AsyncStorage

**Why Not Push Notifications?**
- ❌ Requires backend server
- ❌ More complex setup
- ❌ Additional costs
- ✅ Local notifications sufficient for MVP

### 8. **Type Safety**

**Decision**: Strict TypeScript with explicit types

**Guidelines**:
```typescript
// ✅ DO: Define interfaces for all data structures
interface PriceData {
  symbol: CryptoSymbol;
  price: number;
  // ...
}

// ✅ DO: Use type unions for restricted values
type Timeframe = '1m' | '5m' | '1d' | '1w' | '1M';

// ❌ DON'T: Use 'any' type
const data: any = fetchData(); // Avoid this
```

**Benefits**:
- Catch errors at compile time
- Better IDE autocomplete
- Self-documenting code
- Easier refactoring

### 9. **Error Handling Strategy**

**Approach**:
```typescript
// Service Layer: Throw errors
export const fetchPrices = async () => {
  if (!response.ok) throw new Error('API error');
  return data;
};

// Hook Layer: Catch and set error state
try {
  const data = await fetchPrices();
} catch (err) {
  setError(err.message);
}

// UI Layer: Display error to user
{error && <ErrorMessage text={error} />}
```

**Rationale**:
- Clear error propagation
- User-friendly error messages
- Easy debugging with console logs

### 10. **Performance Optimizations**

**Strategies Implemented**:

1. **Memoization**: Not needed for current app size
2. **Lazy Loading**: All screens load on demand with Expo Router
3. **Data Caching**: Store last fetched prices in AsyncStorage
4. **Throttled Updates**: Refresh every 5 minutes, not real-time
5. **Optimized Charts**: Limit data points displayed

**Future Optimizations**:
- Implement React.memo for expensive components
- Use useMemo for heavy calculations
- Add virtualized lists if showing many coins

## 🔐 Security Considerations

### API Key Management
- ✅ No API keys needed for CoinGecko free tier
- ✅ No sensitive data stored locally
- ✅ All data publicly available (crypto prices)

### Notification Security
- ✅ Local notifications only (no remote)
- ✅ No personal data in notifications
- ✅ User controls notification permissions

### Data Privacy
- ✅ No user accounts or personal data
- ✅ No analytics or tracking
- ✅ All data stored locally on device

## 🧪 Testing Strategy

**Current Approach**: Manual testing during development

**Recommended Test Coverage**:
```typescript
// Unit Tests (70% of tests)
- Utils: priceCalculations.ts
- Services: cryptoApi.ts, storageService.ts
- Hooks: useCryptoPrice, usePriceAlert

// Integration Tests (20% of tests)  
- API fetching + storage
- Alert logic + notifications
- Chart data preparation

// E2E Tests (10% of tests)
- Complete user flow
- Background task execution
```

**Testing Libraries**:
- Jest (unit tests)
- React Testing Library (component tests)
- Detox (E2E tests)

## 📦 Build & Deployment

### Development
```bash
npm start          # Start Metro bundler
npm run android    # Run on Android
npm run ios        # Run on iOS
```

### Production Builds
```bash
eas build --platform android --profile production
eas build --platform ios --profile production
```

### Over-The-Air Updates
```bash
eas update --branch production
```

## 🔮 Scalability Considerations

### Adding More Features

**Easy to Add** (aligned with current architecture):
- ✅ More cryptocurrencies
- ✅ Customizable alert thresholds
- ✅ Multiple chart types
- ✅ Price comparison tools

**Requires Refactoring**:
- 🔄 User accounts (need backend)
- 🔄 Social features (need backend)
- 🔄 Real-time prices (need WebSocket)
- 🔄 Portfolio tracking (complex state)

### Backend Integration (Future)

If backend is added later:
```typescript
// Replace direct API calls
const response = await fetch('https://api.coingecko.com/...');

// With backend proxy
const response = await fetch('https://yourbackend.com/api/prices');

// Benefits:
// - API key management
// - Rate limiting
// - Caching layer
// - User authentication
```

## 📚 Learning Resources

**Expo Documentation**:
- [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/)
- [Expo Background Fetch](https://docs.expo.dev/versions/latest/sdk/background-fetch/)
- [Expo Router](https://docs.expo.dev/router/introduction/)

**React Native Best Practices**:
- [React Native Performance](https://reactnative.dev/docs/performance)
- [TypeScript with React](https://react-typescript-cheatsheet.netlify.app/)

**CoinGecko API**:
- [API Documentation](https://www.coingecko.com/en/api/documentation)

---

**This architecture is designed to be simple, maintainable, and easy to understand for developers of all skill levels.**
