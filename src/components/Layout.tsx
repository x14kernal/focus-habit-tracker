import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import { useTheme } from '../hooks/useTheme';

export default function Layout() {
  useTheme();
  return (
    <div className="w-full max-h-screen h-screen bg-stone-100 dark:bg-stone-950">
      <div className="container mx-auto max-w-9xl bg-stone-100 dark:bg-stone-950">
        <div className="grid grid-cols-12 content-center gap-1">
          <div className="col-start-2 col-span-2">
            <Sidebar />
          </div>

          <main className="col-span-9 flex flex-col gap-6 px-6 pt-16 bg-stone-100 dark:bg-stone-950">
            {/* <Header />  till figure out how can i sync theme in setting with that in header*/}
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
