const tokens = {
  // ─────────────────────────────────────────
  // COLORS
  // ─────────────────────────────────────────

  colors: {
    // White
    white: '#FFFFFF',

    // Gray
    gray: {
      50: '#F9FAFB',
      100: '#F3F4F6',
      200: '#E5E7EB',
      300: '#D1D5DB',
      400: '#9CA3AF',
      500: '#6B7280',
      600: '#4B5563',
      700: '#374151',
      800: '#1F2937',
      900: '#111827',
    },

    // Primary (Pink)
    primary: {
      50: '#FEF1F7',
      100: '#FDE4EF',
      200: '#FBC9DF',
      300: '#F9AECF',
      400: '#F65CA1',
      500: '#F4368D',
      600: '#F70F79', // Brand primary
      700: '#C70C61',
      800: '#97094A',
      900: '#670632',
    },

    // Green
    green: {
      50: '#ECFDF5',
      100: '#D1FAE5',
      200: '#A7F3D0',
      300: '#6EE7B7',
      400: '#34D399',
      500: '#10B981',
      600: '#059669',
      700: '#047857',
    },

    // Red
    red: {
      50: '#FEF2F2',
      100: '#FEE2E2',
      200: '#FECACA',
      300: '#FCA5A5',
      400: '#F87171',
      500: '#EF4444',
      600: '#DC2626',
      700: '#B91C1C',
    },

    // Yellow
    yellow: {
      50: '#FFFBEB',
      100: '#FEF3C7',
      200: '#FDE68A',
      300: '#FCD34D',
      400: '#FBBF24',
      500: '#F59E0B',
      600: '#D97706',
      700: '#B45309',
    },

    // Blue
    blue: {
      50: '#EFF6FF',
      100: '#DBEAFE',
      200: '#BFDBFE',
      300: '#93C5FD',
      400: '#60A5FA',
      500: '#3B82F6',
      600: '#2563EB',
      700: '#1D4ED8',
    },
  },

  // ─────────────────────────────────────────
  // TYPOGRAPHY
  // Font: Outfit (Google Fonts)
  // ─────────────────────────────────────────

  fonts: {
    regular: 'Outfit-Regular',
    medium: 'Outfit-Medium',
    semiBold: 'Outfit-SemiBold',
    bold: 'Outfit-Bold',
  },

  fontSizes: {
    // Display
    display: 32,

    // Headings
    h1: 28,
    h2: 24,
    h3: 20,

    // Body
    bodyL: 18,
    bodyM: 16,
    bodyS: 14,

    // Caption & Small
    caption: 12,
    small: 10,
  },

  lineHeights: {
    // Display
    display: 40,

    // Headings
    h1: 36,
    h2: 32,
    h3: 28,

    // Body
    bodyL: 24,
    bodyM: 24,
    bodyS: 20,

    // Caption & Small
    caption: 16,
    small: 14,
  },

  fontWeights: {
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },

  // ─────────────────────────────────────────
  // SPACING
  // Base unit: 4px
  // ─────────────────────────────────────────

  spacing: {
    0: 0,
    1: 4,
    2: 8,
    3: 12,
    4: 16,
    5: 20,
    6: 24,
    7: 28,
    8: 32,
    9: 36,
    10: 40,
    12: 48,
    14: 56,
    16: 64,
  },

  // ─────────────────────────────────────────
  // BORDER RADIUS
  // ─────────────────────────────────────────

  radii: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    full: 9999,
  },

  // ─────────────────────────────────────────
  // SHADOWS (iOS + Android compatible)
  // ─────────────────────────────────────────

  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.12,
      shadowRadius: 16,
      elevation: 6,
    },
  },
};

export default tokens;
