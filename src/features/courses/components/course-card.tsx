import { BookOpen } from 'lucide-react';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string | null;
    credits: number;
    status?: 'active' | 'completed' | 'dropped';
  };
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow flex flex-col p-6 h-full">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold leading-none tracking-tight line-clamp-1">
            {course.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {course.credits} Credits
          </p>
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground flex-1 line-clamp-3 mb-4">
        {course.description || 'No description provided.'}
      </p>

      {course.status && (
        <div className="mt-auto">
          <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            {course.status}
          </span>
        </div>
      )}
    </div>
  );
}
