# Project brief: Focus & Habit Tracker

**Problem it solves:** helps someone build daily habits and focus better, by tracking streaks and running short timed focus sessions.

**Must-have features:**

1. Add a new habit by name.
2. Mark a habit as done for today, and see it un-done if clicked again.
3. See a current streak count for each habit.
4. Use a focus timer with start, pause, and reset.
5. See simple stats: completions over the last 7 days.
6. Switch between light and dark mode, and have the app remember the choice.
7. All data is saved in the browser (`localStorage`) and still there after closing the tab.

**Nice-to-have features:**

- Edit or delete an existing habit.
- A sound or notification when the focus timer ends.
- A weekly (not just daily) stats view.

**Data shape:**

```ts
interface Habit {
  id: string;
  name: string;
  completedDates: string[]; // ISO date strings, e.g. "2026-07-14"
}
```

**Definition of Done:**

- [ ] Can add a habit and see it appear in the list immediately.
- [ ] Can mark today done/not-done, and the streak number updates correctly.
- [ ] Refreshing the page keeps all habits and their history.
- [ ] Focus timer counts down correctly and can be paused and reset.
- [ ] Stats panel shows the last 7 days, even with zero data.
- [ ] Dark mode toggle works and is remembered after a refresh.
- [ ] App is deployed and the live link works on a phone browser too.
- [ ] README is complete with a screenshot and the live link.
