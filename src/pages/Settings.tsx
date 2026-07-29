import { useTimerSettings } from '../hooks/useTimerSettings';
import Card from '../components/Card';
import { useTheme, type Theme } from '../hooks/useTheme';
import SelectButton from '../components/SelectButton';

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
    <div className="grid grid-cols-12 items-stretch content-center gap-0 lg:gap-6">
      <div className="col-span-full">
        <Card title="Focus Timer Duration">
          <div className="justify-items-center grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-1 md:gap-2 px-5 md:px-10 py-8">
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
      </div>

      <div className="col-span-full">
        <Card title="Theme">
          <div className="justify-items-center grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-1 md:gap-2 px-5 md:px-10 py-8">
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
  return (
    <SelectButton<number>
      isSelected={selected === duration}
      value={duration}
      onSelect={onSelect}
    >
      <div className="flex flex-col gap-1 p-2 sm:p-1 items-center justify-center">
        <span className="text-2xl sm:text-xl lg:text-4xl font-bold">
          {duration}
        </span>
        <span className="text-sm font-medium">min</span>
      </div>
    </SelectButton>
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
  return (
    <SelectButton<Theme>
      isSelected={selected === theme}
      value={theme}
      onSelect={onSelect}
    >
      <span className="text-2xl font-bold capitalize">{theme}</span>
    </SelectButton>
  );
}
