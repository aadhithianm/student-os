'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/core/lib/utils';
import { buttonVariants } from '@/ui/components/button';
import { ScrollArea } from '@/ui/components/scroll-area';
import { BookOpen, Home, Settings, FolderKanban, FileText, Target, Briefcase } from 'lucide-react';

const sidebarNavItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: Home,
  },
  {
    title: 'Courses',
    href: '/dashboard/courses',
    icon: BookOpen,
  },
  {
    title: 'Knowledge Base',
    href: '/dashboard/notes',
    icon: FileText,
  },
  {
    title: 'Skills',
    href: '/dashboard/skills',
    icon: Target,
  },
  {
    title: 'Portfolio',
    href: '/dashboard/portfolio',
    icon: FolderKanban,
  },
  {
    title: 'Career',
    href: '/dashboard/career',
    icon: Briefcase,
  },
  {
    title: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
];

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={cn('pb-12 h-screen border-r', className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
            Student OS
          </h2>
          <div className="space-y-1">
            {sidebarNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  buttonVariants({ variant: pathname === item.href ? 'secondary' : 'ghost' }),
                  'w-full justify-start',
                  pathname === item.href && 'bg-secondary'
                )}
              >
                <item.icon className="mr-2 h-4 w-4" />
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

