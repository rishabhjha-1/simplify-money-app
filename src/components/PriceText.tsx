import React from 'react';
import { StyleSheet, Text, type TextStyle } from 'react-native';
import { typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import { formatCurrency } from '../utils/formatters';

interface PriceTextProps {
  value: number;
  currency?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  style?: TextStyle;
}

const sizeStyles = {
  sm: { fontSize: 16, fontWeight: '600' as const },
  md: typography.price,
  lg: { fontSize: 32, fontWeight: '700' as const },
  hero: typography.hero,
};

export const PriceText = React.memo(function PriceText({
  value,
  currency = 'USD',
  size = 'md',
  style,
}: PriceTextProps) {
  const { colors } = useTheme();

  return (
    <Text
      style={[
        styles.base,
        sizeStyles[size],
        { color: colors.text },
        style,
      ]}>
      {formatCurrency(value, currency)}
    </Text>
  );
});

const styles = StyleSheet.create({
  base: {
    fontVariant: ['tabular-nums'],
  },
});
