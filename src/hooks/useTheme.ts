import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => {
    const stored = localStorage.getItem('preferred-theme');
    return stored === 'light' || stored === 'dark' ? stored : 'light';
  });

  function updateTheme(val: Theme) {
    setTheme(val);
  }

  useEffect(() => {
    localStorage.setItem('preferred-theme', theme);
    if (theme === 'dark') document.documentElement.classList.add(theme);
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  return { theme, updateTheme };
}
