"use client";

import React, { useState } from "react";
import { useAcademicStore, Flashcard } from "@/core/store/academic-store";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Check, CheckCircle2, RotateCw } from "lucide-react";
import { cn } from "@/core/lib/utils";

interface FlashcardReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FlashcardReviewModal({ isOpen, onClose }: FlashcardReviewModalProps) {
  const { flashcards, reviewFlashcard } = useAcademicStore();
  
  // Filter cards due for review (nextReviewDate <= current time)
  const dueCards = Object.values(flashcards).filter(
    (card) => new Date(card.nextReviewDate) <= new Date()
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentCard = dueCards[currentIndex];

  const handleGrade = (grade: number) => {
    if (!currentCard) return;
    
    // Call SM-2 spaced repetition action
    reviewFlashcard(currentCard.id, grade);
    
    setShowAnswer(false);
    
    if (currentIndex + 1 < dueCards.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setShowAnswer(false);
    setCompleted(false);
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
            className="relative w-full max-w-lg bg-[#12141A] border border-white/10 rounded-2xl shadow-2xl p-6 overflow-hidden z-10"
          >
            {/* Header */}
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

            {/* Content Area */}
            {completed ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold">Drill Completed!</h3>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                  You've reviewed all pending flashcards for today. Great job locking in those concepts!
                </p>
                <div className="pt-4 flex justify-center gap-4">
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-medium text-foreground transition-all"
                  >
                    Close
                  </button>
                  {dueCards.length > 0 && (
                    <button
                      onClick={handleReset}
                      className="px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium flex items-center gap-1.5 shadow-lg shadow-primary/20 hover:bg-primary/95 transition-all"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      Review Again
                    </button>
                  )}
                </div>
              </div>
            ) : dueCards.length === 0 ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 bg-white/5 text-muted-foreground rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold">All Caught Up!</h3>
                <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                  No flashcards are currently due. Check back later or write more notes to extract fresh concept drills.
                </p>
                <button
                  onClick={onClose}
                  className="mt-4 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium"
                >
                  Return to Dashboard
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Progress bar */}
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300"
                    style={{ width: `${((currentIndex) / dueCards.length) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground flex justify-between">
                  <span>Card {currentIndex + 1} of {dueCards.length}</span>
                  <span>Spaced Repetition SM-2 Active</span>
                </div>

                {/* Card Canvas */}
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
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-4"
                    >
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Answer</p>
                      <p className="text-sm leading-relaxed text-foreground">{currentCard.answer}</p>
                    </motion.div>
                  )}
                </div>

                {/* Grading Controls */}
                {showAnswer && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 pt-2"
                  >
                    <button
                      onClick={() => handleGrade(1)}
                      className="py-2.5 px-2 bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 text-red-400 rounded-xl text-xs font-semibold transition-all"
                    >
                      Again (Hard)
                    </button>
                    <button
                      onClick={() => handleGrade(3)}
                      className="py-2.5 px-2 bg-amber-500/10 border border-amber-500/20 hover:bg-amber-500/20 text-amber-400 rounded-xl text-xs font-semibold transition-all"
                    >
                      Hard
                    </button>
                    <button
                      onClick={() => handleGrade(4)}
                      className="py-2.5 px-2 bg-primary/10 border border-primary/20 hover:bg-primary/20 text-primary rounded-xl text-xs font-semibold transition-all"
                    >
                      Good
                    </button>
                    <button
                      onClick={() => handleGrade(5)}
                      className="py-2.5 px-2 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-emerald-400 rounded-xl text-xs font-semibold transition-all"
                    >
                      Easy
                    </button>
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
