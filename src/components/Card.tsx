import type { ReactNode } from 'react';

type Props = {
  title?: string;
  children: ReactNode;
};

export default function Card({ title, children }: Props) {
  return (
    <section className="w-full h-full flex flex-col shadow-2xs shadow-stone-400 dark:shadow-stone-500 border lg:rounded-2xl border-stone-200 dark:border-stone-600 overflow-hidden bg-stone-100 text-stone-800 dark:bg-stone-950 dark:text-stone-200">
      {title && (
        <h3 className="py-4 px-6 bg-stone-200 dark:bg-stone-800 font-bold border-b border-stone-200 dark:border-stone-500">
          {title}
        </h3>
      )}
      {children}
    </section>
  );
}
