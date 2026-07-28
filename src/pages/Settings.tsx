import { Check } from 'lucide-react';
import { useTimerSettings } from '../hooks/useTimerSettings';
import Card from '../components/Card';
import { useTheme, type Theme } from '../hooks/useTheme';

const timerDurationOptions = [5, 10, 15, 25, 30, 45, 60, 90, 120, 240]; // in min
const themeOptions = ['light', 'dark'] as Theme[];

export default function Settings() {
  const { timerDuration, updateTimerDuration } = useTimerSettings();
  const { theme, updateTheme } = useTheme();

  function onSelectDuration(duration: number) {
    updateTimerDuration(duration);
  }
  function onSelectTheme(theme: Theme) {
    updateTheme(theme);
  }

  return (
    <div className="h-full">
      <div className="flex flex-col gap-12">
        <Card title="Focus Timer Duration">
          <div className="grid grid-cols-10 gap-4 items-center px-10 py-8">
            {timerDurationOptions.map((duration) => (
              <DurationOption
                key={duration}
                duration={duration}
                onSelect={onSelectDuration}
                selected={timerDuration}
              />
            ))}
          </div>
        </Card>

        <Card title="Theme">
          <div className="grid grid-cols-12 gap-4 px-10 py-8">
            {themeOptions.map((option) => (
              <ThemeOption
                key={option}
                theme={option}
                onSelect={onSelectTheme}
                selected={theme}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function DurationOption({
  duration,
  onSelect,
  selected,
}: {
  duration: number;
  onSelect: (duration: number) => void;
  selected: number;
}) {
  const isSelected = selected === duration;

  return (
    <button
      className={[
        'relative col-span-2 flex flex-col items-center justify-center gap-1 w-44 h-22 rounded-2xl cursor-pointer outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500',
        isSelected
          ? 'bg-stone-800 dark:bg-stone-200 text-stone-50 dark:text-stone-950'
          : 'bg-stone-500 dark:bg-stone-400 text-stone-100 dark:text-stone-900',
      ].join(' ')}
      onClick={() => onSelect(duration)}
    >
      {isSelected && (
        <span className="absolute top-2 right-2 p-1 bg-green-700 text-stone-50 rounded-full">
          <Check className="size-5" />
        </span>
      )}
      <span className="text-4xl font-bold">{duration}</span>
      <span className="text-sm font-medium">min</span>
    </button>
  );
}

function ThemeOption({
  theme,
  onSelect,
  selected,
}: {
  theme: Theme;
  onSelect: (theme: Theme) => void;
  selected: Theme;
}) {
  const isSelected = selected === theme;

  return (
    <button
      className={[
        'relative col-span-2 flex flex-col items-center justify-center gap-1 w-40 h-18 rounded-2xl cursor-pointer outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500',
        isSelected
          ? 'bg-stone-800 dark:bg-stone-200 text-stone-50 dark:text-stone-950'
          : 'bg-stone-500 dark:bg-stone-400 text-stone-100 dark:text-stone-900',
      ].join(' ')}
      onClick={() => onSelect(theme)}
    >
      {isSelected && (
        <span className="absolute top-2 right-2 p-1 bg-green-700 text-stone-50 rounded-full">
          <Check className="size-5" />
        </span>
      )}
      <span className="text-2xl font-bold capitalize">{theme}</span>
    </button>
  );
}
