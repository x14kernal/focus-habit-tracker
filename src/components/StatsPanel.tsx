import type { Habit } from '../types/habit';
import { getLast7DaysStats } from '../utils/stats';
import Card from './Card';
import Chart from './Chart';

type Props = {
  habits: Habit[];
};

export default function StatsPanel({ habits }: Props) {
  const stats = getLast7DaysStats(habits);

  return (
    <Card title="Last 7 Days Stats">
      <div className="pb-8d">
        <Chart stats={stats} />
      </div>
    </Card>
  );
}
