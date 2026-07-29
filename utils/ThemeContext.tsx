import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as SecureStore from 'expo-secure-store';

// ── Palette ──────────────────────────────────────────────────────────────────

export const LIGHT = {
  bg:          '#F8FAFC',
  surface:     '#FFFFFF',
  surface2:    '#F1F5F9',
  border:      '#E2E8F0',
  text:        '#1A202C',
  textSecond:  '#64748B',
  textMuted:   '#94A3B8',
  iconBg:      '#EFF6FF',
  dangerBg:    '#FEE2E2',
  divider:     '#F1F5F9',
  searchBg:    '#F1F5F9',
  cardBorder:  '#E2E8F0',
  placeholder: '#94A3B8',
  inputBorder: '#E2E8F0',
};

export const DARK = {
  bg:          '#0F172A',
  surface:     '#1E293B',
  surface2:    '#263347',
  border:      '#334155',
  text:        '#F1F5F9',
  textSecond:  '#94A3B8',
  textMuted:   '#64748B',
  iconBg:      '#1E3A5F',
  dangerBg:    '#3B1219',
  divider:     '#1E293B',
  searchBg:    '#1E293B',
  cardBorder:  '#334155',
  placeholder: '#64748B',
  inputBorder: '#334155',
};

// ── Context ───────────────────────────────────────────────────────────────────

type Palette = typeof LIGHT;

type ThemeContextType = {
  isDark: boolean;
  toggleTheme: () => void;
  colors: Palette;
};

const STORE_KEY = 'app_theme';

const ThemeContext = createContext<ThemeContextType>({
  isDark: false,
  toggleTheme: () => {},
  colors: LIGHT,
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Load persisted preference on mount
  useEffect(() => {
    SecureStore.getItemAsync(STORE_KEY)
      .then((val) => {
        if (val === 'dark') setIsDark(true);
      })
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      SecureStore.setItemAsync(STORE_KEY, next ? 'dark' : 'light').catch(() => {});
      return next;
    });
  }, []);

  const colors = isDark ? DARK : LIGHT;

  // Don't render until the stored preference is known (avoids flash)
  if (!loaded) return null;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
