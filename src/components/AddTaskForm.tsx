import { useState, type FormEvent } from 'react';

interface AddTaskFormProps {
  onAdd: (title: string) => void;
}

export default function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const clean = title.trim();
    if (!clean) return setError('Enter a task title before adding.');
    onAdd(clean);
    setTitle('');
    setError('');
  }

  return (
    <form className="add" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-task">New task</label>
      <div className="add-row">
        <input id="new-task" value={title} maxLength={120} placeholder="What needs doing?"
          aria-invalid={!!error} onChange={(e) => { setTitle(e.target.value); setError(''); }} />
        <button type="submit" className="primary">Add task</button>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
    </form>
  );
}
