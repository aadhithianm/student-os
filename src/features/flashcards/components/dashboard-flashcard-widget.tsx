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
          dueCards.length > 0
            ? `${dueCards.length} flashcard${dueCards.length !== 1 ? "s" : ""} are due for review today based on your forgetting curve.`
            : "No flashcards due right now. Create flashcards in your notes to start spaced repetition."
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
