import type { Habit } from '../types/habit';
import { getPreviousDay, getTodayDate } from './date';

type StatItem = {
  date: string;
  count: number;
};

export function getLast7DaysStats(habits: Habit[]): StatItem[] {
  const last7Dates = getLast7Days(getTodayDate());
  const last7DatesSet = new Set(last7Dates);
  const stats: StatItem[] = [];

  const countsByDate: Record<string, number> = {};
  last7Dates.forEach((date) => (countsByDate[date] = 0));

  habits.forEach((habit) => {
    habit.completedDates.forEach((cDate) => {
      if (last7DatesSet.has(cDate)) countsByDate[cDate]++;
    });
  });

  last7Dates.forEach((date) =>
    stats.push({ date: date, count: countsByDate[date] })
  );

  return stats;
}

function getLast7Days(day: string): string[] {
  const dates = [];
  dates.push(day);

  for (let i = 0; i < 6; i++) {
    const prevDay = getPreviousDay(day);
    dates.push(prevDay);
    day = prevDay;
  }

  return dates.reverse();
}
