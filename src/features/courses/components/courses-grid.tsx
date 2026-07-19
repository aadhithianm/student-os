import { CourseCard } from './course-card';

interface CoursesGridProps {
  courses: Array<{
    id: string;
    title: string;
    description: string | null;
    credits: number;
    status?: 'active' | 'completed' | 'dropped';
  }>;
}

export function CoursesGrid({ courses }: CoursesGridProps) {
  if (!courses.length) {
    return (
      <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-lg">
        <p className="text-muted-foreground">You are not enrolled in any courses yet.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
