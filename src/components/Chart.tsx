import { formatInMonthDay } from '../utils/date';
import type { StatItem } from '../utils/stats';

export default function Chart({ stats }: { stats: StatItem[] }) {
  const dates = stats.map((item) => item.date);

  return (
    <div className="w-full h-80">
      <div className="flex h-full p-8 pb-0 bg-red-50 border-b-2 border-b-amber-400">
        <div className="w-full">
          <PlotArea stats={stats} />
          <LabelsRow labels={dates} />
        </div>
      </div>
    </div>
  );
}

function PlotArea({ stats }: { stats: StatItem[] }) {
  return (
    <div className="flex gap-1 justify-around items-end h-full p-8 pb-0 bg-red-50">
      {stats.map((item) => (
        <Bar key={item.date} statItem={item} />
      ))}
    </div>
  );
}
function LabelsRow({ labels }: { labels: string[] }) {
  return (
    <div className="flex gap-1 justify-around px-8 py-1 items-center">
      {labels.map((label) => (
        <span key={label} className="text-xs font-semibold p-1">
          {formatInMonthDay(label)}
        </span>
      ))}
    </div>
  );
}

function Bar({ statItem }: { statItem: StatItem }) {
  return (
    <div className="h-full w-8 flex items-end">
      <div
        className={`w-8 bg-yellow-400 hover:bg-yellow-500 rounded-t-xl transition-[height, colors] ease-in-out duration-400 text-center ${statItem.count > 0 ? 'pt-4' : ''}`}
        style={{
          height: `${statItem.percentage + '%'}`,
        }}
      >
        {statItem.count > 0 && (
          <span className="font-bold text-yellow-800">{statItem.count}</span>
        )}
      </div>
    </div>
  );
}
