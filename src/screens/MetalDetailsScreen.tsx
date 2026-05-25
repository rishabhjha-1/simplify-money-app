import React, { useCallback, useState } from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedPrice } from '../components/AnimatedPrice';
import { ChartRangeTabs } from '../components/ChartRangeTabs';
import { DetailRow } from '../components/DetailRow';
import { ErrorView } from '../components/ErrorView';
import { Header } from '../components/Header';
import { MarketStatusBadge } from '../components/MarketStatusBadge';
import { PriceChart } from '../components/PriceChart';
import { SkeletonLoader } from '../components/SkeletonLoader';
import { TrendIndicator } from '../components/TrendIndicator';
import { getMetalConfig } from '../constants/metals';
import { radius, spacing, typography } from '../constants/theme';
import { useMetalDetails, useMetalHistory } from '../hooks/useMetalDetails';
import { useRefreshPrices } from '../hooks/useRefreshPrices';
import { useTheme } from '../hooks/useTheme';
import type { ChartRange } from '../types/metal.types';
import type { MetalDetailsScreenProps } from '../types/navigation.types';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { formatDate, formatTime } from '../utils/dateUtils';

export const MetalDetailsScreen = ({
  navigation,
  route,
}: MetalDetailsScreenProps) => {
  const { metal } = route.params;
  const config = getMetalConfig(metal);
  const { colors } = useTheme();
  const [chartRange, setChartRange] = useState<ChartRange>('1D');

  const {
    data,
    isLoading,
    isError,
    isFetching,
    errorMessage,
    refetch,
  } = useMetalDetails(metal);

  const { data: history } = useMetalHistory(metal, chartRange);
  const { refreshMetal } = useRefreshPrices();

  const handleRefresh = useCallback(async () => {
    await refreshMetal(metal);
    await refetch();
  }, [metal, refreshMetal, refetch]);

  if (isLoading) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <Header title={config.name} onBack={() => navigation.goBack()} />
        <View style={styles.loading}>
          <SkeletonLoader variant="detail" />
        </View>
      </SafeAreaView>
    );
  }

  if (isError || !data) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <Header title={config.name} onBack={() => navigation.goBack()} />
        <View style={styles.errorContainer}>
          <ErrorView
            message={errorMessage ?? `Failed to fetch ${config.name} details`}
            onRetry={() => refetch()}
            retrying={isFetching}
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <View style={[styles.stickyHeader, { backgroundColor: colors.background }]}>
        <Header
          title={data.name}
          subtitle={`${data.symbol} · ${data.currency}`}
          onBack={() => navigation.goBack()}
          rightAction={<MarketStatusBadge status={data.marketStatus} />}
        />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isFetching && !isLoading}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }>
        <Animated.View entering={FadeInDown.duration(400)} style={styles.hero}>
          <AnimatedPrice value={data.price} currency={data.currency} size="hero" />
          <View style={styles.heroMeta}>
            <TrendIndicator changePercent={data.changePercent} />
            <Text style={[styles.changeAmount, { color: colors.textSecondary }]}>
              {formatPercent(data.changePercent)} ({formatCurrency(data.changeAmount, data.currency)})
            </Text>
          </View>
          <Text style={[styles.timestamp, { color: colors.textMuted }]}>
            Last updated {formatTime(data.lastUpdated)} · {formatDate(data.lastUpdated)}
          </Text>
        </Animated.View>

        <View style={[styles.section, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Today&apos;s Session</Text>
          <DetailRow label="Previous Close" value={formatCurrency(data.previousClose, data.currency)} />
          <DetailRow label="Previous Open" value={formatCurrency(data.previousOpen, data.currency)} />
          <DetailRow label="Today's High" value={formatCurrency(data.todayHigh, data.currency)} />
          <DetailRow label="Today's Low" value={formatCurrency(data.todayLow, data.currency)} />
          <DetailRow label="Current Date" value={data.currentDate} />
          <DetailRow label="Current Time" value={data.currentTime} />
          <DetailRow label="Currency" value={data.currency} />
        </View>

        <View style={styles.chartSection}>
          <View style={styles.chartHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Price History</Text>
            <ChartRangeTabs selected={chartRange} onSelect={setChartRange} />
          </View>
          {history?.points ? (
            <PriceChart points={history.points} currency={data.currency} />
          ) : (
            <SkeletonLoader variant="detail" />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  stickyHeader: {
    zIndex: 10,
  },
  scroll: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
  },
  hero: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    gap: spacing.md,
  },
  heroMeta: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  changeAmount: {
    ...typography.caption,
  },
  timestamp: {
    ...typography.caption,
    textAlign: 'center',
  },
  section: {
    borderRadius: radius.lg,
    borderWidth: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.h3,
    marginBottom: spacing.sm,
  },
  chartSection: {
    gap: spacing.md,
    marginTop: spacing.sm,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  loading: {
    padding: spacing.lg,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
  },
});
