'use client';

import { motion } from 'framer-motion';
import { Flame, Calendar, Trophy } from 'lucide-react';
import { cn } from '@/core/lib/utils';

interface StreakWidgetProps {
  currentStreak: number;
  longestStreak: number;
}

export function StreakWidget({ currentStreak, longestStreak }: StreakWidgetProps) {
  const isActive = currentStreak > 0;

  return (
    <div className="rounded-2xl border border-white/5 bg-card/60 p-5 shadow flex gap-5">
      <div className={cn(
        "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl",
        isActive ? "bg-orange-500/10 text-orange-500" : "bg-white/5 text-muted-foreground"
      )}>
        <Flame className={cn("h-7 w-7", isActive && "animate-pulse")} />
      </div>

      <div className="flex flex-col justify-center">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          {currentStreak} Day{currentStreak !== 1 && 's'} Streak
        </h3>
        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Trophy className="h-3.5 w-3.5" />
            Best: {longestStreak}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            Daily Goal
          </span>
        </div>
      </div>
    </div>
  );
}
