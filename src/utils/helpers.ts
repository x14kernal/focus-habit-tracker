import { getPreviousDay, getTodayDate } from './date';

export function calculateStreak(completedDates: string[]): number {
  let currentDate = getTodayDate();
  let streak = 0;

  while (completedDates.includes(currentDate)) {
    streak++;
    currentDate = getPreviousDay(currentDate);
  }

  return streak;
}

export function isDoneToday(completedDates: string[]): boolean {
  return completedDates.includes(getTodayDate());
}
