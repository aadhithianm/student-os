'use client';

import { useState } from 'react';
import { useAction } from 'next-safe-action/hooks';
import { createTaskAction } from '../actions/tasks.actions';
import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { Label } from '@/ui/components/label';
import { Textarea } from '@/ui/components/textarea';
import { Plus, X } from 'lucide-react';

export function CreateTaskForm() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');

  const { execute, isExecuting, result } = useAction(createTaskAction, {
    onSuccess: () => {
      setTitle('');
      setDescription('');
      setDueDate('');
      setOpen(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    execute({
      title: title.trim(),
      description: description.trim() || undefined,
      dueDate: dueDate ? new Date(dueDate).toISOString() : undefined,
    });
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-medium shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
      >
        <Plus className="w-4 h-4" />
        New Task
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-white/10 rounded-2xl p-5 space-y-4 shadow-xl"
    >
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-semibold text-foreground">Create Task</h3>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="p-1.5 rounded-lg hover:bg-white/5 text-muted-foreground transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task-title">Title</Label>
        <Input
          id="task-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Finish lab report section 3"
          required
          autoFocus
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task-desc">Description <span className="text-muted-foreground">(optional)</span></Label>
        <Textarea
          id="task-desc"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more context..."
          rows={2}
          className="resize-none"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="task-due">Due Date <span className="text-muted-foreground">(optional)</span></Label>
        <Input
          id="task-due"
          type="datetime-local"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      {result.serverError && (
        <p className="text-sm text-destructive">{result.serverError}</p>
      )}

      <div className="flex items-center justify-end gap-2 pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={() => setOpen(false)}>
          Cancel
        </Button>
        <Button type="submit" size="sm" disabled={isExecuting || !title.trim()}>
          {isExecuting ? 'Creating...' : 'Create Task'}
        </Button>
      </div>
    </form>
  );
}
