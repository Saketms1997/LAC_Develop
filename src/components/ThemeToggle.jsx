import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../utils/theme';

const ThemeToggle = ({ className = '' }) => {
  const [theme, setTheme] = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={isDark ? 'Light theme' : 'Dark theme'}
      className={`theme-toggle inline-flex items-center justify-center w-10 h-10 rounded-full border border-stone-300 text-stone-800 hover:border-yellow-600 hover:text-yellow-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-600 ${className}`}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

export default ThemeToggle;
