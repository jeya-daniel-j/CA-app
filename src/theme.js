// Neumorphism Design System for Car Rental App

export const COLORS = {
  background: '#E8ECF1',
  surface: '#E8ECF1',
  shadowDark: '#B8BEC7',
  shadowLight: '#FFFFFF',
  primary: '#6C63FF',
  primaryDark: '#5A52D5',
  accent: '#FF6B6B',
  textPrimary: '#2D3436',
  textSecondary: '#636E72',
  textMuted: '#B2BEC3',
  white: '#FFFFFF',
  cardBg: '#E8ECF1',
  star: '#F9CA24',
  categoryBg: '#DFE6ED',
  success: '#00B894',
};

export const SHADOWS = {
  outerLight: {
    shadowColor: COLORS.shadowLight,
    shadowOffset: { width: -6, height: -6 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  outerDark: {
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 6, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  outerSmallLight: {
    shadowColor: COLORS.shadowLight,
    shadowOffset: { width: -3, height: -3 },
    shadowOpacity: 0.7,
    shadowRadius: 3,
  },
  outerSmallDark: {
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 3,
  },
  pressed: {
    shadowColor: COLORS.shadowDark,
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
  },
};

export const SIZES = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  radius: 16,
  radiusLg: 24,
  radiusXl: 32,
  radiusFull: 999,
};

export const FONTS = {
  h1: { fontSize: 28, fontWeight: '700', color: COLORS.textPrimary },
  h2: { fontSize: 22, fontWeight: '700', color: COLORS.textPrimary },
  h3: { fontSize: 18, fontWeight: '600', color: COLORS.textPrimary },
  body: { fontSize: 15, fontWeight: '400', color: COLORS.textSecondary },
  caption: { fontSize: 12, fontWeight: '400', color: COLORS.textMuted },
  button: { fontSize: 16, fontWeight: '600', color: COLORS.white },
};
