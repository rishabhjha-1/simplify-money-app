export const colors = {
  light: {
    background: '#F4F6F9',
    surface: '#FFFFFF',
    surfaceElevated: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
    border: '#E2E8F0',
    primary: '#0EA5E9',
    primaryMuted: '#E0F2FE',
    positive: '#10B981',
    positiveBg: '#D1FAE5',
    negative: '#EF4444',
    negativeBg: '#FEE2E2',
    accent: '#F59E0B',
    shimmer: '#E2E8F0',
    shimmerHighlight: '#F8FAFC',
    shadow: 'rgba(15, 23, 42, 0.08)',
    header: '#0F172A',
    cardGradientStart: '#FFFFFF',
    cardGradientEnd: '#F8FAFC',
  },
  dark: {
    background: '#0B1220',
    surface: '#111827',
    surfaceElevated: '#1F2937',
    text: '#F8FAFC',
    textSecondary: '#94A3B8',
    textMuted: '#64748B',
    border: '#1F2937',
    primary: '#38BDF8',
    primaryMuted: '#0C4A6E',
    positive: '#34D399',
    positiveBg: '#064E3B',
    negative: '#F87171',
    negativeBg: '#7F1D1D',
    accent: '#FBBF24',
    shimmer: '#1F2937',
    shimmerHighlight: '#374151',
    shadow: 'rgba(0, 0, 0, 0.4)',
    header: '#F8FAFC',
    cardGradientStart: '#1F2937',
    cardGradientEnd: '#111827',
  },
} as const;

export type ThemeMode = 'light' | 'dark';
export type ThemeColors = (typeof colors)[ThemeMode];

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const typography = {
  hero: { fontSize: 36, fontWeight: '700' as const, letterSpacing: -0.5 },
  h1: { fontSize: 28, fontWeight: '700' as const },
  h2: { fontSize: 22, fontWeight: '600' as const },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  bodyMedium: { fontSize: 16, fontWeight: '500' as const },
  caption: { fontSize: 13, fontWeight: '400' as const },
  small: { fontSize: 12, fontWeight: '500' as const },
  price: { fontSize: 24, fontWeight: '700' as const, fontVariant: ['tabular-nums'] as const },
};
