"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Sparkles, BookOpen, Link as LinkIcon, AlertCircle, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/core/lib/utils";
import { useAction } from "next-safe-action/hooks";
import { updateNoteAction } from "@/features/notes/actions/notes.actions";

type Note = { id: string; title: string; content: string; aiSummary: string | null; courseId: string };
type Course = { id: string; name: string; code: string | null; color: string | null };
type Flashcard = { id: string; question: string; answer: string };
type InterviewQuestion = { id: string; question: string; isSolved: boolean; companies: string[], difficulty: string };
type LinkType = { id: string; sourceId: string; targetId: string; type: string };

interface EditorClientProps {
  note: Note;
  course: Course | null;
  flashcards: Flashcard[];
  interviewQuestions: InterviewQuestion[];
  backlinks: { id: string; sourceNote: { id: string; title: string } }[];
  outboundLinks: { id: string; targetName: string; type: string }[];
}

export function NoteEditorClient({ note, course, flashcards, interviewQuestions, backlinks, outboundLinks }: EditorClientProps) {
  const router = useRouter();
  
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);

  const { execute: updateNote } = useAction(updateNoteAction);

  // Debounce updates
  useEffect(() => {
    const timer = setTimeout(() => {
      if (title !== note.title || content !== note.content) {
        updateNote({ id: note.id, title, content });
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [title, content, note.title, note.content, note.id, updateNote]);

  return (
    <div className="flex min-h-screen">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto px-8 pt-20 pb-24 transition-all duration-300">
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={() => router.push("/dashboard/knowledge")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Network
          </button>
          
          <div className="flex items-center gap-4">
            {course && (
              <span 
                className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                style={{ 
                  borderColor: `${course.color || '#fff'}40`,
                  color: course.color || '#fff',
                  backgroundColor: `${course.color || '#fff'}10`
                }}
              >
                {course.code} • {course.name}
              </span>
            )}
            
            <button
              onClick={() => setRightPanelOpen(!rightPanelOpen)}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-xl text-muted-foreground hover:text-foreground transition-all"
              title={rightPanelOpen ? "Hide Side Panel" : "Show Side Panel"}
            >
              {rightPanelOpen ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled Concept"
            className="w-full bg-transparent border-0 outline-none text-4xl font-semibold tracking-tight text-foreground placeholder:text-muted-foreground/30 mb-8 p-0 focus:ring-0"
          />

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start drafting notes, formulas, or outlines here... AI will automatically index and parse."
            className="w-full flex-1 bg-transparent border-0 outline-none text-base leading-relaxed text-foreground/90 placeholder:text-muted-foreground/30 resize-none focus:ring-0 p-0"
          />
        </div>
      </div>

      <AnimatePresence>
        {rightPanelOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="border-l border-white/5 bg-card/50 backdrop-blur-md shrink-0 flex flex-col h-screen pt-20 p-6 overflow-y-auto"
          >
            <div className="mb-8">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                AI Auto-Synthesis
              </h3>
              <div className="bg-gradient-to-br from-indigo-500/10 via-purple-500/5 to-transparent border border-indigo-500/20 rounded-xl p-4">
                <div className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-2">✨ Summary Takeaway</div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {note.aiSummary || (content.length > 20 
                    ? "Generating AI summary..."
                    : "Write some details in the editor to trigger invisible AI summary generation.")
                  }
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {interviewQuestions.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    Career Prep ({interviewQuestions.length})
                  </h3>
                  <div className="space-y-2">
                    {interviewQuestions.map(q => (
                      <div key={q.id} className="p-3 rounded-lg border border-white/5 bg-background/50 text-xs space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <span className={cn("font-medium", q.isSolved ? "text-muted-foreground line-through" : "text-foreground")}>
                            {q.question}
                          </span>
                          <input
                            type="checkbox"
                            checked={q.isSolved}
                            readOnly
                            className="rounded border-white/10 bg-white/5 text-primary focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 mt-0.5"
                          />
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {q.companies.map(c => (
                            <span key={c} className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">{c}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  Extracted Flashcards ({flashcards.length})
                </h3>
                <div className="space-y-2">
                  {flashcards.length === 0 ? (
                    <div className="text-xs text-muted-foreground py-2 italic">No flashcards yet. Try writing headings (e.g. ## Topic) to trigger AI extraction.</div>
                  ) : (
                    flashcards.map(card => (
                      <div key={card.id} className="p-3 rounded-lg border border-white/5 bg-background/50 text-xs space-y-1.5">
                        <div className="font-medium text-foreground">{card.question}</div>
                        <div className="text-muted-foreground bg-white/5 p-2 rounded">{card.answer}</div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                  <LinkIcon className="w-4 h-4" />
                  Graph Backlinks
                </h3>
                <div className="space-y-2">
                  {backlinks.length === 0 ? (
                    <div className="text-xs text-muted-foreground py-2 italic">No incoming links.</div>
                  ) : (
                    backlinks.map(link => (
                      <button
                        key={link.id}
                        onClick={() => router.push(`/dashboard/knowledge/${link.sourceNote.id}`)}
                        className="w-full flex items-center gap-2 p-2.5 rounded-lg border border-white/5 bg-background/50 hover:bg-white/5 transition-colors text-left text-xs"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="font-medium truncate">{link.sourceNote.title}</span>
                      </button>
                    ))
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                  <LinkIcon className="w-4 h-4 rotate-90" />
                  Outgoing Connections
                </h3>
                <div className="space-y-2">
                  {outboundLinks.length === 0 ? (
                    <div className="text-xs text-muted-foreground py-2 italic">No outbound connections.</div>
                  ) : (
                    outboundLinks.map(link => (
                      <div key={link.id} className="flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-background/50 text-xs">
                        <div className="flex items-center gap-2 truncate">
                          <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span className="font-medium truncate text-muted-foreground">{link.targetName}</span>
                        </div>
                        <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-muted-foreground">
                          {link.type}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
