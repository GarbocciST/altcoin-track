/**
 * Reusable price card component
 * Modern design with glassmorphism effects
 */

import React from 'react';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { PriceData } from '../types/crypto';
import { formatPrice, formatPercentChange } from '../utils/priceCalculations';
import { LinearGradient } from 'expo-linear-gradient';

interface PriceCardProps {
  data: PriceData;
}

export const PriceCard: React.FC<PriceCardProps> = ({ data }) => {
  const router = useRouter();
  const isPositive = data.changePercent24h >= 0;

  // Don't render if price is invalid
  if (!data.price || data.price === 0) {
    return null;
  }

  const handlePress = () => {
    router.push({
      pathname: '/details',
      params: { symbol: data.symbol }
    });
  };

  return (
    <Pressable 
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed
      ]}
      onPress={handlePress}
    >
      <LinearGradient
        colors={isPositive ? ['#1a2332', '#1a3332'] : ['#1a2332', '#331a1a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Logo */}
        {data.image && (
          <View style={styles.logoContainer}>
            <Image 
              source={{ uri: data.image }} 
              style={styles.logo}
              resizeMode="contain"
            />
          </View>
        )}

        {/* Symbol */}
        <Text style={styles.symbol}>{data.symbol}</Text>

        {/* Price */}
        <Text style={styles.price}>${formatPrice(data.price)}</Text>

        {/* Change Badge */}
        <View style={[styles.badge, isPositive ? styles.badgePositive : styles.badgeNegative]}>
          <Text style={styles.changeText}>
            {isPositive ? '↑' : '↓'} {formatPercentChange(data.changePercent24h)}
          </Text>
        </View>

        {/* Shine Effect */}
        <View style={styles.shine} />
      </LinearGradient>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '48%',
    marginBottom: 12,
  },
  card: {
    borderRadius: 20,
    padding: 16,
    minHeight: 180,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
    position: 'relative',
  },
  logoContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  logo: {
    width: 36,
    height: 36,
  },
  symbol: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  price: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginVertical: 8,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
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
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  shine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 20,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
});
