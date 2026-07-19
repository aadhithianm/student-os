import { createClient } from '@/infrastructure/auth/server';
import { PortfolioRepository } from '@/features/portfolio/repositories/portfolio.repository';
import { ProjectsGrid } from '@/features/portfolio/components/projects-grid';
import { CreateProjectSheet } from '@/features/portfolio/components/create-project-sheet';

export default async function PortfolioPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const projects = user ? await PortfolioRepository.getProjectsByUserId(user.id) : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio</h1>
          <p className="text-muted-foreground mt-2">
            Showcase your projects and technical skills.
          </p>
        </div>
        
        {user && <CreateProjectSheet />}
      </div>

      <ProjectsGrid projects={projects} />
    </div>
  );
}
