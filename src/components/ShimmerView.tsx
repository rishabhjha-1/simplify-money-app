import React, { useEffect } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '../hooks/useTheme';

interface ShimmerViewProps {
  width: number | `${number}%`;
  height: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export const ShimmerView = React.memo(function ShimmerView({
  width,
  height,
  borderRadius = 8,
  style,
}: ShimmerViewProps) {
  const { colors } = useTheme();
  const translateX = useSharedValue(-120);

  useEffect(() => {
    translateX.value = withRepeat(
      withTiming(220, { duration: 1200, easing: Easing.linear }),
      -1,
      false,
    );
  }, [translateX]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      style={[
        styles.container,
        {
          width,
          height,
          borderRadius,
          backgroundColor: colors.shimmer,
          overflow: 'hidden',
        },
        style,
      ]}>
      <Animated.View
        style={[
          styles.shimmer,
          { backgroundColor: colors.shimmerHighlight },
          shimmerStyle,
        ]}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  shimmer: {
    width: 80,
    height: '100%',
    opacity: 0.6,
  },
});
