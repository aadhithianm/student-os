import { Sidebar } from '@/ui/layout/sidebar';
import { Topbar } from '@/ui/layout/topbar';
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

  // We map the user from Supabase to match the expected props for UserNav/Topbar
  const sessionUser = {
    email: user.email,
    full_name: user.user_metadata?.full_name,
    avatar_url: user.user_metadata?.avatar_url,
  };

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <Sidebar className="hidden md:block w-64 shrink-0" />
      
      <div className="flex-1 flex flex-col">
        {/* Top Navigation */}
        <Topbar user={sessionUser} />
        
        {/* Main Content Area */}
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
