'use client';

import { Menu } from 'lucide-react';
import { Button } from '@/ui/components/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from '@/ui/components/sheet';
import { Sidebar } from './sidebar';
import { UserNav } from './user-nav';

interface TopbarProps {
  user: any;
}

export function Topbar({ user }: TopbarProps) {
  return (
    <div className="flex h-14 items-center border-b px-4 lg:px-6">
      {/* Mobile Menu */}
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="ghost" size="icon" className="md:hidden mr-2">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          }
        />
        <SheetContent side="left" className="p-0">
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <Sidebar className="w-full border-none" />
        </SheetContent>
      </Sheet>

      {/* Breadcrumbs or Page Title could go here */}
      <div className="flex-1">
        {/* Placeholder for Breadcrumbs */}
      </div>

      <div className="ml-auto flex items-center space-x-4">
        <UserNav user={user} />
      </div>
    </div>
  );
}
