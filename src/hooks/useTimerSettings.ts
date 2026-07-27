import { useEffect, useState } from 'react';

const DefaultTimerDuration = 25; // in min and store it in min

export function useTimerSettings() {
  const [timerDuration, setTimerDuration] = useState<number>(() => {
    const stored = localStorage.getItem('timer-duration');
    return stored ? JSON.parse(stored) : DefaultTimerDuration;
  });

  function updateTimerDuration(val: number) {
    setTimerDuration(val);
  }

  useEffect(() => {
    localStorage.setItem('timer-duration', JSON.stringify(timerDuration));
  }, [timerDuration]);

  return {
    timerDuration,
    updateTimerDuration,
  };
}
