import FocusTimer from './components/FocusTimer';
import HabitList from './components/HabitList';

function App() {
  return (
    <div className="w-full h-full bg-orange-50">
      <div className="container mx-auto max-w-7xl bg-orange-50">
        <div className="grid grid-cols-12 gap-1">
          <aside className="col-span-3 h-screen bg-violet-50 border-r-2 border-orange-100"></aside>

          <main className="col-span-9 grid grid-cols-12 items-start gap-2 px-4 pt-10 bg-orange-50">
            <div className="p-2 col-span-5">
              <FocusTimer />
            </div>

            <div className="p-2 col-span-7">
              <HabitList />
            </div>

            <div className="bg-orange-50 col-span-9"></div>
            <div className="bg-orange-50 col-span-3"></div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
