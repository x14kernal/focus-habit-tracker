import HabitList from './components/HabitList';

function App() {
  return (
    <div className="container mx-auto max-w-7xl bg-orange-50">
      <div className="grid grid-cols-12 gap-4">
        <aside className="col-span-3 h-screen bg-orange-50"></aside>

        <main className="col-span-9 grid grid-cols-12 gap-4 bg-orange-50">
          <div className="bg-orange-50 col-span-4"></div>
          <div className="p-10 col-span-8">
            <HabitList />
          </div>

          <div className="bg-orange-50 col-span-9"></div>
          <div className="bg-orange-50 col-span-3"></div>
        </main>
      </div>
    </div>
  );
}

export default App;
