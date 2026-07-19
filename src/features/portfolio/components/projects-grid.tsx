import { ProjectCard } from './project-card';

interface ProjectsGridProps {
  projects: Array<{
    id: string;
    title: string;
    description: string;
    techStack: string[];
    projectUrl: string | null;
    githubUrl: string | null;
  }>;
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  if (!projects.length) {
    return (
      <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-lg bg-card text-card-foreground">
        <p className="text-muted-foreground text-center">
          You haven't added any projects to your portfolio yet. <br />
          Showcase your skills to stand out to employers!
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
