import React, { useCallback } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MetalCard } from '../components/MetalCard';
import { OfflineBanner } from '../components/OfflineBanner';
import { ThemeToggle } from '../components/ThemeToggle';
import { API_CONFIG } from '../constants/api';
import { METAL_IDS } from '../constants/metals';
import { spacing, typography } from '../constants/theme';
import { useRefreshPrices } from '../hooks/useRefreshPrices';
import { useTheme } from '../hooks/useTheme';
import type { HomeScreenProps } from '../types/navigation.types';
import type { MetalId } from '../types/metal.types';

export const HomeScreen = ({ navigation }: HomeScreenProps) => {
  const { colors } = useTheme();
  const { refreshAll, isRefreshing } = useRefreshPrices();

  const handleMetalPress = useCallback(
    (metal: MetalId) => {
      navigation.navigate('MetalDetails', { metal });
    },
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: MetalId }) => (
      <MetalCard metal={item} onPress={handleMetalPress} />
    ),
    [handleMetalPress],
  );

  const keyExtractor = useCallback((item: MetalId) => item, []);

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top', 'left', 'right']}>
      <OfflineBanner />
      <View style={styles.header}>
        <View>
          <Text style={[styles.title, { color: colors.text }]}>Metal Prices</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            {API_CONFIG.useMockApi
              ? 'Simulated prices · Auto-refresh 30s'
              : 'LBMA spot prices · Auto-refresh 15m'}
          </Text>
        </View>
        <ThemeToggle />
      </View>

      <FlatList
        data={METAL_IDS}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refreshAll}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListFooterComponent={
          !API_CONFIG.useMockApi ? (
            <Text style={[styles.attribution, { color: colors.textMuted }]}>
              {API_CONFIG.attribution}
            </Text>
          ) : null
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
  },
  subtitle: {
    ...typography.caption,
    marginTop: spacing.xs,
  },
  list: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  attribution: {
    ...typography.caption,
    textAlign: 'center',
    marginTop: spacing.lg,
    paddingBottom: spacing.md,
  },
});
