"use client";

import React from "react";
import { cn } from "@/core/lib/utils";
import { motion } from "framer-motion";
import { Clock } from "lucide-react";

interface TimelineItemProps {
  title: string;
  time: string;
  duration?: string;
  type: "class" | "lab" | "meeting" | "deadline";
  isActive?: boolean;
  isPast?: boolean;
}

export function TimelineItem({ title, time, duration, type, isActive, isPast }: TimelineItemProps) {
  return (
    <div className={cn("relative flex gap-6 pb-8 group", isPast && "text-muted-foreground/60 grayscale-[50%]")}>
      {/* Line connecting items */}
      <div className="absolute left-[11px] top-6 bottom-0 w-[2px] bg-white/5 group-last:bg-transparent" />
      
      {/* Glowing Dot for Active, Dim for past */}
      <div className="relative mt-1 flex-shrink-0 z-10">
        <div className={cn(
          "w-6 h-6 rounded-full flex items-center justify-center border-2",
          isActive ? "border-primary bg-primary/20" : "border-white/10 bg-background"
        )}>
          {isActive && (
            <motion.div 
              layoutId="activePulse"
              className="w-2 h-2 rounded-full bg-primary"
              initial={{ scale: 0.8 }}
              animate={{ scale: [0.8, 1.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 2 }}
            />
          )}
        </div>
      </div>
      
      {/* Content */}
      <div className={cn(
        "flex-1 rounded-2xl border p-4 transition-all duration-300",
        isActive ? "border-primary/50 bg-primary/5 shadow-lg shadow-primary/10" : "border-white/5 bg-card hover:border-white/20"
      )}>
        <div className="flex justify-between items-start mb-1">
          <h4 className={cn("font-medium", isActive ? "text-primary" : "text-foreground")}>{title}</h4>
          <span className="text-xs font-medium px-2 py-1 rounded-md bg-white/5 text-muted-foreground uppercase tracking-wider">
            {type}
          </span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground mt-2">
          <Clock className="w-4 h-4 mr-1.5 opacity-70" />
          {time} {duration && <span className="mx-1">•</span>} {duration}
        </div>
      </div>
    </div>
  );
}
