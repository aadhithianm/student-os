import { createClient } from '@/infrastructure/auth/server';
import { CoursesRepository } from '@/features/courses/repositories/courses.repository';
import { CoursesGrid } from '@/features/courses/components/courses-grid';

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const enrolledCourses = user ? await CoursesRepository.getEnrolledCourses(user.id) : [];
  const activeCourses = enrolledCourses.filter(c => c.status === 'active');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Welcome back, {user?.user_metadata?.full_name || 'Student'}! Here's an overview of your progress.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <h3 className="font-semibold leading-none tracking-tight">Active Courses</h3>
          <p className="text-2xl font-bold mt-2">{activeCourses.length}</p>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <h3 className="font-semibold leading-none tracking-tight">Total Enrolled</h3>
          <p className="text-2xl font-bold mt-2">{enrolledCourses.length}</p>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <h3 className="font-semibold leading-none tracking-tight">Assignments Due</h3>
          <p className="text-2xl font-bold mt-2">0</p>
        </div>
        <div className="rounded-xl border bg-card text-card-foreground shadow p-6">
          <h3 className="font-semibold leading-none tracking-tight">GPA</h3>
          <p className="text-2xl font-bold mt-2">--</p>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold tracking-tight mb-4">Your Active Courses</h2>
        <CoursesGrid courses={activeCourses} />
      </div>
    </div>
  );
}
