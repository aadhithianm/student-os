import { createClient } from '@/infrastructure/auth/server';
import { ClassSessionsRepository } from '@/features/class-sessions/repositories/class-sessions.repository';
import { FlashcardsRepository } from '@/features/flashcards/repositories/flashcards.repository';
import { TimelineItem } from '@/ui/components/timeline-item';
import { ActionCard } from '@/ui/components/action-card';
import { DashboardFlashcardWidget } from '@/features/flashcards/components/dashboard-flashcard-widget';
import { BookOpen } from 'lucide-react';
import { db } from '@/infrastructure/db/drizzle';
import { userStreaks } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';
import { StreakWidget } from '@/features/gamification/components/streak-widget';

export const metadata = {
  title: 'Dashboard — Student OS',
};

// Server component — user from session, no client fetch.
export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const firstName = user?.user_metadata?.full_name?.split(' ')[0] ?? 'Student';

  const [todaySessions, dueCards, streakData] = user
    ? await Promise.all([
        ClassSessionsRepository.getSessionsForDay(user.id, new Date()),
        FlashcardsRepository.getDueFlashcards(user.id),
        db.query.userStreaks.findFirst({
          where: eq(userStreaks.userId, user.id),
        }),
      ])
    : [[], [], null];

  const currentStreak = streakData?.currentStreak || 0;
  const longestStreak = streakData?.longestStreak || 0;

  const activeSessions = todaySessions.filter((s) => !s.isAttended);
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="max-w-6xl mx-auto px-8 pt-20 pb-24">
      {/* Header */}
      <div className="mb-16">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">
          {greeting}, {firstName}.
        </h1>
        <p className="text-lg text-muted-foreground mt-3">
          {todaySessions.length > 0 ? (
            <>
              You have{' '}
              <strong className="text-foreground font-medium">
                {todaySessions.length} session{todaySessions.length !== 1 ? 's' : ''}
              </strong>{' '}
              today.
              {dueCards.length > 0 && (
                <> <span className="text-amber-400 font-medium">{dueCards.length} flashcard{dueCards.length !== 1 ? 's' : ''} due</span> for review.</>
              )}
            </>
          ) : (
            'No sessions scheduled yet — add courses to populate your timeline.'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column: Timeline (40%) */}
        <div className="lg:col-span-5 relative">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-8">
            Today's Timeline
          </h2>

          <div className="pl-2">
            {todaySessions.length === 0 ? (
              <div className="text-sm text-muted-foreground italic py-8 text-center border border-dashed border-white/10 rounded-xl">
                No sessions today. Add class sessions in your courses to populate the timeline.
              </div>
            ) : (
              todaySessions.map((session) => {
                const now = new Date();
                const isPast = session.endTime < now;
                const isActive = session.startTime <= now && session.endTime >= now;
                const durationMs = session.endTime.getTime() - session.startTime.getTime();
                const durationMins = Math.round(durationMs / 60000);
                const durationLabel =
                  durationMins >= 60
                    ? `${Math.floor(durationMins / 60)}h${durationMins % 60 > 0 ? ` ${durationMins % 60}m` : ''}`
                    : `${durationMins}m`;

                return (
                  <TimelineItem
                    key={session.id}
                    title={session.title}
                    time={session.startTime.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
                    duration={durationLabel}
                    type={session.type as 'class' | 'lab' | 'meeting'}
                    isPast={isPast}
                    isActive={isActive}
                  />
                );
              })
            )}
          </div>
        </div>

        {/* Right Column: Action Queue (60%) */}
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
            {/* Gamification Widget */}
            <StreakWidget currentStreak={currentStreak} longestStreak={longestStreak} />
            
            {/* Flashcard widget — client island that owns the modal open state */}
            <DashboardFlashcardWidget
              dueCards={dueCards.map((c) => ({
                id: c.id,
                question: c.question,
                answer: c.answer,
              }))}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
