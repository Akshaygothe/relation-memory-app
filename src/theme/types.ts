export type ThemeMode = 'light' | 'dark';

export type Theme = {
  mode: ThemeMode;
  colors: {
    background: string;
    surface: string;
    primaryText: string;
    secondaryText: string;
    border: string;
    accent: string;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    title: {
      fontSize: number;
      fontWeight: '400' | '500' | '600' | '700';
      lineHeight: number;
    };
    body: {
      fontSize: number;
      fontWeight: '400' | '500';
      lineHeight: number;
    };
    caption: {
      fontSize: number;
      fontWeight: '400';
      lineHeight: number;
    };
  };
};
