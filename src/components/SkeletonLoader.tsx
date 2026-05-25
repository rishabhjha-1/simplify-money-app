import React from 'react';
import { StyleSheet, View } from 'react-native';
import { radius, spacing } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import { ShimmerView } from './ShimmerView';

interface SkeletonLoaderProps {
  variant?: 'card' | 'detail' | 'row';
}

export const SkeletonLoader = React.memo(function SkeletonLoader({
  variant = 'card',
}: SkeletonLoaderProps) {
  const { colors } = useTheme();

  if (variant === 'detail') {
    return (
      <View style={[styles.detail, { backgroundColor: colors.surface }]}>
        <ShimmerView width="60%" height={36} borderRadius={radius.sm} />
        <ShimmerView width="40%" height={20} borderRadius={radius.sm} />
        <View style={styles.detailGrid}>
          {Array.from({ length: 4 }).map((_, i) => (
            <ShimmerView key={i} width="100%" height={56} borderRadius={radius.md} />
          ))}
        </View>
      </View>
    );
  }

  if (variant === 'row') {
    return <ShimmerView width="100%" height={18} borderRadius={radius.sm} />;
  }

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={styles.cardHeader}>
        <ShimmerView width={100} height={20} />
        <ShimmerView width={48} height={20} />
      </View>
      <ShimmerView width="70%" height={32} />
      <View style={styles.cardFooter}>
        <ShimmerView width={80} height={14} />
        <ShimmerView width={100} height={14} />
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    gap: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detail: {
    padding: spacing.lg,
    gap: spacing.lg,
    borderRadius: radius.lg,
  },
  detailGrid: {
    gap: spacing.md,
  },
});
