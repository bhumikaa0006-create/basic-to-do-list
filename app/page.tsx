"use client";

import { useEffect, useState } from "react";

import TodoInput from "./components/todoinput";
import TodoList from "./components/todolist";

type Todo = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [task, setTask] = useState("");

  
  useEffect(() => {
    const savedTodos = localStorage.getItem("todos");

    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (!task.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      title: task.trim(),
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);

    setTask("");
  };

  
  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );
  };

  return (
    <main className="min-h-screen bg-[#fafafa] text-[#222]">
      <div className="max-w-xl mx-auto px-5 py-16">

        <h1 className="text-2xl font-medium mb-2">
          Todo
        </h1>

        <p className="text-sm text-gray-400 mb-8">
          Keep track of your tasks.
        </p>

        <TodoInput
          task={task}
          setTask={setTask}
          onAdd={addTodo}
        />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
        />

      </div>
    </main>
  );
}