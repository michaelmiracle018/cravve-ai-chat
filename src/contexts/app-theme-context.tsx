import React, { createContext, useCallback, useContext, useMemo } from 'react';
import { Uniwind, UniwindConfig, useUniwind } from 'uniwind';

// 1. Grab whatever Uniwind's generated file currently supports
type AutomaticallyGeneratedThemes = UniwindConfig['themes'][number];

// 2. Explicitly append your custom local themes so TypeScript never complains
type ThemeName =
  | AutomaticallyGeneratedThemes
  | 'amber-light'
  | 'amber-dark'
  | 'coral-light'
  | 'coral-dark';

interface AppThemeContextType {
  currentTheme: string;
  isLight: boolean;
  isDark: boolean;
  setTheme: (theme: ThemeName) => void;
  toggleTheme: () => void;
}

const AppThemeContext = createContext<AppThemeContextType | undefined>(undefined);

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useUniwind();

  const isLight = useMemo(() => {
    return theme === 'light' || theme.endsWith('-light');
  }, [theme]);

  const isDark = useMemo(() => {
    return theme === 'dark' || theme.endsWith('-dark');
  }, [theme]);

  const setTheme = useCallback((newTheme: ThemeName) => {
    // Force-casting to the internal library type parameter to keep it quiet
    Uniwind.setTheme(newTheme as AutomaticallyGeneratedThemes);
  }, []);

  const toggleTheme = useCallback(() => {
    if (theme === 'light') {
      Uniwind.setTheme('dark');
    } else if (theme === 'dark') {
      Uniwind.setTheme('light');
    } else if (theme.endsWith('-light')) {
      const base = theme.replace('-light', '');
      Uniwind.setTheme(`${base}-dark` as AutomaticallyGeneratedThemes);
    } else if (theme.endsWith('-dark')) {
      const base = theme.replace('-dark', '');
      Uniwind.setTheme(`${base}-light` as AutomaticallyGeneratedThemes);
    }
  }, [theme]);

  const value = useMemo(
    () => ({
      currentTheme: theme,
      isLight,
      isDark,
      setTheme,
      toggleTheme,
    }),
    [theme, isLight, isDark, setTheme, toggleTheme],
  );

  return <AppThemeContext.Provider value={value}>{children}</AppThemeContext.Provider>;
};

export const useAppTheme = () => {
  const context = useContext(AppThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within AppThemeProvider');
  }
  return context;
};
