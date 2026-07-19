import React from 'react';
import { createClient } from '@/infrastructure/auth/server';
import { JobBoard } from '@/features/career/components/job-board';
import { CreateApplicationSheet } from '@/features/career/components/create-application-sheet';
import { Sparkles, Trophy, Target, Award, CheckCircle } from 'lucide-react';
import { cn } from '@/core/lib/utils';
import { db } from '@/infrastructure/db/drizzle';
import { notes, courses, jobApplications } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';

// Mock interview questions since they aren't migrated to DB yet
const mockInterviewQuestions = [
  { id: "q1", noteId: "note1", question: "Check if a Binary Tree is a BST or not", difficulty: "medium", companies: ["Google", "Amazon", "Microsoft"], isSolved: false },
  { id: "q2", noteId: "note1", question: "Lowest Common Ancestor in a BST", difficulty: "easy", companies: ["Facebook", "LinkedIn"], isSolved: false },
  { id: "q3", noteId: "note3", question: "Implement a connectionless file transfer server protocol", difficulty: "hard", companies: ["Netflix", "Cloudflare"], isSolved: false }
];

export default async function CareerPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const [dbApplications, userNotes, userCourses] = await Promise.all([
    db.query.jobApplications.findMany({ where: eq(jobApplications.userId, user.id) }),
    db.query.notes.findMany({ where: eq(notes.userId, user.id) }),
    db.query.courses.findMany({ 
      where: eq(courses.instructorId, user.id) // Wait, we use enrollments for students, but let's just fetch all courses for now or use the notes' courses
    })
  ]);

  const applications = dbApplications.map(app => ({
    id: app.id,
    company: app.company,
    position: app.position,
    status: app.status,
    url: app.url,
    appliedAt: app.appliedAt ? new Date(app.appliedAt) : null,
  }));

  const solvedCount = mockInterviewQuestions.filter(q => q.isSolved).length;
  const totalCount = mockInterviewQuestions.length;
  const readinessIndex = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-8 pt-20 pb-24 space-y-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground flex items-center gap-3">
            <Trophy className="w-8 h-8 text-primary" />
            Career Hub
          </h1>
          <p className="text-muted-foreground mt-2">
            Bridge the gap between academic learning and company placement.
          </p>
        </div>
        <CreateApplicationSheet />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-white/5 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl -mr-6 -mt-6" />
          <div className="flex items-center gap-3 text-primary mb-4">
            <Award className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">Readiness Index</span>
          </div>
          <div className="text-4xl font-bold mb-2">{readinessIndex}%</div>
          <p className="text-xs text-muted-foreground">
            {solvedCount} of {totalCount} core academic interview questions solved.
          </p>
        </div>

        <div className="bg-card border border-white/5 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl -mr-6 -mt-6" />
          <div className="flex items-center gap-3 text-emerald-400 mb-4">
            <Target className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">Target Companies</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {["Google", "Amazon", "Microsoft", "Netflix", "Cloudflare"].map(c => (
              <span key={c} className="text-xs bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-medium">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="bg-card border border-white/5 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl -mr-6 -mt-6" />
          <div className="flex items-center gap-3 text-amber-400 mb-4">
            <CheckCircle className="w-5 h-5" />
            <span className="text-xs font-semibold uppercase tracking-wider">Active Pipelines</span>
          </div>
          <div className="text-4xl font-bold mb-2">{applications.length}</div>
          <p className="text-xs text-muted-foreground">
            Total active applications tracked in your job board.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 bg-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Linked Interview Prep Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockInterviewQuestions.map((q) => {
              // In a real app we'd link this via real foreign keys
              const note = userNotes.find(n => n.id === q.noteId);

              return (
                <div 
                  key={q.id} 
                  className={cn(
                    "p-4 rounded-xl border transition-all duration-300",
                    q.isSolved 
                      ? "border-white/5 bg-background/30 opacity-60" 
                      : "border-white/5 bg-background/50 hover:border-white/15"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className={cn(
                        "font-medium text-sm leading-relaxed",
                        q.isSolved && "line-through text-muted-foreground"
                      )}>
                        {q.question}
                      </h4>
                      {note && (
                        <div className="text-xs text-primary font-medium mt-1.5 flex items-center gap-1">
                          Linked Note: <span className="hover:underline cursor-pointer">{note.title}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {q.companies.map(c => (
                        <span key={c} className="text-[9px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded">
                          {c}
                        </span>
                      ))}
                    </div>
                    <span className={cn(
                      "text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded",
                      q.difficulty === "easy" && "bg-emerald-500/10 text-emerald-400",
                      q.difficulty === "medium" && "bg-amber-500/10 text-amber-400",
                      q.difficulty === "hard" && "bg-red-500/10 text-red-400"
                    )}>
                      {q.difficulty}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Target className="w-5 h-5 text-primary" />
          Application Board
        </h2>
        <JobBoard applications={applications} />
      </div>
    </div>
  );
}
