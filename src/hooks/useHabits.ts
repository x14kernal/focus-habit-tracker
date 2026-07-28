import { useEffect, useReducer } from 'react';
import { habitSchema, type Habit } from '../types/habit';
import { getTodayDate } from '../utils/date';
import { z } from 'zod';

type State = {
  habits: Habit[];
};
const stateSchema = z.object({
  habits: z.array(habitSchema),
});

type Action =
  | { type: 'ADD_HABIT'; payload: string }
  | { type: 'REMOVE_HABIT'; payload: string }
  | { type: 'TOGGLE_COMPLETION'; payload: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD_HABIT':
      return {
        ...state,
        habits: [
          ...state.habits,
          {
            id: Date.now().toString(),
            name: action.payload,
            completedDates: [],
          },
        ],
      };
    case 'TOGGLE_COMPLETION':
      return {
        ...state,
        habits: toggleHabitCompletion(state.habits, action.payload),
      };
    case 'REMOVE_HABIT':
      return {
        ...state,
        habits: state.habits.filter((habit) => habit.id !== action.payload),
      };
    default:
      return state;
  }
}

export function useHabits() {
  const [state, dispatch] = useReducer(reducer, {}, () => {
    try {
      const raw = localStorage.getItem('habits');
      if (!raw) return { habits: [] };

      const parsed = JSON.parse(raw);
      const res = stateSchema.safeParse(parsed);

      if (!res.success) {
        console.error(res.error);
        return { habits: [] };
      }

      return res.data;
    } catch (error) {
      console.error(error);
      return { habits: [] };
    }
  });

  function addHabit(name: string) {
    dispatch({ type: 'ADD_HABIT', payload: name });
  }
  function toggleHabit(id: string) {
    dispatch({ type: 'TOGGLE_COMPLETION', payload: id });
  }
  function removeHabit(id: string) {
    dispatch({ type: 'REMOVE_HABIT', payload: id });
  }

  useEffect(() => {
    try {
      localStorage.setItem('habits', JSON.stringify(state));
    } catch (error) {
      console.error(error);
    }
  }, [state]);

  return { state, addHabit, toggleHabit, removeHabit };
}

function toggleHabitCompletion(habits: Habit[], habitId: string): Habit[] {
  const todayDate = getTodayDate();
  return habits.map((habit) => {
    if (habit.id !== habitId) return habit;

    const completed = habit.completedDates.includes(todayDate);
    return {
      ...habit,
      completedDates: completed
        ? habit.completedDates.filter((date) => date !== todayDate)
        : [...habit.completedDates, todayDate],
    };
  });
}
