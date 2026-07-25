import type { StatItem } from '../utils/stats';

export default function Bar({ statItem }: { statItem: StatItem }) {
  return (
    <div
      key={statItem.date}
      className="flex flex-col gap-1 items-center h-full"
    >
      <span className="h-full w-8 flex items-end">
        <span
          className={`w-8 bg-yellow-400`}
          style={{
            height: `${statItem.percentage + '%'}`,
          }}
        ></span>
      </span>
      <span className="text-sm font-semibold p-1">Jul 22</span>
    </div>
  );
}
