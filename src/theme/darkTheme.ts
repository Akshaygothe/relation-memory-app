import { spacing } from './spacing';
import { typography } from './typography';
import { Theme } from './types';

export const darkTheme: Theme = {
  mode: 'dark' as const,
  colors: {
    background: '#0F172A',
    surface: '#1E293B',
    primaryText: '#F8FAFC',
    secondaryText: '#94A3B8',
    border: '#334155',
    accent: '#38BDF8',
  },
  spacing,
  typography,
};
