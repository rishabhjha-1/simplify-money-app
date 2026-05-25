import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { spacing, typography } from '../constants/theme';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../hooks/useTheme';

export const OfflineBanner = React.memo(function OfflineBanner() {
  const isOffline = useAppStore(s => s.isOffline);
  const { colors } = useTheme();

  if (!isOffline) return null;

  return (
    <View style={[styles.banner, { backgroundColor: colors.negativeBg }]}>
      <Text style={[styles.text, { color: colors.negative }]}>
        You are offline. Showing cached prices where available.
      </Text>
    </View>
  );
});

const styles = StyleSheet.create({
  banner: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
  },
  text: {
    ...typography.caption,
    textAlign: 'center',
  },
});
