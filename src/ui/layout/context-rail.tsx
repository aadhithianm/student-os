"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Brain, Briefcase, Settings, User, Calendar, BarChart3 } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Home', href: '/dashboard', icon: Home },
  { name: 'Calendar', href: '/dashboard/calendar', icon: Calendar },
  { name: 'Knowledge Graph', href: '/dashboard/knowledge', icon: Brain },
  { name: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { name: 'Career', href: '/dashboard/career', icon: Briefcase },
];

const bottomItems = [
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  { name: 'Profile', href: '/dashboard/profile', icon: User },
];

export function ContextRail() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop Left Context Rail */}
      <nav className="fixed left-0 top-0 bottom-0 w-16 hidden md:flex flex-col items-center py-6 bg-background/80 backdrop-blur-md border-r border-white/5 z-40 gap-8">
        {/* Brand/Logo Area */}
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-bold shadow-lg shadow-primary/20 shrink-0">
          S
        </div>

        {/* Main Navigation */}
        <div className="flex-1 flex flex-col items-center gap-4 w-full mt-4">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href + '/'));
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative group w-10 h-10 flex items-center justify-center rounded-xl outline-none shrink-0"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeRail"
                    className="absolute inset-0 bg-white/10 rounded-xl border border-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    "w-5 h-5 relative z-10 transition-colors duration-200",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
                
                {/* Desktop Tooltip */}
                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-card border border-white/10 rounded-md text-xs font-medium opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 whitespace-nowrap shadow-xl">
                  {item.name}
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col items-center gap-4 w-full shrink-0">
          {bottomItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative group w-10 h-10 flex items-center justify-center rounded-xl outline-none"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeRail"
                    className="absolute inset-0 bg-white/10 rounded-xl border border-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    "w-5 h-5 relative z-10 transition-colors duration-200",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
                
                {/* Desktop Tooltip */}
                <div className="absolute left-full ml-3 px-2.5 py-1.5 bg-card border border-white/10 rounded-md text-xs font-medium opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 z-50 whitespace-nowrap shadow-xl">
                  {item.name}
                </div>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar with Horizontal Scrolling */}
      <nav className="fixed bottom-0 left-0 right-0 h-16 flex md:hidden flex-row items-center px-4 bg-background/95 backdrop-blur-md border-t border-white/5 z-40 overflow-x-auto overflow-y-hidden snap-x snap-mandatory scrollbar-none pb-safe">
        <div className="flex w-max min-w-full justify-around items-center gap-4 px-2">
          {[...navItems, ...bottomItems].map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href + '/'));
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className="relative group w-12 h-12 flex items-center justify-center rounded-xl outline-none shrink-0 snap-center"
              >
                {isActive && (
                  <motion.div
                    layoutId="activeRailMobile"
                    className="absolute inset-0 bg-white/10 rounded-xl border border-white/10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon
                  className={cn(
                    "w-5 h-5 relative z-10 transition-colors duration-200",
                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                  )}
                />
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
