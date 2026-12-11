import React, { useState, useEffect, ReactNode, useCallback } from 'react';
import { Theme, ThemeContext } from './theme';

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  );

  // Effect to apply the theme class to the <html> element and save to localStorage
  useEffect(() => {
    const root = window.document.documentElement; // Get the <html> element
    const previousTheme = theme === 'dark' ? 'light' : 'dark';
    root.classList.remove(previousTheme); // Remove previous theme class if any
    root.setAttribute('data-theme', theme); // Use data attribute
    // root.classList.add(theme); // Alternative: use class name
    localStorage.setItem('theme', theme); // Save preference
    console.log(`Theme changed to: ${theme}`);
  }, [theme]); // Run effect whenever theme changes

  // Function to toggle the theme
  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
