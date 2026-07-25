import type { ReactNode } from 'react';

type Props = {
  title?: string;
  children: ReactNode;
};

export default function Card({ title, children }: Props) {
  return (
    <section className="w-full flex flex-col shadow shadow-stone-400 dark:shadow-stone-900 border rounded-2xl  border-stone-200 dark:border-stone-800 overflow-hidden bg-stone-100 text-stone-800 dark:bg-slate-950 dark:text-stone-200">
      {title && (
        <h3 className="p-4 font-bold border-b border-stone-200 dark:border-stone-600">
          {title}
        </h3>
      )}

      {children}
    </section>
  );
}
