import { ContextRail } from '@/ui/layout/context-rail';
import { createClient } from '@/infrastructure/auth/server';
import { redirect } from 'next/navigation';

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

  return (
    <div className="flex min-h-screen pl-0 md:pl-16 pb-16 md:pb-0 flex-col md:flex-row bg-[#0B0C10]">
      <ContextRail />
      
      <main className="flex-1 overflow-auto relative">
        {children}
      </main>
    </div>
  );
}
