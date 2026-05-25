import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import { RetryButton } from './RetryButton';

interface ErrorViewProps {
  message: string;
  onRetry?: () => void;
  retrying?: boolean;
  compact?: boolean;
}

export const ErrorView = React.memo(function ErrorView({
  message,
  onRetry,
  retrying = false,
  compact = false,
}: ErrorViewProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, compact && styles.compact]}>
      <Text style={[styles.message, { color: colors.negative }]}>{message}</Text>
      {onRetry ? <RetryButton onPress={onRetry} loading={retrying} /> : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  compact: {
    paddingVertical: spacing.sm,
    alignItems: 'flex-start',
  },
  message: {
    ...typography.caption,
    textAlign: 'center',
  },
});
