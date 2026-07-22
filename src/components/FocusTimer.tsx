import { useEffect, useState } from 'react';
import { useTimer } from '../hooks/useTimer';
import { fromSecToMin } from '../utils/helpers';

const duration = 1500;
export default function FocusTimer() {
  const { isRunning, timeLeft, reset, start, resume, pause } =
    useTimer(duration);
  const [completedSessions, setCompletedSessions] = useState(0);

  useEffect(() => {
    if (timeLeft === 0) setCompletedSessions((prev) => prev + 1);
  }, [timeLeft]);

  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const progress = (100 * timeLeft) / duration;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <section className="w-full flex flex-col justify-center gap-1 rounded-2xl overflow-hidden shadow-md  bg-white">
      <h3 className=" text-gray-900 p-4 border-b font-bold border-gray-200 border-grady-300">
        Focus Timer
      </h3>

      <div className="flex flex-col items-center p-10 justify-center gap-6">
        <div className="relative w-56 h-56 border-6 border-gray-200 flex flex-col items-center justify-center rounded-full">
          <svg className="w-58 h-58 absolute rounded-full -inset-2">
            <circle
              cx="110"
              cy="115"
              r={radius}
              fill="none"
              stroke="hsl(27, 97%, 85%)"
              strokeWidth="6"
              strokeDasharray={progress > 0 ? circumference + 8 : circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 112 113)"
              style={{
                transition: 'stroke-dashoffset 0.3s ease-out',
              }}
              strokeLinecap="round"
            />

            <circle
              cx="110"
              cy="115"
              r={radius}
              fill="none"
              stroke="hsl(27, 97%, 75%)"
              strokeWidth="7"
              strokeDasharray={progress > 0 ? circumference + 5 : circumference}
              strokeDashoffset={offset}
              transform="rotate(-90 112 113)"
              style={{
                transition: 'stroke-dashoffset 0.5s ease-in',
              }}
              strokeLinecap="round"
            />

            <circle
              cx="110"
              cy="115"
              r={radius}
              fill="none"
              stroke="hsl(27, 96%, 70%)"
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
          <span className="text-6xl font-bold pb-2">
            {fromSecToMin(timeLeft)}
          </span>
          <span className="text-sm font-semibold text-gray-500">
            completed:{' '}
            <span className="text-green-800 font-bold">
              {completedSessions}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="bg-amber-300 text-amber-950 font-semibold px-4 py-1 rounded cursor-pointer"
            onClick={() =>
              isRunning
                ? pause()
                : timeLeft === 0 || timeLeft === duration
                  ? start()
                  : resume()
            }
          >
            {isRunning
              ? 'Pause'
              : timeLeft === 0 || timeLeft === duration
                ? 'Start'
                : 'Resume'}
          </button>

          <button
            className="bg-red-300 text-red-950 font-semibold px-4 py-1 rounded cursor-pointer"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-center"></div>
      </div>
    </section>
  );
}
