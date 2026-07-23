import type { Habit } from '../types/habit';
import { getLast7DaysStats } from '../utils/stats';
import Chart from './Chart';

type Props = {
  habits: Habit[];
};

export default function StatsPanel({ habits }: Props) {
  const stats = getLast7DaysStats(habits);

  return (
    <section className="w-full flex flex-col justify-center rounded-2xl overflow-hidden shadow-md bg-white">
      <h3 className=" text-gray-900 p-4 border-b font-bold border-gray-200 border-grady-300">
        Last 7 Days Stats
      </h3>

      <div className="pb-8">
        <Chart stats={stats} />
      </div>
    </section>
  );
}
