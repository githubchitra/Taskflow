# TaskFlow

A static task management board built for TBI Winter Internship 2026, Weekly Assignment 1. Tasks are stored in your browser; there is no backend.

## Stack
React 18.3, TypeScript, Vite, CSS, React Hooks, Local Storage

## Run
Requires Node.js 18 or newer.

    npm install
    npm run dev       # development server, http://localhost:5173
    npm run build     # type check and production build
    npm run preview   # serve the build

## Features
- Add, complete, reactivate and delete tasks
- All, Active and Done filters with counts, plus total open tasks
- Inline title editing (Edit or double-click; Enter or click away saves, Escape cancels)
- Blank titles rejected; empty-state message for each filter
- Tasks survive a page refresh
- Responsive on desktop and mobile

## Structure
    src/
      App.tsx               task state and update functions
      types.ts              shared types
      styles.css
      main.tsx
      hooks/useLocalStorage.ts
      components/           Header, TaskBoard, TaskList, TaskCard, AddTaskForm
    screenshots/            captured from the running app
    tests_browser.py        optional Playwright checks (Python)
