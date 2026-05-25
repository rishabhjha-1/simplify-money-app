import React, { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import type { PriceHistoryPoint } from '../types/metal.types';
import { formatCurrency } from '../utils/formatters';

interface PriceChartProps {
  points: PriceHistoryPoint[];
  currency?: string;
}

export const PriceChart = React.memo(function PriceChart({
  points,
  currency = 'USD',
}: PriceChartProps) {
  const { colors } = useTheme();

  const { min, max, bars } = useMemo(() => {
    const prices = points.map(p => p.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const range = maxPrice - minPrice || 1;

    const normalized = points.map(p => ({
      ...p,
      heightPct: ((p.price - minPrice) / range) * 100,
    }));

    return { min: minPrice, max: maxPrice, bars: normalized };
  }, [points]);

  if (points.length === 0) {
    return null;
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.labels}>
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          High {formatCurrency(max, currency)}
        </Text>
        <Text style={[styles.label, { color: colors.textSecondary }]}>
          Low {formatCurrency(min, currency)}
        </Text>
      </View>
      <View style={styles.chart}>
        {bars.map((bar, index) => (
          <View key={`${bar.timestamp}-${index}`} style={styles.barWrapper}>
            <View
              style={[
                styles.bar,
                {
                  height: `${Math.max(bar.heightPct, 8)}%`,
                  backgroundColor: colors.primary,
                },
              ]}
            />
          </View>
        ))}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.lg,
    gap: spacing.md,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  label: {
    ...typography.caption,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 120,
    gap: 3,
  },
  barWrapper: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-end',
  },
  bar: {
    width: '100%',
    borderRadius: 4,
    minHeight: 4,
  },
});
