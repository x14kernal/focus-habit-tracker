import { Check, Trash2 } from 'lucide-react';
import type { Habit } from '../types/habit';
import { calculateStreak, isDoneToday } from '../utils/helpers';

type Props = {
  habit: Habit;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
};

export default function HabitItem({ habit, onRemove, onToggle }: Props) {
  const isDone = isDoneToday(habit.completedDates);
  return (
    <li
      className="py-6 px-4 border-b text-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-700 flex items-center justify-between gap-2"
      key={habit.id}
    >
      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-2">
          <div className="flex relative">
            <input
              type="checkbox"
              checked={isDone}
              className="appearance-none size-6 rounded-full border dark:border-stone-500 dark:checked:bg-stone-600 dark:checked:border-stone-300 border-stone-300 checked:bg-stone-400 checked:border-stone-500 cursor-pointer outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
              onChange={() => onToggle(habit.id)}
            />
            {isDone && (
              <span className="pointer-events-none absolute inset-0 flex items-center p-1  text-center justify-between bg-green-700 text-stone-50 rounded-full">
                <Check className="size-6" />
              </span>
            )}
          </div>
          <span
            className={`text-xs sm:text-sm capitalize ${isDone ? 'font-bold' : 'font-semibold'}`}
          >
            {habit.name}
          </span>
        </div>

        {isDone && (
          <span className="text-sm flex items-center gap-1">
            <span>🔥</span>
            <span className="font-bold">
              {calculateStreak(habit.completedDates)}
            </span>
          </span>
        )}
      </div>

      <div className="flex items-center justify-end gap-3 flex-1">
        <button
          className="cursor-pointer text-red-500 dark:text-red-300 outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
          onClick={() => onRemove(habit.id)}
        >
          <Trash2 size={20} />
        </button>
      </div>
    </li>
  );
}
