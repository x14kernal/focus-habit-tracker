import { useReducer } from 'react';
import type { Habit } from '../types/habit';
import { getTodayDate } from '../utils/date';

type State = {
  habits: Habit[];
};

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

export function useHabits(habits: Habit[]) {
  const [state, dispatch] = useReducer(reducer, { habits });

  function addHabit(name: string) {
    dispatch({ type: 'ADD_HABIT', payload: name });
  }
  function toggleHabit(id: string) {
    dispatch({ type: 'TOGGLE_COMPLETION', payload: id });
  }
  function removeHabit(id: string) {
    dispatch({ type: 'REMOVE_HABIT', payload: id });
  }

  return { state, addHabit, toggleHabit, removeHabit };
}

function toggleHabitCompletion(habitsList: Habit[], habitId: string): Habit[] {
  const todayDate = getTodayDate();
  return habitsList.map((habit) => {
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
