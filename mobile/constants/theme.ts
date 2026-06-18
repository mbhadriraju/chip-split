export const theme = {
  colors: {
    surface: '#F7F7F8',
    white: '#FFFFFF',
    text: '#111111',
    textSecondary: '#6B7280',
    accent: '#E4002B',
    border: '#E5E5E7',
    grid: '#D1D1D6',
    success: '#002FA7',
    warning: '#FF4F00',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  typography: {
    fontRegular: 'Inter_400Regular',
    fontMedium: 'Inter_500Medium',
    fontSemibold: 'Inter_600SemiBold',
    fontBold: 'Inter_700Bold',
    display: {
      fontFamily: 'Inter_700Bold',
      fontSize: 56,
      fontWeight: '700' as const,
      letterSpacing: -2,
      lineHeight: 56,
    },
    title: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 28,
      fontWeight: '600' as const,
      letterSpacing: -0.5,
      lineHeight: 34,
    },
    headline: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 20,
      fontWeight: '600' as const,
      letterSpacing: -0.3,
      lineHeight: 26,
    },
    body: {
      fontFamily: 'Inter_400Regular',
      fontSize: 16,
      fontWeight: '400' as const,
      lineHeight: 24,
    },
    caption: {
      fontFamily: 'Inter_500Medium',
      fontSize: 13,
      fontWeight: '500' as const,
      letterSpacing: 0.5,
      lineHeight: 18,
    },
    mono: {
      fontFamily: 'Inter_500Medium',
      fontSize: 14,
      fontWeight: '500' as const,
      letterSpacing: 1,
      lineHeight: 20,
    },
  },
  radius: {
    none: 0,
    sm: 2,
  },
};

export type Theme = typeof theme;
