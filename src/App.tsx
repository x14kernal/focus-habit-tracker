import FocusTimer from './components/FocusTimer';
import HabitList from './components/HabitList';
import StatsPanel from './components/StatsPanel';
import { useHabits } from './hooks/useHabits';

function App() {
  const { state, addHabit, removeHabit, toggleHabit } = useHabits();

  return (
    <div className="w-full max-h-screen h-screen bg-orange-50">
      <div className="container mx-auto max-w-7xl bg-orange-50">
        <div className="grid grid-cols-12 gap-1">
          <aside className="col-span-3 h-screen bg-violet-50 border-r-2 border-orange-100"></aside>

          <main className="col-span-9 grid grid-cols-12 items-start content-center gap-x-1 gap-y-12 px-4 bg-orange-50">
            <div className="px-2 col-span-5">
              <FocusTimer />
            </div>

            <div className="px-2 col-span-7">
              <HabitList
                habits={state.habits}
                addHabit={addHabit}
                removeHabit={removeHabit}
                toggleHabit={toggleHabit}
              />
            </div>

            <div className=" col-span-9">
              <StatsPanel habits={state.habits} />
            </div>

            <div className=" col-span-3"></div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
