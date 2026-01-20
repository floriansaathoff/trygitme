"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type ThemeName = 'cyberpunk' | 'matrix' | 'tron' | 'blade' | 'modern' | 'chrome' | 'rgbBloom';

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'ctf-writeup-theme';

export const themeColors: Record<ThemeName, { primary: string; bg: string; accent: string; text: string; border: string; glow: string }> = {
  cyberpunk: {
    primary: '#ff00ff',
    bg: '#0a0a0f',
    accent: '#00ffff',
    text: '#ff00ff',
    border: '#ff00ff',
    glow: '0 0 10px #ff00ff, 0 0 20px #ff00ff'
  },
  matrix: {
    primary: '#00ff00',
    bg: '#000000',
    accent: '#00ff00',
    text: '#00ff00',
    border: '#00ff00',
    glow: '0 0 10px #00ff00, 0 0 20px #00ff00'
  },
  tron: {
    primary: '#00d4ff',
    bg: '#0c141f',
    accent: '#ff6600',
    text: '#00d4ff',
    border: '#00d4ff',
    glow: '0 0 10px #00d4ff, 0 0 20px #00d4ff'
  },
  blade: {
    primary: '#ff3300',
    bg: '#1a0a0a',
    accent: '#ff6633',
    text: '#ff3300',
    border: '#ff3300',
    glow: '0 0 10px #ff3300, 0 0 20px #ff3300'
  },
  modern: {
    primary: '#6366f1',
    bg: '#18181b',
    accent: '#a78bfa',
    text: '#e4e4e7',
    border: '#3f3f46',
    glow: 'none'
  },
  chrome: {
    primary: '#c0c0c0',
    bg: '#1a1a2e',
    accent: '#e8e8e8',
    text: '#ffffff',
    border: '#c0c0c0',
    glow: '0 0 5px #ffffff, 0 0 10px #c0c0c0'
  },
  rgbBloom: {
    primary: '#ff0080',
    bg: '#0f0f23',
    accent: '#00ff80',
    text: '#ffffff',
    border: '#8000ff',
    glow: '0 0 15px #ff0080, 0 0 30px #00ff80, 0 0 45px #8000ff'
  }
};

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>('matrix');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeName | null;
    if (saved && themeColors[saved]) {
      setThemeState(saved);
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    const colors = themeColors[theme];
    
    document.documentElement.style.setProperty('--theme-primary', colors.primary);
    document.documentElement.style.setProperty('--theme-bg', colors.bg);
    document.documentElement.style.setProperty('--theme-accent', colors.accent);
    document.documentElement.style.setProperty('--theme-text', colors.text);
    document.documentElement.style.setProperty('--theme-border', colors.border);
    document.documentElement.style.setProperty('--theme-glow', colors.glow);
    
    // Update body class for theme-specific styles
    document.body.className = document.body.className.replace(/theme-\w+/g, '');
    document.body.classList.add(`theme-${theme}`);
  }, [theme, mounted]);

  const setTheme = (newTheme: ThemeName) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
