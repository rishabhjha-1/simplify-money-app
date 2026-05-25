import React, { useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { getMetalConfig } from '../constants/metals';
import { radius, spacing, typography } from '../constants/theme';
import { useMetalPrice } from '../hooks/useMetalPrice';
import { useTheme } from '../hooks/useTheme';
import type { MetalId } from '../types/metal.types';
import { formatRelativeTime } from '../utils/dateUtils';
import { ErrorView } from './ErrorView';
import { PriceText } from './PriceText';
import { SkeletonLoader } from './SkeletonLoader';
import { TrendIndicator } from './TrendIndicator';

interface MetalCardProps {
  metal: MetalId;
  onPress: (metal: MetalId) => void;
}

export const MetalCard = React.memo(function MetalCard({
  metal,
  onPress,
}: MetalCardProps) {
  const config = getMetalConfig(metal);
  const { colors } = useTheme();
  const { data, isLoading, isError, isFetching, errorMessage, refetch } =
    useMetalPrice(metal);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(() => {
    scale.value = withSpring(0.98, { damping: 15 });
  }, [scale]);

  const handlePressOut = useCallback(() => {
    scale.value = withSpring(1, { damping: 15 });
  }, [scale]);

  const handlePress = useCallback(() => {
    if (data) onPress(metal);
  }, [data, metal, onPress]);

  if (isLoading) {
    return <SkeletonLoader variant="card" />;
  }

  if (isError || !data) {
    return (
      <View
        style={[
          styles.card,
          styles.errorCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}>
        <Text style={[styles.metalName, { color: colors.text }]}>{config.name}</Text>
        <ErrorView
          compact
          message={errorMessage ?? `Failed to fetch ${config.name} prices`}
          onRetry={() => refetch()}
          retrying={isFetching}
        />
      </View>
    );
  }

  return (
    <Animated.View entering={FadeIn.duration(300)} style={animatedStyle}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={({ pressed }) => [
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            shadowColor: colors.shadow,
            opacity: pressed ? 0.95 : 1,
          },
        ]}>
        <View style={styles.header}>
          <View>
            <Text style={[styles.metalName, { color: colors.text }]}>{data.name}</Text>
            <Text style={[styles.symbol, { color: colors.textMuted }]}>
              {data.symbol} · {data.currency}
            </Text>
          </View>
          <TrendIndicator changePercent={data.changePercent} compact />
        </View>

        <PriceText value={data.price} currency={data.currency} size="md" />

        <View style={styles.footer}>
          <Text style={[styles.updated, { color: colors.textSecondary }]}>
            Updated {formatRelativeTime(data.lastUpdated)}
          </Text>
          {isFetching ? (
            <Text style={[styles.live, { color: colors.primary }]}>Refreshing…</Text>
          ) : (
            <Text style={[styles.live, { color: colors.positive }]}>● Live</Text>
          )}
        </View>
      </Pressable>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    gap: spacing.md,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 3,
  },
  errorCard: {
    minHeight: 140,
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  metalName: {
    ...typography.h3,
  },
  symbol: {
    ...typography.caption,
    marginTop: 2,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  updated: {
    ...typography.caption,
  },
  live: {
    ...typography.small,
  },
});
