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

export function fromSecToMin(seconds: number): string {
  const mins = `${seconds / 60}`.split('.')[0].padStart(2, '0');
  const secs = `${seconds % 60}`.padStart(2, '0');
  return `${mins}:${secs}`;
}
