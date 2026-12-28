import { useRef, useState } from 'react';
import type { Task, TaskActions } from '../types';

interface TaskCardProps extends TaskActions {
  task: Task;
}

export default function TaskCard({ task, onToggle, onDelete, onRename }: TaskCardProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);
  const cancelled = useRef(false);

  function startEdit() {
    cancelled.current = false;
    setDraft(task.title);
    setEditing(true);
  }

  function finishEdit() {
    const clean = draft.trim();
    if (!cancelled.current && clean) onRename(task.id, clean); // blank keeps the old title
    setEditing(false);
  }

  return (
    <li className={task.done ? 'card done' : 'card'}>
      <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${task.done ? 'active' : 'done'}`} />
      <div className="body">
        {editing ? (
          <input className="edit" autoFocus value={draft} maxLength={120} aria-label="Edit task title"
            onChange={(e) => setDraft(e.target.value)} onBlur={finishEdit}
            onKeyDown={(e) => {
              if (e.key === 'Escape') cancelled.current = true;
              if (e.key === 'Enter' || e.key === 'Escape') finishEdit();
            }} />
        ) : (
          <span className="title" onDoubleClick={startEdit}>{task.title}</span>
        )}
        <small>{task.done ? 'Done' : 'Active'}, added {new Date(task.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</small>
      </div>
      <button className="ghost" onClick={startEdit} aria-label={`Edit "${task.title}"`}>Edit</button>
      <button className="ghost danger" onClick={() => onDelete(task.id)} aria-label={`Delete "${task.title}"`}>Delete</button>
    </li>
  );
}
