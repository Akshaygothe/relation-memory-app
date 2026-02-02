import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';
import { lightTheme } from './lightTheme';
import { darkTheme } from './darkTheme';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme } from './types';

type ThemePreference = 'light' | 'dark' | 'system';

type ThemeContextType = {
  theme: Theme;
  mode: ThemePreference;
  setMode: (mode: ThemePreference) => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemePreference>('system');

  useEffect(() => {
    AsyncStorage.getItem('themeMode').then(saved => {
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        setMode(saved);
      }
    });
  }, []);

  const setThemeMode = (newMode: ThemePreference) => {
    setMode(newMode);
    AsyncStorage.setItem('themeMode', newMode);
  };

  const resolvedTheme: Theme =
    mode === 'system'
      ? systemScheme === 'dark'
        ? darkTheme
        : lightTheme
      : mode === 'dark'
        ? darkTheme
        : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme: resolvedTheme, mode, setMode: setThemeMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside ThemeProvider');
  return context;
};
