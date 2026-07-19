import { useReducer } from 'react';
import type { Habit } from '../types/habit';

type State = {
  habits: Habit[] | [];
};

type Action =
  | { type: 'ADD_NEW_HABIT'; payload: string }
  | { type: 'REMOVE_HABIT'; payload: number }
  | { type: 'TOGGLE_DONE'; payload: number };

function reducer(state: State, action: Action) {
  switch (action.type) {
    case 'ADD_NEW_HABIT':
      return {
        habits: [
          ...state.habits,
          {
            id: `${action.payload.toLowerCase().charAt(0)}${Math.floor(Math.random() * 100000) + 1}`,
            name: action.payload,
            completedDates: [],
          },
        ],
      } as State;
    case 'TOGGLE_DONE':
      return {
        habits: state.habits.map((habit) => {
          if (habit.id === action.payload) {
            const todayDate = new Date().toISOString().split('T')[0];

            if (habit.completedDates.find((date) => date === todayDate)) {
              return {
                ...habit,
                completedDates: habit.completedDates.filter(
                  (date) => date !== todayDate
                ),
              };
            } else {
              return {
                ...habit,
                completedDates: [...habit.completedDates, todayDate],
              };
            }
          }

          return habit;
        }),
      } as State;
    case 'REMOVE_HABIT':
      return {
        habits: state.habits.filter((habit) => habit.id !== action.payload),
      } as State;
    default:
      return state;
  }
}

export function useHabits(habits: Habit[]) {
  const [state, dispatch] = useReducer(reducer, { habits });

  function addHabit(name: string) {
    dispatch({ type: 'ADD_NEW_HABIT', payload: name });
  }

  function toggleHabit(id: number) {
    dispatch({ type: 'TOGGLE_DONE', payload: id });
  }

  function removeHabit(id: number) {
    dispatch({ type: 'REMOVE_HABIT', payload: id });
  }

  return { state, addHabit, toggleHabit, removeHabit };
}
