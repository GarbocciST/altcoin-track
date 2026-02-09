import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ActivityIndicator, Pressable, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { COINGECKO_IDS, DISPLAY_NAMES } from '../src/types/api';
import { CryptoSymbol } from '../src/types/crypto';
import { API_BASE_URL } from '../src/utils/constants';

interface CryptoDetails {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number;
  ath: number;
  ath_date: string;
  atl: number;
  atl_date: string;
}

export default function CryptoDetail() {
  const router = useRouter();
  const { symbol } = useLocalSearchParams<{ symbol: string }>();
  const [details, setDetails] = useState<CryptoDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDetails();
  }, [symbol]);

  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const coinId = COINGECKO_IDS[symbol as CryptoSymbol];
      const response = await fetch(
        `${API_BASE_URL}/coins/markets?ids=${coinId}&vs_currency=usd&order=market_cap_desc&sparkline=false&price_change_percentage=24h`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch details');
      }

      const data = await response.json();
      if (data && data.length > 0) {
        setDetails(data[0]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <LinearGradient
        colors={['#0f1419', '#1a1f2e', '#0f1419']}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#4ade80" />
            <Text style={styles.loadingText}>Loading details...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  if (error || !details) {
    return (
      <LinearGradient
        colors={['#0f1419', '#1a1f2e', '#0f1419']}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.errorContainer}>
            <Text style={styles.errorIcon}>⚠️</Text>
            <Text style={styles.errorText}>{error || 'No data available'}</Text>
            <Pressable 
              style={({ pressed }) => [
                styles.retryButton,
                pressed && styles.buttonPressed
              ]} 
              onPress={() => router.back()}
            >
              <Text style={styles.retryButtonText}>← Go Back</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  const isPositive = details.price_change_percentage_24h >= 0;

  return (
    <LinearGradient
      colors={['#0f1419', '#1a1f2e', '#0f1419']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        {/* Header with Back Button */}
        <View style={styles.header}>
          <Pressable 
            onPress={() => router.back()} 
            style={({ pressed }) => [
              styles.backButton,
              pressed && styles.buttonPressed
            ]}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </Pressable>
        </View>

        <ScrollView 
          style={styles.scrollView} 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Section with Logo */}
          <LinearGradient
            colors={isPositive ? ['#1a2332', '#1a3332'] : ['#1a2332', '#331a1a']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            {details.image && (
              <View style={styles.logoContainer}>
                <Image 
                  source={{ uri: details.image }} 
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
            )}
            
            <Text style={styles.name}>{details.name}</Text>
            <Text style={styles.symbol}>{details.symbol.toUpperCase()}</Text>
            
            <Text style={styles.price}>
              ${details.current_price.toLocaleString('en-US', { 
                minimumFractionDigits: 2, 
                maximumFractionDigits: 6 
              })}
            </Text>
            
            <View style={[styles.changeBadge, isPositive ? styles.badgePositive : styles.badgeNegative]}>
              <Text style={styles.changeText}>
                {isPositive ? '↑' : '↓'} {Math.abs(details.price_change_percentage_24h).toFixed(2)}%
              </Text>
            </View>

            <View style={styles.shine} />
          </LinearGradient>

          {/* 24h Stats */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📊 24h Statistics</Text>
            <View style={styles.statsRow}>
              <LinearGradient
                colors={['#1a2332', '#1a2838']}
                style={styles.statCard}
              >
                <Text style={styles.statLabel}>24h Change</Text>
                <Text style={[styles.statValue, { color: isPositive ? '#10b981' : '#ef4444' }]}>
                  ${Math.abs(details.price_change_24h).toFixed(2)}
                </Text>
              </LinearGradient>

              <LinearGradient
                colors={['#1a2332', '#1a2838']}
                style={styles.statCard}
              >
                <Text style={styles.statLabel}>24h High</Text>
                <Text style={styles.statValue}>${details.high_24h.toLocaleString()}</Text>
              </LinearGradient>
            </View>

            <View style={styles.statsRow}>
              <LinearGradient
                colors={['#1a2332', '#1a2838']}
                style={styles.statCard}
              >
                <Text style={styles.statLabel}>24h Low</Text>
                <Text style={styles.statValue}>${details.low_24h.toLocaleString()}</Text>
              </LinearGradient>

              <LinearGradient
                colors={['#1a2332', '#1a2838']}
                style={styles.statCard}
              >
                <Text style={styles.statLabel}>24h Volume</Text>
                <Text style={styles.statValue}>${(details.total_volume / 1e9).toFixed(2)}B</Text>
              </LinearGradient>
            </View>
          </View>

          {/* Market Stats */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>💰 Market Data</Text>
            <View style={styles.statsRow}>
              <LinearGradient
                colors={['#1a2332', '#1a2838']}
                style={styles.statCard}
              >
                <Text style={styles.statLabel}>Market Cap</Text>
                <Text style={styles.statValue}>${(details.market_cap / 1e9).toFixed(2)}B</Text>
              </LinearGradient>

              <LinearGradient
                colors={['#1a2332', '#1a2838']}
                style={styles.statCard}
              >
                <Text style={styles.statLabel}>Market Rank</Text>
                <Text style={styles.statValue}>#{details.market_cap_rank}</Text>
              </LinearGradient>
            </View>

            <View style={styles.statsRow}>
              <LinearGradient
                colors={['#1a2332', '#1a2838']}
                style={styles.statCard}
              >
                <Text style={styles.statLabel}>Circulating Supply</Text>
                <Text style={styles.statValue}>{(details.circulating_supply / 1e6).toFixed(2)}M</Text>
              </LinearGradient>

              {details.total_supply && (
                <LinearGradient
                  colors={['#1a2332', '#1a2838']}
                  style={styles.statCard}
                >
                  <Text style={styles.statLabel}>Total Supply</Text>
                  <Text style={styles.statValue}>{(details.total_supply / 1e6).toFixed(2)}M</Text>
                </LinearGradient>
              )}
            </View>
          </View>

          {/* All-Time Stats */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🏆 All-Time Records</Text>
            <LinearGradient
              colors={['#1a2332', '#1a2838']}
              style={styles.athCard}
            >
              <View style={styles.athItem}>
                <Text style={styles.athLabel}>All-Time High 🚀</Text>
                <Text style={styles.athValue}>${details.ath.toLocaleString()}</Text>
                <Text style={styles.athDate}>
                  {new Date(details.ath_date).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.athItem}>
                <Text style={styles.athLabel}>All-Time Low 📉</Text>
                <Text style={styles.athValue}>${details.atl.toLocaleString()}</Text>
                <Text style={styles.athDate}>
                  {new Date(details.atl_date).toLocaleDateString('en-US', { 
                    month: 'short', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}
                </Text>
              </View>
            </LinearGradient>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>📊 Data from CoinGecko</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: 8,
  },
  backButton: {
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backButtonText: {
    fontSize: 16,
    color: '#4ade80',
    fontWeight: '600',
  },
  buttonPressed: {
    opacity: 0.7,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#ef4444',
    textAlign: 'center',
    marginBottom: 24,
    fontWeight: '500',
  },
  retryButton: {
    backgroundColor: 'rgba(74, 222, 128, 0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(74, 222, 128, 0.3)',
  },
  retryButtonText: {
    color: '#4ade80',
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  heroCard: {
    borderRadius: 24,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    position: 'relative',
  },
  logoContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  logo: {
    width: 64,
    height: 64,
  },
  name: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 6,
    textAlign: 'center',
  },
  symbol: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '600',
    marginBottom: 20,
  },
  price: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  changeBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  badgePositive: {
    backgroundColor: 'rgba(16, 185, 129, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.4)',
  },
  badgeNegative: {
    backgroundColor: 'rgba(239, 68, 68, 0.25)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
  },
  changeText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  shine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 12,
    paddingLeft: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    marginHorizontal: 4,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 8,
    fontWeight: '600',
  },
  statValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  athCard: {
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  athItem: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  athLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.6)',
    marginBottom: 8,
    fontWeight: '600',
  },
  athValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  athDate: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.4)',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 16,
  },
  footer: {
    marginTop: 16,
    marginBottom: 24,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.4)',
    fontSize: 12,
    fontWeight: '500',
  },
});
