import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { radius, spacing, typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import type { MarketStatus } from '../types/metal.types';

const STATUS_LABELS: Record<MarketStatus, string> = {
  open: 'Market Open',
  closed: 'Market Closed',
  pre_market: 'Pre-Market',
  after_hours: 'After Hours',
};

interface MarketStatusBadgeProps {
  status: MarketStatus;
}

export const MarketStatusBadge = React.memo(function MarketStatusBadge({
  status,
}: MarketStatusBadgeProps) {
  const { colors } = useTheme();
  const isOpen = status === 'open' || status === 'pre_market';

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: isOpen ? colors.positiveBg : colors.negativeBg,
        },
      ]}>
      <View
        style={[
          styles.dot,
          { backgroundColor: isOpen ? colors.positive : colors.negative },
        ]}
      />
      <Text
        style={[
          styles.label,
          { color: isOpen ? colors.positive : colors.negative },
        ]}>
        {STATUS_LABELS[status]}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.xl,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  label: {
    ...typography.small,
  },
});
