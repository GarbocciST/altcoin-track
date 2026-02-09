import React from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { PriceCard } from '../src/components/PriceCard';
import { useCryptoPrice } from '../src/hooks/useCryptoPrice';

export default function Index() {
  const { prices, loading, error, refetch } = useCryptoPrice([
    'BTC', 'ETH', 'ADA', 'SOL', 'BNB', 'XRP', 'DOGE', 'DOT', 'MATIC'
  ]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" />
      
      <LinearGradient
        colors={['#0f1419', '#1a1f2e', '#0f1419']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>💎 Crypto Tracker</Text>
          <Text style={styles.subtitle}>Live Prices • 24h Change</Text>
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={loading}
              onRefresh={refetch}
              tintColor="#4ade80"
              colors={['#4ade80']}
            />
          }
        >
          {error && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorText}>{error}</Text>
              {error.includes('Too many requests') && (
                <Text style={styles.errorHint}>
                  Showing cached data. Wait 1 minute before refreshing.
                </Text>
              )}
            </View>
          )}

          <View style={styles.grid}>
            {prices.map((priceData) => (
              <PriceCard key={priceData.symbol} data={priceData} />
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>📊 Data from CoinGecko</Text>
            <Text style={styles.footerText}>↓ Pull to refresh</Text>
          </View>
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  gradient: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingBottom: 16,
    paddingTop: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 12,
  },
  errorContainer: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    marginHorizontal: 4,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.3)',
  },
  errorIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  errorText: {
    flex: 1,
    color: '#ef4444',
    fontSize: 14,
    fontWeight: '500',
  },
  errorHint: {
    width: '100%',
    marginTop: 8,
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  footer: {
    marginTop: 24,
    marginBottom: 16,
    padding: 16,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 12,
    marginVertical: 3,
    fontWeight: '500',
  },
});
