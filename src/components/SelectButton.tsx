import { Check } from 'lucide-react';
import type { ReactNode } from 'react';

type SelectButtonProps<T> = {
  children: ReactNode;
  isSelected: boolean;
  value: T;
  onSelect: (value: T) => void;
};

export default function SelectButton<T>({
  children,
  value,
  isSelected,
  onSelect,
}: SelectButtonProps<T>) {
  return (
    <button
      className={[
        'relative md:col-span-2 flex flex-col items-center justify-center gap-1 w-full min-h-18 rounded-2xl cursor-pointer outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500',
        isSelected
          ? 'bg-stone-800 dark:bg-stone-200 text-stone-50 dark:text-stone-950'
          : 'bg-stone-500 dark:bg-stone-400 text-stone-100 dark:text-stone-900',
      ].join(' ')}
      onClick={() => onSelect(value)}
    >
      {isSelected && (
        <span className="absolute top-2 right-2 p-1 bg-green-700 text-stone-50 rounded-full">
          <Check className="size-5" />
        </span>
      )}
      {children}
    </button>
  );
}
