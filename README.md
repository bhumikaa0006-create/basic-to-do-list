# To-Do List

A simple, responsive to-do list built with Next.js, React, and Tailwind CSS. Tasks can be added, marked complete, and restored from browser storage.

## Features

- Add tasks with the **Add** button or the Enter key
- Mark tasks as complete or undo completion
- Automatically save tasks in browser `localStorage`
- Restore saved tasks when the page is refreshed
- Responsive interface with a minimal design

## Tech Stack

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |

## Project Structure

```text
app/
  components/
    todoinput.tsx   # Task input and add button
    todoitem.tsx    # Individual task row
    todolist.tsx    # Task list rendering
  globals.css       # Global and Tailwind styles
  layout.tsx        # Root layout and fonts
  page.tsx          # Main to-do state and interactions
```

## How It Works

Tasks are stored as an array in the `todos` local storage key. The app loads existing tasks on startup and updates local storage whenever the task list changes.
