import { HomeIcon, Settings, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router';

export default function Sidebar() {
  return (
    <aside className="h-full bg-stone-100 dark:bg-stone-950 border-r border-stone-200 dark:border-stone-800 border-t-2 sm:border-t-0 border-t-stone-300 dark:border-t-stone-600 shadow sm:shadow-none sm:overflow-auto">
      <nav className="sm:pt-25">
        <ul className="w-full flex sm:flex-col gap-3 md:gap-1 lg:gap-3 sm:px-0 sm:justify-between">
          <NavItemLink to={'/'} label="Homepage" icon={HomeIcon} />
          <NavItemLink to={'settings'} label="Settings" icon={Settings} />
        </ul>
      </nav>
    </aside>
  );
}

type NavItemLinkProps = {
  to: string;
  label: string;
  icon: LucideIcon;
};

function NavItemLink({ to, label, icon: Icon }: NavItemLinkProps) {
  return (
    <li className="flex-1 sm:flex-none">
      <NavLink
        to={to}
        className="group text-stone-700 flex items-center justify-center md:items-start md:justify-start dark:text-stone-200 outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
      >
        {({ isActive }) => (
          <div
            className={[
              'p-3 flex items-center self-start gap-2 md:gap-1 lg:gap-2 group-hover:bg-stone-400/20 rounded-full',
              isActive ? 'font-bold' : 'font-medium',
            ].join(' ')}
          >
            <Icon
              className="md:size-4 lg:size-5"
              fill={isActive ? 'currentColor' : 'none'}
            />
            <span className="sm:hidden md:block md:text-sm lg:text-md">
              {label}
            </span>
          </div>
        )}
      </NavLink>
    </li>
  );
}
