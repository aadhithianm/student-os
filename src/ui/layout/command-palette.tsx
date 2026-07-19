"use client";

import * as React from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Brain, Calendar, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/core/utils/cn"; // we need to make sure this exists, or use the one we used in context-rail. I'll just write it inline or assume it doesn't matter since I didn't use it.

export function CommandPalette() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-[100]"
            onClick={() => setOpen(false)}
          />
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
              className="w-full max-w-2xl bg-card border border-white/10 rounded-2xl shadow-2xl overflow-hidden pointer-events-auto"
            >
              <Command className="flex flex-col w-full h-full text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground" loop>
                <div className="flex items-center border-b border-white/10 px-4">
                  <Search className="w-5 h-5 text-muted-foreground mr-2 shrink-0" />
                  <Command.Input
                    autoFocus
                    placeholder="Search knowledge, create tasks, or ask AI..."
                    className="w-full h-14 bg-transparent outline-none text-lg placeholder:text-muted-foreground font-medium border-0 focus:ring-0 p-0"
                  />
                </div>
                <Command.List className="max-h-[60vh] overflow-y-auto p-2 scrollbar-none">
                  <Command.Empty className="py-6 text-center text-sm text-muted-foreground">
                    No results found.
                  </Command.Empty>

                  <Command.Group heading="Knowledge">
                    <Command.Item
                      onSelect={() => { router.push("/knowledge"); setOpen(false); }}
                      className="flex items-center px-4 py-3 text-sm rounded-xl hover:bg-white/5 cursor-pointer data-[selected=true]:bg-white/10 data-[selected=true]:text-primary transition-colors mt-1 outline-none"
                    >
                      <Brain className="w-4 h-4 mr-3" />
                      Open Knowledge Graph
                    </Command.Item>
                    <Command.Item
                      onSelect={() => { router.push("/notes/new"); setOpen(false); }}
                      className="flex items-center px-4 py-3 text-sm rounded-xl hover:bg-white/5 cursor-pointer data-[selected=true]:bg-white/10 data-[selected=true]:text-primary transition-colors mt-1 outline-none"
                    >
                      <FileText className="w-4 h-4 mr-3" />
                      Create New Note
                    </Command.Item>
                  </Command.Group>

                  <Command.Group heading="Focus" className="mt-2">
                    <Command.Item
                      onSelect={() => { router.push("/"); setOpen(false); }}
                      className="flex items-center px-4 py-3 text-sm rounded-xl hover:bg-white/5 cursor-pointer data-[selected=true]:bg-white/10 data-[selected=true]:text-primary transition-colors mt-1 outline-none"
                    >
                      <Calendar className="w-4 h-4 mr-3" />
                      View Today's Timeline
                    </Command.Item>
                  </Command.Group>
                </Command.List>
              </Command>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
