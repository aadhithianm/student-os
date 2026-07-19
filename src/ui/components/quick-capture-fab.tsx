"use client";

import React, { useState, useEffect } from "react";
import { QuickCaptureModal } from "./quick-capture-modal";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

type Course = {
  id: string;
  code: string | null;
  title: string;
};

export function QuickCaptureFAB({ courses }: { courses: Course[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-20 right-6 z-40 md:hidden w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/30 border border-primary/20"
      >
        <Plus className="w-6 h-6" />
      </motion.button>

      <QuickCaptureModal 
        isOpen={open}
        onClose={() => setOpen(false)}
        courses={courses}
      />
    </>
  );
}
