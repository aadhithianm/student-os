import { createClient } from '@/infrastructure/auth/server';
import { TasksRepository } from '@/features/tasks/repositories/tasks.repository';
import { TaskList } from '@/features/tasks/components/task-list';
import { CreateTaskForm } from '@/features/tasks/components/create-task-form';
import { CheckSquare } from 'lucide-react';

export const metadata = {
  title: 'Tasks — Student OS',
  description: 'Manage your assignments, labs, and study goals.',
};

export default async function TasksPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Layout auth-guards before this page renders; this is a safety fallback.
  const tasks = user ? await TasksRepository.getTasksByUserId(user.id) : [];

  return (
    <div className="max-w-3xl mx-auto px-8 pt-20 pb-24">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground flex items-center gap-3">
            <CheckSquare className="w-8 h-8 text-primary" />
            Tasks
          </h1>
          <p className="text-muted-foreground mt-2">
            {tasks.length > 0
              ? `${tasks.filter((t) => t.status !== 'done').length} active · ${tasks.filter((t) => t.status === 'done').length} done`
              : 'Track assignments, labs, and study goals.'}
          </p>
        </div>

        <CreateTaskForm />
      </div>

      {/* Task list rendered by status group */}
      <TaskList tasks={tasks} />
    </div>
  );
}
