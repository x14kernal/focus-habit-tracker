import { Moon, Sun } from 'lucide-react';
import FocusTimer from './components/FocusTimer';
import HabitList from './components/HabitList';
import StatsPanel from './components/StatsPanel';
import { useHabits } from './hooks/useHabits';
import { useTheme } from './hooks/useTheme';
import Card from './components/Card';

function App() {
  const { state, addHabit, removeHabit, toggleHabit } = useHabits();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="w-full max-h-screen h-screen bg-stone-100 dark:bg-gray-950">
      <div className="container mx-auto max-w-8xl bg-stone-100 dark:bg-gray-950">
        <div className="grid grid-cols-12 gap-1">
          <aside className="col-span-3 h-screen bg-stone-100 dark:bg-gray-950 border-r border-stone-200 dark:border-stone-800"></aside>

          <main className="col-span-9 flex flex-col items-cent gap-6 px-6 bg-stone-100 dark:bg-gray-950">
            <div className="flex items-center justify-end p-4">
              <button
                className="bg-stone-500 text-stone-100 dark:bg-stone-200 dark:text-stone-600 p-2 shadow-sm rounded-full flex flex-col items-center justify-center cursor-pointer"
                onClick={toggleTheme}
              >
                {theme === 'light' ? <Moon /> : <Sun />}
              </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-12 items-start content-center gap-x-6 gap-y-12">
              <div className="col-span-5">
                <FocusTimer />
              </div>

              <div className="col-span-7">
                <HabitList
                  habits={state.habits}
                  addHabit={addHabit}
                  removeHabit={removeHabit}
                  toggleHabit={toggleHabit}
                />
              </div>

              <div className="col-span-8">
                <StatsPanel habits={state.habits} />
              </div>

              <div className="col-span-4 flex flex-col gap-6 items-center justify-center">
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
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
