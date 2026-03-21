import React, { useState, useEffect } from 'react';
import { TaskContext } from './TasskContext';
import type { ReactNode } from "react";
import type { Task } from '../domain/Task'

interface TaskProviderProps {
  children: ReactNode
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const seveTask = localStorage.getitem("tasks");
    return seveTask ? JSON.parse(seveTask) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks]);

  const addTask = (title: string, priority: Task["priority"]) => {
    if(title.trim()) {
      const newTask: Task = {
        id: Date.now().toString(),
        title,
        completed: false,
        priority
      };
      setTasks((prev) => [...prev, newTask]);
    }
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
      task.id ===id ? {...task, completed: !task.completed } : task)
    )
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id))
  };

  const value = {
    tasks,
    addTask,
    toggleTask,
    deleteTask,
  }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}
