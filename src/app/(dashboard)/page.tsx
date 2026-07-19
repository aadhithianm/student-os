"use client";

import React, { useState, useEffect } from 'react';
import { createClient } from '@/infrastructure/auth/client';
import { TimelineItem } from '@/ui/components/timeline-item';
import { ActionCard } from '@/ui/components/action-card';
import { FlashcardReviewModal } from '@/ui/components/flashcard-review-modal';
import { useAcademicStore } from '@/core/store/academic-store';
import { BookOpen, FileWarning } from 'lucide-react';

export default function DashboardPage() {
  const { flashcards } = useAcademicStore();
  const [user, setUser] = useState<any>(null);
  const [reviewOpen, setReviewOpen] = useState(false);

  // Fetch logged in user client-side
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser(user);
      }
    });
  }, []);

  // Filter cards due for review (nextReviewDate <= current time)
  const dueCards = Object.values(flashcards).filter(
    (card) => new Date(card.nextReviewDate) <= new Date()
  );

  return (
    <div className="max-w-6xl mx-auto px-8 pt-20 pb-24">
      {/* Header - The "Right Now" Bar equivalent */}
      <div className="mb-16">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          Good morning, {user?.user_metadata?.full_name?.split(' ')[0] || 'Student'}.
        </h1>
        <p className="text-lg text-muted-foreground mt-3">
          You have <strong className="text-foreground font-medium">3 classes</strong> and <strong className="text-foreground font-medium">1 lab</strong> today. Your attendance is safe at <span className="text-emerald-400 font-medium">82%</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: The Timeline (40%) */}
        <div className="lg:col-span-5 relative">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">
            Today's Timeline
          </h2>
          
          <div className="pl-2">
            <TimelineItem 
              title="Data Structures (CS301)"
              time="09:00 AM"
              duration="1h 30m"
              type="class"
              isPast={true}
            />
            
            <TimelineItem 
              title="Computer Networks (CS302)"
              time="11:00 AM"
              duration="1h"
              type="class"
              isActive={true}
            />
            
            <TimelineItem 
              title="Physics Lab (PH102)"
              time="02:00 PM"
              duration="2h"
              type="lab"
            />
            
            <TimelineItem 
              title="Web Development Club"
              time="05:00 PM"
              duration="1h"
              type="meeting"
            />
          </div>
        </div>

        {/* Right Column: Action Queue & AI Insights (60%) */}
        <div className="lg:col-span-7">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
              Action Queue
            </h2>
            {dueCards.length > 0 && (
              <span className="text-xs font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                {dueCards.length} Revision Due
              </span>
            )}
          </div>

          <div className="grid gap-4">
            <ActionCard 
              type="ai-insight"
              title="Graph Traversal Review"
              description="You haven't reviewed 'Trees' since last week, and it's a prerequisite for today's Data Structures class. Start a 5-minute drill to refresh?"
              actionText="Start AI Drill"
              onClick={() => setReviewOpen(true)}
            />
            
            <ActionCard 
              type="deadline"
              title="Physics Lab Report"
              description="Due tomorrow at 11:59 PM. You've completed 4/5 sections. The AI recommends finishing the 'Conclusion' section today."
              icon={<FileWarning className="w-5 h-5" />}
              actionText="Open Document"
            />

            <ActionCard 
              type="revision"
              title="Spaced Repetition Review"
              description={dueCards.length > 0 
                ? `${dueCards.length} flashcards are due for review today based on your forgetting curve.`
                : "No flashcards are currently due for review. Outstanding work!"
              }
              icon={<BookOpen className="w-5 h-5" />}
              actionText={dueCards.length > 0 ? "Review Now" : undefined}
              onClick={dueCards.length > 0 ? () => setReviewOpen(true) : undefined}
            />
          </div>
        </div>
      </div>

      {/* Spaced Repetition Drill Overlay */}
      <FlashcardReviewModal 
        isOpen={reviewOpen}
        onClose={() => setReviewOpen(false)}
      />
    </div>
  );
}
