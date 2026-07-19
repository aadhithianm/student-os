"use client";

import React, { useState, useEffect } from "react";
import { useAcademicStore, Note } from "@/core/store/academic-store";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Inbox, CornerDownLeft } from "lucide-react";

interface QuickCaptureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function QuickCaptureModal({ isOpen, onClose }: QuickCaptureModalProps) {
  const { courses, addNote, addLink } = useAcademicStore();
  const [text, setText] = useState("");
  const [selectedCourseId, setSelectedCourseId] = useState("");

  const coursesList = Object.values(courses);

  useEffect(() => {
    if (coursesList.length > 0 && !selectedCourseId) {
      setSelectedCourseId(coursesList[0].id);
    }
  }, [courses]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "j" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // parent handles toggling, but hook key anyway
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newNoteId = `note-${Date.now()}`;
    const newNote: Note = {
      id: newNoteId,
      courseId: selectedCourseId,
      title: text.length > 25 ? `${text.substring(0, 22)}...` : text,
      content: `## Quick Capture\n\n${text}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: ["quick-capture"],
    };

    addNote(newNote);
    
    if (selectedCourseId) {
      addLink({
        id: `link-${Date.now()}`,
        sourceId: newNoteId,
        targetId: selectedCourseId,
        type: "belongs_to"
      });
    }

    setText("");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="relative w-full max-w-lg bg-[#12141A] border border-white/10 rounded-2xl shadow-2xl p-5 overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-primary">
                <Inbox className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Quick Capture Inbox
                </span>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-lg text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Capture an idea, assignment deadline, or reminder..."
                  autoFocus
                  className="w-full h-24 bg-background border border-white/5 rounded-xl p-3 text-sm placeholder:text-muted-foreground/50 resize-none outline-none focus:border-primary/50 transition-colors"
                />
              </div>

              <div className="flex justify-between items-center">
                {/* Course selector */}
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="bg-white/5 border border-white/5 rounded-xl px-3 py-1.5 text-xs text-muted-foreground outline-none cursor-pointer focus:border-primary/50"
                >
                  {coursesList.map(c => (
                    <option key={c.id} value={c.id} className="bg-[#12141A]">
                      {c.code} - {c.name}
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  disabled={!text.trim()}
                  className="px-4 py-2 bg-primary disabled:opacity-50 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:bg-primary/95 transition-all outline-none"
                >
                  Save to Inbox
                  <CornerDownLeft className="w-3 h-3" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
