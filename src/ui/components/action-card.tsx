"use client";

import React from "react";
import { cn } from "@/core/lib/utils";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, ChevronRight } from "lucide-react";

interface ActionCardProps {
  title: string;
  description: React.ReactNode;
  type: "ai-insight" | "task" | "deadline" | "revision";
  icon?: React.ReactNode;
  actionText?: string;
  onClick?: () => void;
}

export function ActionCard({ title, description, type, icon, actionText, onClick }: ActionCardProps) {
  const isAI = type === "ai-insight";

  return (
    <motion.div
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
      whileHover={{ y: -2 }}
      className={cn(
        "group relative flex flex-col p-5 rounded-2xl border transition-all duration-300 overflow-hidden text-left",
        onClick ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" : "",
        isAI 
          ? "bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-background border-indigo-500/20 hover:border-indigo-500/40" 
          : "bg-card border-white/5 hover:border-white/15"
      )}
      onClick={onClick}
    >
      {/* Subtle background glow for AI cards */}
      {isAI && (
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none" />
      )}

      <div className="flex items-start justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-10 h-10 rounded-xl flex items-center justify-center",
            isAI ? "bg-indigo-500/20 text-indigo-400" : "bg-white/5 text-muted-foreground"
          )}>
            {isAI ? <Sparkles className="w-5 h-5" /> : icon ? icon : <CheckCircle2 className="w-5 h-5" />}
          </div>
          <div>
            <h4 className={cn("font-semibold text-sm", isAI ? "text-indigo-100" : "text-foreground")}>{title}</h4>
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{type.replace("-", " ")}</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 text-sm text-muted-foreground leading-relaxed relative z-10">
        {description}
      </div>

      {actionText && (
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-sm font-medium relative z-10 group-hover:border-white/10 transition-colors">
          <span className={isAI ? "text-indigo-400" : "text-primary"}>{actionText}</span>
          <ChevronRight className={cn(
            "w-4 h-4 transition-transform group-hover:translate-x-1",
            isAI ? "text-indigo-400" : "text-primary"
          )} />
        </div>
      )}
    </motion.div>
  );
}
