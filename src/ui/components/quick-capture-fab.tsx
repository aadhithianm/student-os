"use client";

import React, { useState, useEffect } from "react";
import { QuickCaptureModal } from "./quick-capture-modal";
import { Inbox, Plus } from "lucide-react";
import { motion } from "framer-motion";

export function QuickCaptureFAB() {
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
      {/* Floating Action Button (FAB) - Visible on Mobile only */}
      <motion.button
        onClick={() => setOpen(true)}
        whileTap={{ scale: 0.9 }}
        whileHover={{ scale: 1.05 }}
        className="fixed bottom-20 right-6 z-40 md:hidden w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 border border-primary/20"
      >
        <Plus className="w-6 h-6" />
      </motion.button>

      {/* Quick Capture Inbox Modal */}
      <QuickCaptureModal 
        isOpen={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
