# Focus & Habit Tracker

A modern habit tracking and focus timer application built with **React**, **TypeScript**, and **Tailwind CSS**. It helps users build consistent habits, stay focused with a Pomodoro-style timer, and track daily progress—all with persistent local storage and a responsive interface.

---

## 🚀 Live Demo

🔗 <https://focus-habit-tracker-x.vercel.app/>

---

## 📸 Screenshots

![Focus & Habit Tracker](./docs/screenshot-1.png)
![Focus & Habit Tracker](./docs/screenshot-2.png)
![Focus & Habit Tracker](./docs/screenshot-3.png)
![Focus & Habit Tracker](./docs/screenshot-4.png)
![Focus & Habit Tracker](./docs/screenshot-5.png)
![Focus & Habit Tracker](./docs/screenshot-6.png)
![Focus & Habit Tracker](./docs/screenshot-7.png)

---

## ✨ Features

### Habit Tracking

- Add new habits
- Prevent duplicate habit names
- Mark habits as completed for today
- Automatically calculate current streaks
- Persist data using Local Storage

### Focus Timer

- Start, pause, and reset timer
- Session countdown
- Clean interval management using React hooks

### Statistics

- View the last 7 days of habit completions
- Simple visual progress bars

### User Experience

- Responsive design
- Dark mode with persistent preference
- Accessible form controls
- Loading state
- Empty state
- Client-side validation using Zod

### Quality

- Type-safe with TypeScript
- Unit tests for streak calculation using Vitest

---

## 🛠 Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

### Routing

- React Router

### Validation

- Zod

### Testing

- Vitest

### Icons

- Lucide React

### State Management

- React Hooks (`useReducer`, `useState`, `useEffect`)

### Persistence

- Local Storage

---

## 📁 Project Structure

```text
src/
├── components/
├── hooks/
├── pages/
├── schemas/
├── types/
├── utils/
└── main.tsx
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/x14kernal/focus-habit-tracker.git
```

Navigate into the project:

```bash
cd focus-habit-tracker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Run tests:

```bash
npx vitest
```

---

## 📦 Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

---

## 🎯 Definition of Done

- [x] Add new habits
- [x] Mark habits as completed for today
- [x] Calculate and display habit streaks
- [x] Persist data with Local Storage
- [x] Focus timer supports start, pause, and reset
- [x] Statistics panel displays the last 7 days
- [x] Dark mode persists between sessions
- [x] Form validation using Zod
- [x] Loading state implemented
- [x] Empty state implemented
- [x] Responsive design
- [x] Accessible keyboard navigation
- [x] Unit tests for streak calculation
- [x] Deployed to Vercel
- [x] README includes screenshot and live demo

---

## 📚 What I Learned

During this project I practiced:

- Building reusable React components
- Managing complex state with `useReducer`
- Creating custom React hooks
- Client-side validation with Zod
- Routing with React Router
- Responsive design with Tailwind CSS
- Writing unit tests with Vitest
- Working with GitHub Issues, feature branches, Pull Requests, and Git workflow
- Deploying a React application to Vercel

---

## 📄 License

This project is open source and available under the MIT License.
