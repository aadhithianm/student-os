"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useAcademicStore, Note, GraphLink } from "@/core/store/academic-store";
import { ArrowLeft, Save, Sparkles, BookOpen, Link as LinkIcon, AlertCircle, Eye, EyeOff } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/core/lib/utils";

export default function NoteEditorPage() {
  const router = useRouter();
  const params = useParams();
  const noteId = params?.id as string;
  
  const { notes, courses, links, flashcards, interviewQuestions, solveInterviewQuestion, updateNote, addLink } = useAcademicStore();
  const note = notes[noteId];
  const noteFlashcards = note ? Object.values(flashcards).filter(c => c.noteId === note.id) : [];
  const noteQuestions = note ? Object.values(interviewQuestions).filter(q => q.noteId === note.id) : [];
  const course = note ? courses[note.courseId] : null;

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [rightPanelOpen, setRightPanelOpen] = useState(true);

  // Sync state with store on load
  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [noteId]);

  if (!note) {
    return (
      <div className="max-w-4xl mx-auto px-8 pt-24 text-center">
        <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">Note Not Found</h1>
        <p className="text-muted-foreground mb-6">The requested knowledge node does not exist or has been deleted.</p>
        <button 
          onClick={() => router.push("/knowledge")}
          className="px-4 py-2 bg-primary text-white rounded-xl font-medium"
        >
          Return to Knowledge Network
        </button>
      </div>
    );
  }

  // Handle local changes & auto-save back to store
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    updateNote(noteId, { title: val });
  };

  const handleContentChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setContent(val);
    updateNote(noteId, { content: val });
  };

  // Find linked backlinks & connections
  const parentCourse = courses[note.courseId];
  const backlinks = Object.values(links).filter(link => link.targetId === note.id);
  const outboundLinks = Object.values(links).filter(link => link.sourceId === note.id);

  return (
    <div className="flex min-h-screen">
      {/* Main Content Column */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto px-8 pt-20 pb-24 transition-all duration-300">
        {/* Navigation / Header bar */}
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={() => router.push("/knowledge")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Network
          </button>
          
          <div className="flex items-center gap-4">
            {parentCourse && (
              <span 
                className="text-xs font-semibold px-2.5 py-1 rounded-full border"
                style={{ 
                  borderColor: `${parentCourse.color}40`,
                  color: parentCourse.color,
                  backgroundColor: `${parentCourse.color}10`
                }}
              >
                {parentCourse.code} • {parentCourse.name}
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

        {/* Paper Canvas Editor */}
        <div className="flex-1 flex flex-col">
          <input
            type="text"
            value={title}
            onChange={handleTitleChange}
            placeholder="Untitled Concept"
            className="w-full bg-transparent border-0 outline-none text-4xl font-semibold tracking-tight text-foreground placeholder:text-muted-foreground/30 mb-8 p-0 focus:ring-0"
          />

          <textarea
            value={content}
            onChange={handleContentChange}
            placeholder="Start drafting notes, formulas, or outlines here... AI will automatically index and parse."
            className="w-full flex-1 bg-transparent border-0 outline-none text-base leading-relaxed text-foreground/90 placeholder:text-muted-foreground/30 resize-none focus:ring-0 p-0"
          />
        </div>
      </div>

      {/* Right Collapsible Panel: Concepts, AI & Backlinks */}
      <AnimatePresence>
        {rightPanelOpen && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="border-l border-white/5 bg-card/50 backdrop-blur-md shrink-0 flex flex-col h-screen pt-20 p-6 overflow-y-auto"
          >
            {/* AI Assistant Section */}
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

            {/* Backlinks & Connections */}
            <div className="space-y-6">
              {/* Career Context / Interview Questions */}
              {noteQuestions.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    Career Prep ({noteQuestions.length})
                  </h3>
                  <div className="space-y-2">
                    {noteQuestions.map(q => (
                      <div
                        key={q.id}
                        className="p-3 rounded-lg border border-white/5 bg-background/50 text-xs space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className={cn(
                            "font-medium",
                            q.isSolved ? "text-muted-foreground line-through" : "text-foreground"
                          )}>
                            {q.question}
                          </span>
                          <input
                            type="checkbox"
                            checked={q.isSolved}
                            onChange={(e) => solveInterviewQuestion(q.id, e.target.checked)}
                            className="rounded border-white/10 bg-white/5 text-primary focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 mt-0.5 cursor-pointer"
                          />
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {q.companies.map(c => (
                            <span key={c} className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Flashcards */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-400" />
                  Extracted Flashcards ({noteFlashcards.length})
                </h3>
                <div className="space-y-2">
                  {noteFlashcards.length === 0 ? (
                    <div className="text-xs text-muted-foreground py-2 italic">No flashcards yet. Try writing headings (e.g. ## Topic) to trigger AI extraction.</div>
                  ) : (
                    noteFlashcards.map(card => (
                      <div
                        key={card.id}
                        className="p-3 rounded-lg border border-white/5 bg-background/50 text-xs space-y-1.5"
                      >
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
                    <div className="text-xs text-muted-foreground py-2 italic">No incoming links. Mention this in another node to connect.</div>
                  ) : (
                    backlinks.map(link => {
                      const sourceNote = notes[link.sourceId];
                      if (!sourceNote) return null;
                      return (
                        <button
                          key={link.id}
                          onClick={() => router.push(`/knowledge/${sourceNote.id}`)}
                          className="w-full flex items-center gap-2 p-2.5 rounded-lg border border-white/5 bg-background/50 hover:bg-white/5 transition-colors text-left text-xs"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span className="font-medium truncate">{sourceNote.title}</span>
                        </button>
                      );
                    })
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
                    outboundLinks.map(link => {
                      const targetNote = notes[link.targetId];
                      const targetCourse = courses[link.targetId];
                      const targetName = targetNote ? targetNote.title : targetCourse ? targetCourse.name : "Connected Node";
                      
                      return (
                        <div
                          key={link.id}
                          className="flex items-center justify-between p-2.5 rounded-lg border border-white/5 bg-background/50 text-xs"
                        >
                          <div className="flex items-center gap-2 truncate">
                            <BookOpen className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span className="font-medium truncate text-muted-foreground">{targetName}</span>
                          </div>
                          <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded text-muted-foreground">
                            {link.type}
                          </span>
                        </div>
                      );
                    })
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
