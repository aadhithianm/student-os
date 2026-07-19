import { createClient } from '@/infrastructure/auth/server';
import { CareerRepository } from '@/features/career/repositories/career.repository';
import { JobBoard } from '@/features/career/components/job-board';
import { CreateApplicationSheet } from '@/features/career/components/create-application-sheet';

export default async function CareerPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const applications = user ? await CareerRepository.getApplicationsByUserId(user.id) : [];

  return (
    <div className="space-y-8 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Career & Internships</h1>
          <p className="text-muted-foreground mt-2">
            Track your job applications and move them through the pipeline.
          </p>
        </div>
        
        {user && <CreateApplicationSheet />}
      </div>

      <div className="flex-1">
        <JobBoard applications={applications} />
      </div>
    </div>
  );
}
