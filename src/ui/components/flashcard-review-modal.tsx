"use client";

import React, { useState, useEffect } from "react";
import { useAction } from "next-safe-action/hooks";
import { reviewFlashcardAction } from "@/features/flashcards/actions/flashcards.actions";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Check, CheckCircle2, RotateCw } from "lucide-react";
import { cn } from "@/core/lib/utils";

type Flashcard = {
  id: string;
  question: string;
  answer: string;
};

interface FlashcardReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Due cards passed from a server component or parent — no store dependency. */
  dueCards: Flashcard[];
}

export function FlashcardReviewModal({ isOpen, onClose, dueCards }: FlashcardReviewModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [localQueue, setLocalQueue] = useState<Flashcard[]>(dueCards);

  const { execute: submitReview } = useAction(reviewFlashcardAction);

  const currentCard = localQueue[currentIndex];

  const handleGrade = (grade: number) => {
    if (!currentCard) return;
    submitReview({ id: currentCard.id, grade });
    setShowAnswer(false);
    if (currentIndex + 1 < localQueue.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setShowAnswer(false);
    setCompleted(false);
    setLocalQueue(dueCards);
  };

  useEffect(() => {
    if (!isOpen || !showAnswer || completed) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case "1": handleGrade(1); break;
        case "2": handleGrade(3); break;
        case "3": handleGrade(4); break;
        case "4": handleGrade(5); break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, showAnswer, completed, currentIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="relative w-full max-w-lg bg-card border border-white/10 rounded-2xl shadow-2xl p-6 overflow-hidden z-10"
          >
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  AI Revision Drill
                </span>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-lg text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            </div>

            {completed ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold">Drill Completed!</h3>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                  You have reviewed all pending flashcards for today. Great job locking in those concepts!
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <button onClick={onClose} className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium transition-all">
                    Close
                  </button>
                  <button onClick={handleReset} className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium flex items-center gap-1.5 shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all">
                    <RotateCw className="w-3.5 h-3.5" />
                    Review Again
                  </button>
                </div>
              </div>
            ) : localQueue.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-white/5 text-muted-foreground rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold">All Caught Up!</h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  No flashcards are currently due. Write notes and create flashcards to start spaced repetition.
                </p>
                <button onClick={onClose} className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium">
                  Return to Dashboard
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${(currentIndex / localQueue.length) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground flex justify-between">
                  <span>Card {currentIndex + 1} of {localQueue.length}</span>
                  <span>Spaced Repetition SM-2</span>
                </div>

                <div
                  onClick={() => !showAnswer && setShowAnswer(true)}
                  className={cn(
                    "min-h-[160px] border border-white/5 rounded-xl p-6 flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300",
                    showAnswer ? "bg-background" : "bg-white/5 hover:border-white/10"
                  )}
                >
                  {!showAnswer ? (
                    <div className="space-y-4">
                      <p className="text-base font-medium leading-relaxed">{currentCard.question}</p>
                      <span className="text-[10px] text-primary font-semibold uppercase tracking-wider bg-primary/10 px-2.5 py-1 rounded-full">
                        Tap to reveal answer
                      </span>
                    </div>
                  ) : (
                    <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Answer</p>
                      <p className="text-sm leading-relaxed text-foreground">{currentCard.answer}</p>
                    </motion.div>
                  )}
                </div>

                {showAnswer && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 pt-2">
                    {[
                      { grade: 1, label: "Again", key: "1", color: "bg-red-500/10 border-red-500/20 hover:bg-red-500/20 text-red-400" },
                      { grade: 3, label: "Hard", key: "2", color: "bg-amber-500/10 border-amber-500/20 hover:bg-amber-500/20 text-amber-400" },
                      { grade: 4, label: "Good", key: "3", color: "bg-primary/10 border-primary/20 hover:bg-primary/20 text-primary" },
                      { grade: 5, label: "Easy", key: "4", color: "bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-400" },
                    ].map(({ grade, label, key, color }) => (
                      <button key={grade} onClick={() => handleGrade(grade)} className={`py-2.5 px-2 border rounded-xl text-xs font-semibold transition-all flex flex-col items-center gap-1 ${color}`}>
                        <span>{label}</span>
                        <span className="text-[9px] opacity-70 border border-current rounded px-1.5 py-0.5">{key}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
