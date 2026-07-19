'use client';

import { useAction } from 'next-safe-action/hooks';
import { updateTaskStatusAction, deleteTaskAction } from '../actions/tasks.actions';
import { Trash2, Clock, BookOpen } from 'lucide-react';

type Task = {
  id: string;
  title: string;
  description: string | null;
  dueDate: Date | null;
  status: 'todo' | 'in_progress' | 'done';
  courseId: string | null;
  course?: { title: string; code: string | null } | null;
};

const STATUS_CYCLE: Record<Task['status'], Task['status']> = {
  todo: 'in_progress',
  in_progress: 'done',
  done: 'todo',
};

const STATUS_LABEL: Record<Task['status'], string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  done: 'Done',
};

const STATUS_COLOR: Record<Task['status'], string> = {
  todo: 'bg-muted text-muted-foreground',
  in_progress: 'bg-primary/10 text-primary',
  done: 'bg-emerald-500/10 text-emerald-400',
};

export function TaskItem({ task }: { task: Task }) {
  const { execute: cycleStatus, isExecuting: isCycling } = useAction(updateTaskStatusAction);
  const { execute: deleteTask, isExecuting: isDeleting } = useAction(deleteTaskAction);

  const handleStatusClick = () => {
    cycleStatus({ id: task.id, status: STATUS_CYCLE[task.status] });
  };

  const handleDelete = () => {
    deleteTask({ id: task.id });
  };

  const isDone = task.status === 'done';

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-xl border transition-all group ${
        isDone ? 'border-white/5 bg-background/20 opacity-60' : 'border-white/5 bg-card hover:border-white/10'
      }`}
    >
      {/* Status toggle circle */}
      <button
        onClick={handleStatusClick}
        disabled={isCycling}
        className={`mt-0.5 w-5 h-5 rounded-full border-2 shrink-0 transition-all flex items-center justify-center ${
          isDone
            ? 'bg-emerald-500/80 border-emerald-500'
            : 'border-muted-foreground/40 hover:border-primary'
        }`}
        title={`Mark as ${STATUS_CYCLE[task.status]}`}
      >
        {isDone && (
          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-medium leading-snug ${isDone ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
          {task.title}
        </p>

        {task.description && (
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{task.description}</p>
        )}

        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${STATUS_COLOR[task.status]}`}>
            {STATUS_LABEL[task.status]}
          </span>

          {task.dueDate && (
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Clock className="w-3 h-3" />
              {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </span>
          )}

          {task.course && (
            <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <BookOpen className="w-3 h-3" />
              {task.course.code ?? task.course.title}
            </span>
          )}
        </div>
      </div>

      {/* Delete button */}
      <button
        onClick={handleDelete}
        disabled={isDeleting}
        className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive"
        title="Delete task"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
