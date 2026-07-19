"use client";

import { useState } from "react";
import { FlashcardReviewModal } from "@/ui/components/flashcard-review-modal";
import { ActionCard } from "@/ui/components/action-card";
import { BookOpen } from "lucide-react";

type DueCard = { id: string; question: string; answer: string };

export function DashboardFlashcardWidget({ dueCards }: { dueCards: DueCard[] }) {
  const [reviewOpen, setReviewOpen] = useState(false);

  return (
    <>
      <ActionCard
        type="revision"
        title="Spaced Repetition Review"
        description={
          dueCards.length > 0 ? (
            <div className="space-y-3">
              <p>{dueCards.length} flashcard{dueCards.length !== 1 ? "s" : ""} are due for review today based on your forgetting curve.</p>
              <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/5">
                <div className="flex-1 h-2 bg-background rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-1/4 rounded-full" /> {/* Dummy progress for UI sake, real logic could be added */}
                </div>
                <span className="text-xs font-semibold text-primary">{dueCards.length} Due</span>
              </div>
            </div>
          ) : (
            "No flashcards due right now. Create flashcards in your notes to start spaced repetition."
          )
        }
        icon={<BookOpen className="w-5 h-5" />}
        actionText={dueCards.length > 0 ? "Review Now" : undefined}
        onClick={dueCards.length > 0 ? () => setReviewOpen(true) : undefined}
      />

      <FlashcardReviewModal
        isOpen={reviewOpen}
        onClose={() => setReviewOpen(false)}
        dueCards={dueCards}
      />
    </>
  );
}
