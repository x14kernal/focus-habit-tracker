import { z } from 'zod';

export interface Habit {
  id: string;
  name: string;
  completedDates: string[];
}

export const habitSchema = z.object({
  name: z.string().trim().min(3),
});
