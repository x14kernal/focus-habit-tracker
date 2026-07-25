import { useState } from 'react';
import HabitItem from './HabitItem';
import type { Habit } from '../types/habit';
import Card from './Card';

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
  const hasHabits = habits.length > 0;

  function submitHabit() {
    if (habitName === '') return;
    addHabit(habitName);
    setHabitName('');
  }

  return (
    <Card title="Today's Habits">
      <div className="max-h-72 h-72 overflow-y-auto">
        {hasHabits ? (
          <ul className="">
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

      <div className="flex items-center justify-between gap-4 p-4">
        <input
          type="text"
          name="habit-name"
          id="habit-name"
          className="border border-stone-200 dark:border-stone-700 shadow shadow-stone-200 dark:shadow-stone-950 flex-1 p-2 rounded-xl"
          placeholder='e.g. "Reading"'
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
        />
        <button
          className="border border-stone-700 py-2 px-3 rounded-xl cursor-pointer bg-stone-600 hover:bg-stone-700 text-stone-50 dark:bg-stone-200 dark:text-stone-700 dark:hover:bg-stone-300 font-bold"
          onClick={submitHabit}
        >
          Add Habit
        </button>
      </div>
    </Card>
  );
}
