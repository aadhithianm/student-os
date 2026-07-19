import { TaskItem } from './task-item';

type Task = {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date | null;
  status: 'todo' | 'in_progress' | 'done';
  courseId: string | null;
  course?: { title: string; code: string | null } | null;
};

const STATUS_ORDER: Task['status'][] = ['todo', 'in_progress', 'done'];
const STATUS_HEADING: Record<Task['status'], string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
};

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-white/10 rounded-2xl">
        <p className="text-muted-foreground text-sm">No tasks yet. Create one above to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {STATUS_ORDER.map((status) => {
        const group = tasks.filter((t) => t.status === status);
        if (group.length === 0) return null;
        return (
          <section key={status}>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              {STATUS_HEADING[status]} ({group.length})
            </h3>
            <div className="space-y-2">
              {group.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
