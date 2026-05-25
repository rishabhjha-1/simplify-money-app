import React, { useEffect } from 'react';
import { StyleSheet, Text, type TextStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { typography } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';
import { formatCurrency } from '../utils/formatters';

interface AnimatedPriceProps {
  value: number;
  currency?: string;
  size?: 'md' | 'lg' | 'hero';
  style?: TextStyle;
}

const sizeMap = {
  md: typography.price,
  lg: { fontSize: 32, fontWeight: '700' as const },
  hero: typography.hero,
};

export const AnimatedPrice = React.memo(function AnimatedPrice({
  value,
  currency = 'USD',
  size = 'lg',
  style,
}: AnimatedPriceProps) {
  const { colors } = useTheme();
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSpring(1.04, { damping: 12 }, () => {
      scale.value = withSpring(1, { damping: 14 });
    });
  }, [value, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Text
        style={[
          styles.text,
          sizeMap[size],
          { color: colors.text },
          style,
        ]}>
        {formatCurrency(value, currency)}
      </Text>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  text: {
    fontVariant: ['tabular-nums'],
  },
});
