import { useState, useLayoutEffect } from 'react';

// Mode sombre mémorisé dans le navigateur (sombre par défaut)
const useDarkMode = () => {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') !== 'light');

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  return [darkMode, setDarkMode];
};

export default useDarkMode;
