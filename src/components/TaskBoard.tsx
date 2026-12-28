import { useState } from 'react';
import type { Filter, Task, TaskActions } from '../types';
import AddTaskForm from './AddTaskForm';
import TaskList from './TaskList';

interface TaskBoardProps extends TaskActions {
  tasks: Task[];
  onAdd: (title: string) => void;
}

const FILTERS: { value: Filter; label: string; empty: string }[] = [
  { value: 'all', label: 'All', empty: 'No tasks yet. Add your first one above.' },
  { value: 'active', label: 'Active', empty: 'No active tasks. You are all caught up.' },
  { value: 'done', label: 'Done', empty: 'Nothing finished yet. Tick a task to see it here.' },
];

export default function TaskBoard({ tasks, onAdd, ...actions }: TaskBoardProps) {
  const [filter, setFilter] = useState<Filter>('all');
  // Derived from state on each render, so it can never get out of sync.
  const matches = (f: Filter) => tasks.filter((t) => f === 'all' || t.done === (f === 'done'));
  const current = FILTERS.find((f) => f.value === filter)!;

  return (
    <main className="board">
      <AddTaskForm onAdd={onAdd} />
      <nav className="tabs" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button key={f.value} aria-pressed={filter === f.value} onClick={() => setFilter(f.value)}>
            {f.label} <span>{matches(f.value).length}</span>
          </button>
        ))}
      </nav>
      <TaskList tasks={matches(filter)} emptyMessage={current.empty} {...actions} />
    </main>
  );
}
