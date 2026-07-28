import { useEffect, useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import { fromSecToMin } from '../utils/helpers';
import Card from './Card';
import { useTimerSettings } from '../hooks/useTimerSettings';

export default function FocusTimer() {
  const [completedSessions, setCompletedSessions] = useState(0);
  const { timerDuration } = useTimerSettings(); // should be in seconds
  const timerDurationInSec = timerDuration * 60;
  const { isRunning, timeLeft, reset, start, resume, pause } =
    useTimer(timerDurationInSec);

  useEffect(() => {
    if (timeLeft === 0) setCompletedSessions((prev) => prev + 1);
  }, [timeLeft]);

  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const progress = (100 * timeLeft) / timerDurationInSec;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <Card title="Focus Timer">
      <div className="flex flex-col  h-91 items-center p-10 justify-center gap-6">
        <div className="relative w-56 h-56 border-6 border-stone-300 dark:border-stone-500 flex flex-col items-center justify-center rounded-full">
          <svg className="w-58 h-58 absolute rounded-full -inset-2">
            <circle
              cx="110"
              cy="115"
              r={radius}
              fill="none"
              stroke="oklch(0.852 0.199 91.936)"
              strokeWidth="8"
              strokeDasharray={progress > 0 ? circumference : circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 112 113)"
              style={{
                transition: 'stroke-dashoffset 0.4s ease-in-out',
              }}
              strokeLinecap="round"
            />
          </svg>

          <span className="text-6xl font-bold pb-2 text-stone-800 dark:text-stone-200">
            {fromSecToMin(timeLeft)}
          </span>
          <span className="text-md font-semibold text-stone-400">
            completed:{' '}
            <span className="text-stone-800 dark:text-stone-200 font-bold">
              {completedSessions}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="bg-amber-300 text-amber-950 font-semibold px-4 py-1 rounded cursor-pointer outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
            onClick={() =>
              isRunning
                ? pause()
                : timeLeft === 0 || timeLeft === timerDurationInSec
                  ? start()
                  : resume()
            }
          >
            {isRunning
              ? 'Pause'
              : timeLeft === 0 || timeLeft === timerDurationInSec
                ? 'Start'
                : 'Resume'}
          </button>

          <button
            className="bg-red-300 text-red-950 py-1 font-semibold px-4 rounded cursor-pointer outline-none focus-visible:ring-2 ring-offset-3 ring-offset-stone-100 dark:ring-offset-stone-950 ring-indigo-500"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>
    </Card>
  );
}
