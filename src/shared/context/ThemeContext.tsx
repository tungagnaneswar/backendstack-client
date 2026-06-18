'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
});

/**
 * ThemeProvider — manages light/dark mode for the entire application.
 *
 * Priority order (highest → lowest):
 *  1. User's explicit choice (saved in localStorage)
 *  2. System preference (prefers-color-scheme)
 *  3. Default: dark
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // On mount: resolve initial theme
    const stored = localStorage.getItem('gnanadhan-theme') as Theme | null;
    if (stored === 'light' || stored === 'dark') {
      // User has an explicit saved preference
      setTheme(stored);
    } else {
      // No saved preference → check system preference, fallback to dark
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      // Default is dark; only switch to light if system says light
      // But per product requirement: default is dark regardless of system pref.
      // System pref is only used on very first ever visit (no localStorage).
      setTheme(prefersDark ? 'dark' : 'light');
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('gnanadhan-theme', theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
