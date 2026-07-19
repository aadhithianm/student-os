import { ContextRail } from '@/ui/layout/context-rail';
import { CommandPalette } from '@/ui/layout/command-palette';
import { QuickCaptureFAB } from '@/ui/components/quick-capture-fab';
import { createClient } from '@/infrastructure/auth/server';
import { redirect } from 'next/navigation';
import { CoursesRepository } from '@/features/courses/repositories/courses.repository';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const courses = await CoursesRepository.getEnrolledCourses(user.id);

  return (
    <div className="flex min-h-screen pl-0 md:pl-16 pb-16 md:pb-0 flex-col md:flex-row bg-background">
      <ContextRail />
      
      <main className="flex-1 overflow-auto relative">
        {children}
      </main>

      <CommandPalette />
      <QuickCaptureFAB courses={courses} />
    </div>
  );
}