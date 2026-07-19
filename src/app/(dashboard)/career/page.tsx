"use client";

import React, { useState, useEffect } from 'react';
import { createClient } from '@/infrastructure/auth/client';
import { useAcademicStore, InterviewQuestion } from '@/core/store/academic-store';
import { JobBoard } from '@/features/career/components/job-board';
import { CreateApplicationSheet } from '@/features/career/components/create-application-sheet';
import { Sparkles, Trophy, Target, Award, CheckCircle, ExternalLink } from 'lucide-react';
import { cn } from '@/core/lib/utils';

export default function CareerPage() {
  const { interviewQuestions, solveInterviewQuestion, courses, notes } = useAcademicStore();
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);

  // Fetch applications & user client-side to fit the client-first pipeline
  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        setUser(user);
        
        // Fetch applications
        supabase
          .from('job_applications')
          .select('*')
          .eq('user_id', user.id)
          .then(({ data }) => {
            if (data) {
              // Map database fields to snake_case / camelCase expected by JobBoard
              const mapped = data.map((app: any) => ({
                id: app.id,
                company: app.company,
                position: app.position,
                status: app.status,
                url: app.url,
                appliedAt: app.applied_at ? new Date(app.applied_at) : null,
              }));
              setApplications(mapped);
            }
          });
      }
    });
  }, []);

  const questionsList = Object.values(interviewQuestions);
  const solvedCount = questionsList.filter(q => q.isSolved).length;
  const totalCount = questionsList.length;
  const readinessIndex = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-8 pt-20 pb-24 space-y-12">
      {/* Header */}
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
        {user && <CreateApplicationSheet />}
      </div>

      {/* Career Metrics & Target Companies */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Metric Card: Placement Readiness */}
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

        {/* Metric Card: Targets */}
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

        {/* Metric Card: Application pipeline */}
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

      {/* Placement Preparation list & links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-12 bg-card border border-white/5 rounded-2xl p-6">
          <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Linked Interview Prep Questions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {questionsList.map((q) => {
              const note = notes[q.noteId];
              const course = note ? courses[note.courseId] : null;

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
                    <input
                      type="checkbox"
                      checked={q.isSolved}
                      onChange={(e) => solveInterviewQuestion(q.id, e.target.checked)}
                      className="rounded border-white/10 bg-white/5 text-primary focus:ring-0 focus:ring-offset-0 h-4 w-4 mt-0.5 cursor-pointer"
                    />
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

      {/* Applications Kanban pipeline */}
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
