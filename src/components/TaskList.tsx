import type { Task, TaskActions } from '../types';
import TaskCard from './TaskCard';

interface TaskListProps extends TaskActions {
  tasks: Task[];
  emptyMessage: string;
}

export default function TaskList({ tasks, emptyMessage, ...actions }: TaskListProps) {
  if (tasks.length === 0) return <p className="empty">{emptyMessage}</p>;
  return (
    <ul className="list">
      {tasks.map((task) => <TaskCard key={task.id} task={task} {...actions} />)}
    </ul>
  );
}
