import Header from './components/Header';
import TaskBoard from './components/TaskBoard';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Task } from './types';

const isTaskArray = (v: unknown): v is Task[] =>
  Array.isArray(v) &&
  v.every((t) => typeof t?.id === 'string' && typeof t.title === 'string' &&
    typeof t.done === 'boolean' && typeof t.createdAt === 'number');

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow.tasks', [], isTaskArray);
  const openCount = tasks.filter((t) => !t.done).length;

  const addTask = (title: string) =>
    setTasks((prev) => [
      { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, title, done: false, createdAt: Date.now() },
      ...prev,
    ]);
  const toggleTask = (id: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTask = (id: string) => setTasks((prev) => prev.filter((t) => t.id !== id));
  const renameTask = (id: string, title: string) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));

  return (
    <div className="app">
      <Header openCount={openCount} totalCount={tasks.length} />
      <TaskBoard tasks={tasks} onAdd={addTask} onToggle={toggleTask} onDelete={deleteTask} onRename={renameTask} />
    </div>
  );
}
