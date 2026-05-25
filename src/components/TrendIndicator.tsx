import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import { formatPercent } from '../utils/formatters';

interface TrendIndicatorProps {
  changePercent: number;
  compact?: boolean;
}

export const TrendIndicator = React.memo(function TrendIndicator({
  changePercent,
  compact = false,
}: TrendIndicatorProps) {
  const { colors } = useTheme();
  const isPositive = changePercent >= 0;
  const color = isPositive ? colors.positive : colors.negative;
  const arrow = isPositive ? '▲' : '▼';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isPositive ? colors.positiveBg : colors.negativeBg,
        },
        compact && styles.compact,
      ]}>
      <Text style={[styles.arrow, { color }]}>{arrow}</Text>
      <Text style={[styles.text, { color }, compact && styles.compactText]}>
        {formatPercent(changePercent)}
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  compact: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  arrow: {
    fontSize: 10,
    fontWeight: '700',
  },
  text: {
    ...typography.small,
  },
  compactText: {
    fontSize: 11,
  },
});
