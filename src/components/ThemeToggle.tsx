import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { radius } from '../constants/theme';
import { useTheme } from '../hooks/useTheme';

export const ThemeToggle = React.memo(function ThemeToggle() {
  const { mode, colors, toggleTheme } = useTheme();

  return (
    <Pressable
      onPress={toggleTheme}
      style={[styles.button, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}>
      <Text style={{ fontSize: 18 }}>{mode === 'dark' ? '☀️' : '🌙'}</Text>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
