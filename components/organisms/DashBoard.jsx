"use client";

import { useEffect, useState } from "react";
import Title from "../atoms/Title";
import TaskForm from "../molecules/TaskForm";
import TaskList from "./TaskList";
import TaskActions from "../molecules/TaskActions";

const STORAGE_KEY = "lista-quehaceres-items";

const seedTasks = [
  { id: 1, text: "Ir al supermercado", done: true },
  { id: 2, text: "Pagar plan de Internet", done: true },
  { id: 3, text: "Terminar proyecto de UX", done: false },
  { id: 4, text: "Estudiar para examen de Francés", done: false },
  { id: 5, text: "Pintar el patio", done: false },
];

export default function DashBoard() {
  const [tasks, setTasks] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  // Carga inicial desde localStorage (solo en el navegador)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      setTasks(raw ? JSON.parse(raw) : seedTasks);
    } catch {
      setTasks(seedTasks);
    }
    setHydrated(true);
  }, []);

  // Guarda cada vez que cambian las tareas
  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, hydrated]);

  function addTask(text) {
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  }

  function removeTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearAll() {
    setTasks([]);
  }

  function clearDone() {
    setTasks((prev) => prev.filter((t) => !t.done));
  }

  return (
    <div className="w-full max-w-md bg-slate-700 rounded-md p-8 shadow-2xl">
      <Title>Lista de quehaceres</Title>
      <TaskForm onAdd={addTask} />
      <TaskList tasks={tasks} onToggle={toggleTask} onRemove={removeTask} />
      <TaskActions onClearAll={clearAll} onClearDone={clearDone} />
    </div>
  );
}
