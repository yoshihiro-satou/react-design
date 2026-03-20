import React, { useState, useEffect } from 'react'
import TaskFormPresenter from '../TaskList/TaskFormPresenter';
import type { Task } from '../../domain/Task'
import TaskListPresenter from '../TaskList/TaskListPresenter';

const TaskListContainer: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const seveTasks = localStorage.getItem("tesks");
    return seveTasks ? JSON.parse(seveTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  },[tasks]);

  const handleToggleTask = (id: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed} : task
      )
    );
  };
  const handleDeleteTask = (id: string) => {
    setTasks((prevTask) => prevTask.filter((task) => task.id === id))
  }

  const handleAddTask = (title: string, priority: Task["priority"]) => {
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      completed: false,
      priority
    };

    setTasks((prevTask) => [newTask, ...prevTask]);
  }

  return (
    <div className='tasks-container'>
      <TaskFormPresenter onAddTask={handleAddTask} />
      <TaskListPresenter
        tasks={tasks}
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
      />
    </div>
  )
}
export default TaskListContainer;
