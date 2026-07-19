import { ExternalLink, GitBranch, FolderKanban } from 'lucide-react';
import Link from 'next/link';
import { buttonVariants } from '@/ui/components/button';
import { cn } from '@/core/lib/utils';

interface ProjectCardProps {
  project: {
    id: string;
    title: string;
    description: string;
    techStack: string[];
    projectUrl: string | null;
    githubUrl: string | null;
  };
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow flex flex-col p-6 h-full transition-all hover:shadow-md">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <FolderKanban className="w-5 h-5" />
        </div>
        <h3 className="font-semibold text-lg leading-none tracking-tight line-clamp-1 flex-1">
          {project.title}
        </h3>
      </div>
      
      <p className="text-sm text-muted-foreground flex-1 line-clamp-3 mb-6">
        {project.description}
      </p>

      {project.techStack.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center gap-3 pt-4 border-t border-border/50">
        {project.projectUrl && (
          <Link
            href={project.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'default', size: 'sm' }), 'flex-1')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Live Demo
          </Link>
        )}
        {project.githubUrl && (
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'flex-1')}
          >
            <GitBranch className="w-4 h-4 mr-2" />
            GitHub
          </Link>
        )}
      </div>
    </div>
  );
}
