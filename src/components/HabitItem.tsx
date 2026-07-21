import { Trash2 } from 'lucide-react';
import type { Habit } from '../types/habit';
import { calculateStreak, isDoneToday } from '../utils/helpers';

type HabitItemProps = {
  habit: Habit;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
};

export default function HabitItem({
  habit,
  onRemove,
  onToggle,
}: HabitItemProps) {
  const isDone = isDoneToday(habit.completedDates);
  return (
    <li
      className="py-6 px-4 border-b border-gray-200 flex items-center justify-between gap-2"
      key={habit.id}
    >
      <div className="flex items-center gap-2 flex-2">
        <input
          type="checkbox"
          checked={isDone}
          className="appearance-none size-5 rounded-full border-2 border-gray-300 checked:bg-violet-700 checked:border-violet-300 cursor-pointer"
          onChange={() => onToggle(habit.id)}
        />
        <span
          className={`text-sm ${isDone ? 'font-bold line-through decoration-2 decoration-amber-400/70' : 'font-semibold'}`}
        >
          {habit.name}
        </span>
      </div>

      <div className="flex items-center justify-end gap-6 flex-1">
        {isDone && (
          <span className="text-sm flex items-center gap-1">
            <span className="font-bold">
              {calculateStreak(habit.completedDates)}
            </span>
            <span>🔥</span>
          </span>
        )}

        <button
          className="cursor-pointer text-red-700"
          onClick={() => onRemove(habit.id)}
        >
          <Trash2 size={20} />
        </button>
      </div>
    </li>
  );
}
