import { createClient } from '@/infrastructure/auth/server';
import { CoursesRepository } from '@/features/courses/repositories/courses.repository';
import { CoursesGrid } from '@/features/courses/components/courses-grid';
import { CreateCourseSheet } from '@/features/courses/components/create-course-sheet';

export default async function CoursesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const enrolledCourses = user ? await CoursesRepository.getEnrolledCourses(user.id) : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Courses</h1>
          <p className="text-muted-foreground mt-2">
            View and manage all your enrolled courses.
          </p>
        </div>
        
        {user && <CreateCourseSheet />}
      </div>

      <CoursesGrid courses={enrolledCourses} />
    </div>
  );
}
