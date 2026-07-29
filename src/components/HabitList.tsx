import { useState } from 'react';
import HabitItem from './HabitItem';
import { createdHabitSchema, type Habit } from '../types/habit';
import Card from './Card';
import { X } from 'lucide-react';

type Props = {
  habits: Habit[];
  addHabit: (name: string) => void;
  toggleHabit: (id: string) => void;
  removeHabit: (id: string) => void;
};

export default function HabitList({
  habits,
  addHabit,
  toggleHabit,
  removeHabit,
}: Props) {
  const [habitName, setHabitName] = useState('');
  const [error, setError] = useState('');

  const hasHabits = habits.length > 0;

  function submitHabit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    const res = createdHabitSchema.safeParse({ name: habitName });

    if (!res.success) {
      setError(res.error.issues[0].message);
      return;
    }

    const habitNameTrimmed = res.data.name.toLowerCase();
    const isHabitExists = habits.some(
      (habit) => habit.name.toLowerCase() === habitNameTrimmed
    );

    if (isHabitExists) {
      setError('That habit already exists.');
      return;
    }

    addHabit(habitNameTrimmed);
    setHabitName('');
    setError('');
  }

  return (
    <Card title="Today's Habits">
      <div className="max-h-74 h-74 overflow-y-auto">
        {error && (
          <li className="py-6 px-4 bg-rose-100 flex items-center justify-between gap-2">
            <p className="text-rose-900 font-medium">{error}</p>
            <button
              onClick={() => setError('')}
              className="border-2 border-rose-300 hover:border-rose-900 size-7 rounded-full flex flex-col items-center justify-center cursor-pointer"
            >
              <X className="p-0.5 text-rose-900" />
            </button>
          </li>
        )}
        {hasHabits ? (
          <ul>
            {habits.map((habit) => (
              <HabitItem
                key={habit.id}
                habit={habit}
                onRemove={removeHabit}
                onToggle={toggleHabit}
              />
            ))}
          </ul>
        ) : (
          <div className="h-full p-4 flex flex-col items-center justify-center">
            <p className="text-3xl">Let's start a new habit</p>
          </div>
        )}
      </div>

      <div className="border-t-2 border-stone-300 dark:border-stone-600">
        <form
          onSubmit={(e) => submitHabit(e)}
          className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-4 p-4"
        >
          <div className="flex flex-col gap-2 flex-1">
            <label htmlFor="habit-name" className="pl-1 text-xs font-semibold">
              Habit Name
            </label>
            <input
              type="text"
              name="habit-name"
              id="habit-name"
              className="border border-stone-400 dark:border-stone-700 shadow shadow-stone-200 dark:shadow-stone-950 flex-1 px-1.5 py-3 sm:px-3 rounded sm:rounded-xl outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
              placeholder='e.g. "Reading"'
              value={habitName}
              onChange={(e) => setHabitName(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="border border-stone-700 text-xs sm:text-md font-medium py-3 px-1.5 sm:px-3 rounded sm:rounded-xl cursor-pointer bg-stone-600 hover:bg-stone-700 text-stone-50 dark:bg-stone-200 dark:text-stone-700 dark:hover:bg-stone-300 sm:font-bold outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
          >
            Add Habit
          </button>
        </form>
      </div>
    </Card>
  );
}
