import { useState } from 'react';
import HabitItem from './HabitItem';
import type { Habit } from '../types/habit';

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
    <section className="w-full flex flex-col shadow-md rounded-2xl overflow-hidden bg-white">
      <h3 className=" text-gray-900 p-4 font-bold border-b-2 border-gray-200 border-grady-300">
        Today's Habits
      </h3>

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

      <div className="bg-violet-50 flex items-center justify-between gap-4 p-4">
        <input
          type="text"
          name="habit-name"
          id="habit-name"
          className="border flex-1 p-2 rounded-xl"
          placeholder='e.g. "Reading"'
          value={habitName}
          onChange={(e) => setHabitName(e.target.value)}
        />
        <button
          className="border border-violet-600 py-2 px-3 rounded-xl cursor-pointer bg-violet-800 hover:bg-violet-600 text-violet-50 font-bold"
          onClick={submitHabit}
        >
          Add Habit
        </button>
      </div>
    </section>
  );
}
