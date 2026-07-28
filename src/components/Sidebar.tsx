import { HomeIcon, Settings, type LucideIcon } from 'lucide-react';
import { NavLink } from 'react-router';

export default function Sidebar() {
  return (
    <aside className="h-screen bg-stone-100 dark:bg-stone-950 border-r-2 border-stone-200 dark:border-stone-800 overflow-auto">
      <nav className="flex pt-25 flex-col ">
        <ul className="w-full flex flex-col gap-3 justify-between">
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
    <NavLink
      to={to}
      className="group text-stone-700 dark:text-stone-200 flex outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
    >
      {({ isActive }) => (
        <li
          className={[
            'p-3 flex items-center self-start gap-2 group-hover:bg-stone-400/20 rounded-full',
            isActive ? 'font-bold' : 'font-medium',
          ].join(' ')}
        >
          {<Icon fill={isActive ? 'currentColor' : 'none'} />} {label}
        </li>
      )}
    </NavLink>
  );
}
