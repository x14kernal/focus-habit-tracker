import { z } from 'zod';

const habitNameSchema = z.object({
  name: z.string().trim().min(3),
});

export const createdHabitSchema = habitNameSchema;
export const habitSchema = habitNameSchema.extend({
  id: z.string(),
  completedDates: z.array(z.string()),
});

export type Habit = z.infer<typeof habitSchema>;
