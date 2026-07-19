import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { notes, courses, flashcards } from '@/infrastructure/db/schema';
import { eq, and } from 'drizzle-orm';
import { NoteEditorClient } from './editor-client';
import { redirect } from 'next/navigation';

const mockInterviewQuestions = [
  { id: "q1", noteId: "note1", question: "Check if a Binary Tree is a BST or not", difficulty: "medium", companies: ["Google", "Amazon", "Microsoft"], isSolved: false },
  { id: "q2", noteId: "note1", question: "Lowest Common Ancestor in a BST", difficulty: "easy", companies: ["Facebook", "LinkedIn"], isSolved: false }
];
const mockLinks = [
  { id: "link1", sourceId: "note2", targetId: "note1", type: "prerequisite" },
];

export default async function NoteEditorPage({ params }: { params: Promise<{ id: string }> }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }
  
  const p = await params;

  const [dbNote, dbFlashcards] = await Promise.all([
    db.query.notes.findFirst({ where: and(eq(notes.id, p.id), eq(notes.userId, user.id)) }),
    db.query.flashcards.findMany({ where: eq(flashcards.noteId, p.id) })
  ]);

  if (!dbNote) {
    return (
      <div className="max-w-4xl mx-auto px-8 pt-24 text-center">
        <h1 className="text-2xl font-bold mb-2">Note Not Found</h1>
        <p className="text-muted-foreground mb-6">The requested knowledge node does not exist or has been deleted.</p>
      </div>
    );
  }

  const dbCourse = await db.query.courses.findFirst({ where: eq(courses.id, dbNote.courseId) });

  const noteQs = mockInterviewQuestions.filter(q => q.noteId === p.id);
  
  // Note: normally we would resolve real linked notes from DB here, mocking for now as links are out of scope
  const backlinks: any[] = []; 
  const outboundLinks: any[] = [];

  return (
    <NoteEditorClient 
      note={{ id: dbNote.id, title: dbNote.title, content: dbNote.content, aiSummary: dbNote.aiSummary, courseId: dbNote.courseId }}
      course={dbCourse ? { id: dbCourse.id, name: dbCourse.title, code: dbCourse.code, color: dbCourse.color } : null}
      flashcards={dbFlashcards.map(f => ({ id: f.id, question: f.question, answer: f.answer }))}
      interviewQuestions={noteQs}
      backlinks={backlinks}
      outboundLinks={outboundLinks}
    />
  );
}
