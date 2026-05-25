import { colors, type ThemeColors, type ThemeMode } from '../constants/theme';
import { useThemeStore } from '../store/themeStore';

export const useTheme = (): { mode: ThemeMode; colors: ThemeColors; toggleTheme: () => void } => {
  const mode = useThemeStore(s => s.mode);
  const toggleTheme = useThemeStore(s => s.toggleTheme);
  return { mode, colors: colors[mode], toggleTheme };
};
