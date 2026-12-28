interface HeaderProps {
  openCount: number;
  totalCount: number;
}

export default function Header({ openCount, totalCount }: HeaderProps) {
  const done = totalCount - openCount;
  return (
    <header className="header">
      <div>
        <h1>TaskFlow</h1>
        <p>{new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
      </div>
      <div className="summary">
        <p aria-live="polite"><strong>{openCount}</strong> open {openCount === 1 ? 'task' : 'tasks'}</p>
        <progress value={done} max={totalCount || 1} aria-label="Completed tasks" />
        <small>{done} of {totalCount} done</small>
      </div>
    </header>
  );
}
