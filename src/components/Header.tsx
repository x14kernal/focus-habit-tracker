import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export default function Header() {
  const { theme, updateTheme } = useTheme();
  return (
    <div className="flex items-center justify-end p-4">
      <button
        className="bg-stone-500 text-stone-100 dark:bg-stone-200 dark:text-stone-600 p-2 shadow-sm rounded-full flex flex-col items-center justify-center cursor-pointer"
        onClick={() => updateTheme(theme === 'light' ? 'dark' : 'light')}
      >
        {theme === 'light' ? <Moon /> : <Sun />}
      </button>
    </div>
  );
}
