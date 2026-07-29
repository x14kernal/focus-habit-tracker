import FocusTimer from '../components/FocusTimer';
import HabitList from '../components/HabitList';
import StatsPanel from '../components/StatsPanel';
import { useHabits } from '../hooks/useHabits';

export default function Homepage() {
  const { state, addHabit, removeHabit, toggleHabit } = useHabits();
  return (
    <div className="grid grid-cols-12 items-stretch content-center gap-y-6 sm:gap-0 lg:gap-6">
      {/* Focus Timer */}
      <div className="col-span-full md:col-span-5">
        <FocusTimer />
      </div>

      {/* Habit List */}
      <div className="col-span-full md:col-span-7">
        <HabitList
          habits={state.habits}
          addHabit={addHabit}
          removeHabit={removeHabit}
          toggleHabit={toggleHabit}
        />
      </div>

      {/* Stats Panel */}
      <div className="col-span-full">
        <StatsPanel habits={state.habits} />
      </div>

      {/* <div className="hidden md:col-span-4 md:flex flex-col gap-6 items-center justify-center">
        <Card>
          <div className="p-8 flex flex-col gap-4 items-center justify-between">
            <p className="text-lg font-bold">Not yet!</p>
            <div className="h-25 w-25 bg-stone-400 dark:bg-stone-800  rounded-4xl"></div>
          </div>
        </Card>

        <Card>
          <div className="p-8 flex flex-col gap-4 items-center justify-between">
            <p className="text-lg font-bold">Not yet!</p>
          </div>
        </Card>
      </div> */}
    </div>
  );
}
