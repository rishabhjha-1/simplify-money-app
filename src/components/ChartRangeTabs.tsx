import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { radius, spacing, typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import type { ChartRange } from '../types/metal.types';

const RANGES: ChartRange[] = ['1D', '1W', '1M'];

interface ChartRangeTabsProps {
  selected: ChartRange;
  onSelect: (range: ChartRange) => void;
}

export const ChartRangeTabs = React.memo(function ChartRangeTabs({
  selected,
  onSelect,
}: ChartRangeTabsProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.surfaceElevated }]}>
      {RANGES.map(range => {
        const active = range === selected;
        return (
          <Pressable
            key={range}
            onPress={() => onSelect(range)}
            style={[
              styles.tab,
              active && { backgroundColor: colors.primary },
            ]}>
            <Text
              style={[
                styles.label,
                { color: active ? '#FFFFFF' : colors.textSecondary },
              ]}>
              {range}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: radius.md,
    padding: 4,
    gap: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    alignItems: 'center',
  },
  label: {
    ...typography.small,
  },
});
