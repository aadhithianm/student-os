import { ContextRail } from '@/ui/layout/context-rail';
import { Header } from '@/ui/layout/header';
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
      
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto relative px-4 md:px-8 py-6">
          {children}
        </main>
      </div>

      <CommandPalette />
      <QuickCaptureFAB courses={courses} />
    </div>
  );
}