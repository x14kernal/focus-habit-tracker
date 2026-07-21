import { useEffect, useReducer } from 'react';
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

const habits: Habit[] = [
  {
    id: '1',
    name: 'Drink Water',
    completedDates: [
      '2026-07-10',
      '2026-07-11',
      '2026-07-12',
      '2026-07-13',
      '2026-07-14',
      '2026-07-15',
      '2026-07-16',
    ],
  },
  {
    id: '2',
    name: 'Morning Exercise',
    completedDates: [
      '2026-07-11',
      '2026-07-12',
      '2026-07-13',
      '2026-07-14',
      '2026-07-15',
    ],
  },
  {
    id: '3',
    name: 'Read 30 Minutes',
    completedDates: [
      '2026-07-09',
      '2026-07-10',
      '2026-07-11',
      '2026-07-12',
      '2026-07-13',
      '2026-07-15',
      '2026-07-16',
    ],
  },
  {
    id: '4',
    name: 'Meditate',
    completedDates: [
      '2026-07-12',
      '2026-07-13',
      '2026-07-14',
      '2026-07-15',
      '2026-07-16',
      '2026-07-17',
    ],
  },
  {
    id: '5',
    name: 'Sleep Before 11 PM',
    completedDates: [
      '2026-07-08',
      '2026-07-09',
      '2026-07-10',
      '2026-07-11',
      '2026-07-18',
      '2026-07-20',
    ],
  },
  {
    id: '6',
    name: 'Journal',
    completedDates: [
      '2026-07-10',
      '2026-07-18',
      '2026-07-19',
      '2026-07-20',
      '2026-07-21',
    ],
  },
  {
    id: '7',
    name: 'Practice Coding',
    completedDates: [
      '2026-07-11',
      '2026-07-12',
      '2026-07-13',
      '2026-07-14',
      '2026-07-15',
      '2026-07-19',
      '2026-07-20',
    ],
  },
  {
    id: '8',
    name: 'Walk 10,000 Steps',
    completedDates: [
      '2026-07-09',
      '2026-07-10',
      '2026-07-18',
      '2026-07-19',
      '2026-07-20',
    ],
  },
  {
    id: '9',
    name: 'Study a New Language',
    completedDates: ['2026-07-13', '2026-07-14', '2026-07-15', '2026-07-16'],
  },
  {
    id: '10',
    name: 'No Sugary Drinks',
    completedDates: [
      '2026-07-08',
      '2026-07-09',
      '2026-07-10',
      '2026-07-11',
      '2026-07-12',
      '2026-07-19',
      '2026-07-20',
      '2026-07-21',
    ],
  },
];

export function useHabits() {
  const [state, dispatch] = useReducer(reducer, {}, () => {
    const storedState = window.localStorage.getItem('FHT-APP');
    return storedState ? JSON.parse(storedState) : { habits: habits };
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
    window.localStorage.setItem('FHT-APP', JSON.stringify(state));
  }, [state]);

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
