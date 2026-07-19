'use client';

import { useAction } from 'next-safe-action/hooks';
import { updateTaskStatusAction, deleteTaskAction } from '../actions/tasks.actions';
import { Trash2, Clock, BookOpen, CheckCircle2, Circle, ArrowRightCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@/ui/components/dropdown-menu';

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

  const handleStatusChange = (status: Task['status']) => {
    cycleStatus({ id: task.id, status });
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
      {/* Status toggle dropdown */}
      <DropdownMenu>
        <DropdownMenuTrigger disabled={isCycling} className="mt-0.5 outline-none flex items-center justify-center transition-all hover:scale-110">
          {task.status === 'todo' && <Circle className="w-5 h-5 text-muted-foreground/60 hover:text-primary" />}
          {task.status === 'in_progress' && <ArrowRightCircle className="w-5 h-5 text-primary" />}
          {task.status === 'done' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          <DropdownMenuItem onClick={() => handleStatusChange('todo')} className="text-muted-foreground">
            <Circle className="w-4 h-4 mr-2" /> To Do
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleStatusChange('in_progress')} className="text-primary">
            <ArrowRightCircle className="w-4 h-4 mr-2" /> In Progress
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => handleStatusChange('done')} className="text-emerald-500">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Done
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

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
        className="opacity-100 md:opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive outline-none focus-visible:ring-2 focus-visible:ring-destructive"
        title="Delete task"
      >
        <Trash2 className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
