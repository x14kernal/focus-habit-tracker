import { useCallback, useEffect, useState } from 'react';

export function useTimer(duration: number) {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isRunning, setIsRunning] = useState(false);

  function start() {
    setTimeLeft(duration);
    setIsRunning(true);
  }
  function resume() {
    setIsRunning(true);
  }
  function pause() {
    setIsRunning(false);
  }

  const reset = useCallback(() => {
    setTimeLeft(duration);
    setIsRunning(false);
  }, [duration]);

  useEffect(() => {
    if (!isRunning) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  return {
    isRunning,
    timeLeft,
    reset,
    start,
    resume,
    pause,
  };
}
