import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';
import { radius, spacing, typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';

interface RetryButtonProps {
  onPress: () => void;
  label?: string;
  loading?: boolean;
}

export const RetryButton = React.memo(function RetryButton({
  onPress,
  label = 'Retry',
  loading = false,
}: RetryButtonProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      disabled={loading}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: colors.primary,
          opacity: pressed || loading ? 0.7 : 1,
        },
      ]}>
      {loading ? (
        <ActivityIndicator color="#FFFFFF" size="small" />
      ) : (
        <Text style={styles.label}>{label}</Text>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm + 2,
    borderRadius: radius.md,
    minWidth: 88,
    alignItems: 'center',
  },
  label: {
    ...typography.bodyMedium,
    color: '#FFFFFF',
  },
});
