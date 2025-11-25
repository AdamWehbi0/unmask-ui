export const COLORS = {
  primary: '#FF6B6B',
  secondary: '#FF8E8E',
  success: '#51CF66',
  warning: '#FFD93D',
  danger: '#FF6B6B',
  dark: '#2D3436',
  gray: '#636E72',
  lightGray: '#DFE6E9',
  white: '#FFFFFF',
  background: '#F5F6FA',
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 16,
  xl: 24,
  full: 999,
};

export const TYPOGRAPHY = {
  h1: { fontSize: 32, fontWeight: '700' as const },
  h2: { fontSize: 24, fontWeight: '700' as const },
  h3: { fontSize: 20, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  small: { fontSize: 14, fontWeight: '400' as const },
  tiny: { fontSize: 12, fontWeight: '400' as const },
};

export const API_BASE_URL = 'http://192.168.1.171:8000';

export const REGEX = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
};

export const GENDER_OPTIONS = [
  { label: 'Male', value: 'M' },
  { label: 'Female', value: 'F' },
  { label: 'Non-Binary', value: 'NB' },
];

export const INTEREST_OPTIONS = [
  'Hiking',
  'Reading',
  'Music',
  'Art',
  'Sports',
  'Travel',
  'Cooking',
  'Gaming',
  'Fitness',
  'Movies',
  'Photography',
  'Writing',
];
