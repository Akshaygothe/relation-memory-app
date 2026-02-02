import { spacing } from './spacing';
import { typography } from './typography';
import { Theme } from './types';

export const lightTheme: Theme = {
  mode: 'light' as const,
  colors: {
    background: '#F8FAFC',
    surface: '#FFFFFF',
    primaryText: '#0F172A',
    secondaryText: '#475569',
    border: '#E2E8F0',
    accent: '#2563EB',
  },
  spacing,
  typography,
};
