import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('rsa_theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  const [wiping, setWiping] = useState(false);
  const [wipeCoords, setWipeCoords] = useState({ x: '50%', y: '50%' });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('rsa_theme', theme);
  }, [theme]);

  const toggleTheme = (e) => {
    // Determine click position for clip-path circle wipe
    let x = '50%';
    let y = '50%';
    if (e && e.clientX && e.clientY) {
      x = `${e.clientX}px`;
      y = `${e.clientY}px`;
    }

    setWipeCoords({ x, y });
    setWiping(true);

    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    // Delay theme swap halfway through circular wipe transition
    setTimeout(() => {
      setTheme(nextTheme);
    }, 250);

    setTimeout(() => {
      setWiping(false);
    }, 650);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      {wiping && (
        <div
          className="theme-wipe-overlay"
          style={{
            '--wipe-x': wipeCoords.x,
            '--wipe-y': wipeCoords.y,
            '--target-bg': theme === 'dark' ? '#F5FBFA' : '#0B0E0F'
          }}
        />
      )}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

/**
 * Signature Sun/Moon SVG Path Morphing Theme Switch Button (§2)
 */
export const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`relative inline-flex items-center justify-center p-2 rounded-full transition-colors duration-200 border ${
        isDark
          ? 'bg-ink-900 border-white/10 text-amber-400 hover:bg-ink-800'
          : 'bg-white border-ink-900/10 text-teal-700 hover:bg-teal-50 shadow-sm'
      } ${className}`}
      title={`Switch to ${isDark ? 'Light' : 'Dark'} Mode`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5 transition-transform duration-300 transform"
        style={{ transform: isDark ? 'rotate(0deg)' : 'rotate(180deg)' }}
      >
        {isDark ? (
          // Moon Crescent Path
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" fillOpacity="0.2" />
        ) : (
          // Sun Path with Rays
          <g>
            <circle cx="12" cy="12" r="5" fill="currentColor" fillOpacity="0.2" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </g>
        )}
      </svg>
    </button>
  );
};
