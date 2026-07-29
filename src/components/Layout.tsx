import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import { useTheme } from '../hooks/useTheme';

export default function Layout() {
  useTheme();
  return (
    <div className="h-screen overflow-hidden bg-stone-100 dark:bg-stone-950">
      <div className="xl:container h-full xl:mx-auto bg-stone-100 dark:bg-stone-950">
        <div className="grid h-full sm:grid-cols-12">
          <div className="fixed bottom-0 left-0 right-0 sm:static order-2 sm:order-1 sm:col-span-1 xl:col-start-2 md:col-span-2 h-16 sm:h-auto sm:midn-h-screen z-999">
            <Sidebar />
          </div>

          <main className="order-1 sm:order-2 sm:col-span-11 md:col-span-10 xl:col-span-9 flex flex-col px-0 lg:px-6 pb-25 sm:pb-0 lg:py-10 bg-stone-100 dark:bg-stone-950 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
