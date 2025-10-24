// Modern Design System & Theme Configuration

export const colors = {
  // Primary Colors - Modern Purple-Blue Gradient Theme
  primary: '#6C5CE7',
  primaryDark: '#5F3DC4',
  primaryLight: '#A29BFE',
  
  // Secondary Colors
  secondary: '#FF6B9D',
  secondaryDark: '#E84393',
  secondaryLight: '#FD79A8',
  
  // Accent Colors
  accent: '#00CEC9',
  accentDark: '#00B8A9',
  accentLight: '#81ECEC',
  
  // Neutral Colors
  background: '#F8F9FE',
  surface: '#FFFFFF',
  surfaceLight: '#F5F6FA',
  
  // Text Colors
  textPrimary: '#2D3436',
  textSecondary: '#636E72',
  textLight: '#B2BEC3',
  textWhite: '#FFFFFF',
  
  // Status Colors
  success: '#00B894',
  successLight: '#55EFC4',
  error: '#FF6B6B',
  errorLight: '#FF7675',
  warning: '#FDCB6E',
  info: '#74B9FF',
  
  // UI Elements
  border: '#E8ECF1',
  borderLight: '#F0F3F7',
  shadow: '#000000',
  overlay: 'rgba(45, 52, 54, 0.7)',
  cardShadow: 'rgba(108, 92, 231, 0.12)',
};

export const gradients = {
  primary: ['#6C5CE7', '#A29BFE'],
  secondary: ['#FF6B9D', '#FD79A8'],
  accent: ['#00CEC9', '#81ECEC'],
  dark: ['#2D3436', '#636E72'],
  light: ['#F8F9FE', '#FFFFFF'],
  premium: ['#6C5CE7', '#FF6B9D'],
  sunset: ['#FF6B9D', '#FDCB6E'],
  ocean: ['#00CEC9', '#74B9FF'],
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
};

export const borderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  round: 9999,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold',
    lineHeight: 40,
  },
  h2: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 36,
  },
  h3: {
    fontSize: 24,
    fontWeight: 'bold',
    lineHeight: 32,
  },
  h4: {
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
  },
  bodyMedium: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 24,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
  },
  captionBold: {
    fontSize: 12,
    fontWeight: '600',
    lineHeight: 16,
  },
};

export const shadows = {
  small: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 8,
  },
  premium: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
};

export default {
  colors,
  gradients,
  spacing,
  borderRadius,
  typography,
  shadows,
};

