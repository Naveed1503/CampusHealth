import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

const themes = {
  light: {
    name: 'Light',
    colors: {
      primary: '#0ea5e9',
      secondary: '#d946ef',
      background: '#fafafa',
      surface: '#ffffff',
      text: '#171717',
      textSecondary: '#525252',
      border: '#e5e5e5',
      success: '#22c55e',
      warning: '#f59e0b',
      danger: '#ef4444',
      info: '#3b82f6'
    }
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#38bdf8',
      secondary: '#e879f9',
      background: '#0f0f0f',
      surface: '#1a1a1a',
      text: '#fafafa',
      textSecondary: '#a3a3a3',
      border: '#404040',
      success: '#4ade80',
      warning: '#fbbf24',
      danger: '#f87171',
      info: '#60a5fa'
    }
  },
  highContrast: {
    name: 'High Contrast',
    colors: {
      primary: '#0000ff',
      secondary: '#ff00ff',
      background: '#ffffff',
      surface: '#ffffff',
      text: '#000000',
      textSecondary: '#333333',
      border: '#000000',
      success: '#008000',
      warning: '#ff8000',
      danger: '#ff0000',
      info: '#0000ff'
    }
  }
};

export function ThemeProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState('light');
  const [fontSize, setFontSize] = useState('medium');
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedFontSize = localStorage.getItem('fontSize') || 'medium';
    const savedReducedMotion = localStorage.getItem('reducedMotion') === 'true';
    
    setCurrentTheme(savedTheme);
    setFontSize(savedFontSize);
    setReducedMotion(savedReducedMotion);
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', savedTheme);
    document.documentElement.setAttribute('data-font-size', savedFontSize);
    document.documentElement.setAttribute('data-reduced-motion', savedReducedMotion);
  }, []);

  const changeTheme = (themeName) => {
    setCurrentTheme(themeName);
    localStorage.setItem('theme', themeName);
    document.documentElement.setAttribute('data-theme', themeName);
  };

  const changeFontSize = (size) => {
    setFontSize(size);
    localStorage.setItem('fontSize', size);
    document.documentElement.setAttribute('data-font-size', size);
  };

  const toggleReducedMotion = () => {
    const newValue = !reducedMotion;
    setReducedMotion(newValue);
    localStorage.setItem('reducedMotion', newValue.toString());
    document.documentElement.setAttribute('data-reduced-motion', newValue.toString());
  };

  const getCurrentTheme = () => {
    return themes[currentTheme] || themes.light;
  };

  const value = {
    currentTheme,
    themes,
    fontSize,
    reducedMotion,
    changeTheme,
    changeFontSize,
    toggleReducedMotion,
    getCurrentTheme
  };

  return (
    <ThemeContext.Provider value={value}>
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
