

import { useState, useEffect, useRef } from 'react';
import './App.css';

type Task = {
  id: number;
  name: string;
  priority: string;
};


function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [taskName, setTaskName] = useState('');
  const [taskPriority, setTaskPriority] = useState('Medium');
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editPriority, setEditPriority] = useState('Medium');

  // Benchmarking refs
  const renderStart = useRef<number>(0);
  const updateStart = useRef<number>(0);
  const deleteStart = useRef<number>(0);

  // Initial render benchmark
  useEffect(() => {
    if (tasks.length === 0) {
      // For benchmarking: fill with N tasks and measure render
      // Change N as needed (e.g., 100, 500, 1000)
      const N = 100;
      const initialTasks = Array.from({ length: N }, (_, i) => ({
        id: Date.now() + i,
        name: `Task ${i + 1}`,
        priority: ['High', 'Medium', 'Low'][i % 3],
      }));
      renderStart.current = performance.now();
      setTasks(initialTasks);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0 && renderStart.current) {
      // Only log once after initial fill
      console.log('Initial render time (ms):', performance.now() - renderStart.current);
      renderStart.current = 0;
    }
  }, [tasks]);

  // Update benchmark
  const handleUpdateMany = () => {
    if (tasks.length < 50) return;
    updateStart.current = performance.now();
    setTasks((prev) =>
      prev.map((t, i) =>
        i < 50 ? { ...t, name: t.name + ' (updated)' } : t
      )
    );
    setTimeout(() => {
      if (updateStart.current) {
        console.log('Update 50 tasks time (ms):', performance.now() - updateStart.current);
        updateStart.current = 0;
      }
    }, 0);
  };

  // Delete benchmark
  const handleDeleteMany = () => {
    if (tasks.length < 50) return;
    deleteStart.current = performance.now();
    setTasks((prev) => prev.slice(50));
    setTimeout(() => {
      if (deleteStart.current) {
        console.log('Delete 50 tasks time (ms):', performance.now() - deleteStart.current);
        deleteStart.current = 0;
      }
    }, 0);
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskName.trim()) return;
    setTasks([
      ...tasks,
      { id: Date.now(), name: taskName.trim(), priority: taskPriority },
    ]);
    setTaskName('');
    setTaskPriority('Medium');
  };

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleEdit = (task: Task) => {
    setEditId(task.id);
    setEditName(task.name);
    setEditPriority(task.priority);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId === null || !editName.trim()) return;
    setTasks(tasks.map((t) => (t.id === editId ? { ...t, name: editName.trim(), priority: editPriority } : t)));
    setEditId(null);
    setEditName('');
    setEditPriority('Medium');
  };

  return (
    <div className="todo-app">
      <h1>React To-Do List</h1>
      <form onSubmit={handleAddTask} className="todo-form">
        <input
          type="text"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          placeholder="Task name"
          required
        />
        <select value={taskPriority} onChange={(e) => setTaskPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        <button type="submit">Add Task</button>
      </form>

      <div style={{ margin: '1em 0' }}>
        <button onClick={handleUpdateMany}>Update 50 Tasks</button>
        <button onClick={handleDeleteMany} style={{ marginLeft: 8 }}>Delete 50 Tasks</button>
      </div>

      <ul className="todo-list">
        {tasks.map((task) => (
          <li key={task.id} className={`priority-${task.priority.toLowerCase()}`}>
            {editId === task.id ? (
              <form onSubmit={handleUpdate} className="edit-form">
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                />
                <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)}>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </select>
                <button type="submit">Save</button>
                <button type="button" onClick={() => setEditId(null)}>
                  Cancel
                </button>
              </form>
            ) : (
              <>
                <span>
                  <strong>{task.name}</strong> ({task.priority})
                </span>
                <button onClick={() => handleEdit(task)}>Edit</button>
                <button onClick={() => handleDelete(task.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
