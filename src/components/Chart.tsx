import { formatInMonthDay } from '../utils/date';
import type { StatItem } from '../utils/stats';

export default function Chart({ stats }: { stats: StatItem[] }) {
  const dates = stats.map((item) => item.date);

  return (
    <div className="w-full h-90 slef-center bg-ambder-200">
      <div className="flex h-full">
        <div className="w-full flex flex-col  justify-between">
          <PlotArea stats={stats} />
          <div className="w-full h-0.5 bg-stone-400"></div>
          <LabelsRow labels={dates} />
        </div>
      </div>
    </div>
  );
}

function PlotArea({ stats }: { stats: StatItem[] }) {
  return (
    <div className="flex gap-0.5 sm:gap-1 justify-around items-end h-full p-4 sm:p-8 pb-0 sm:pb-0">
      {stats.map((item) => (
        <Bar key={item.date} statItem={item} />
      ))}
    </div>
  );
}
function LabelsRow({ labels }: { labels: string[] }) {
  return (
    <div className="flex sm:gap-1 justify-around px-2 sm:px-8 py-1 items-center">
      {labels.map((label) => (
        <span key={label} className="text-xs sm:font-semibold p-1">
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
