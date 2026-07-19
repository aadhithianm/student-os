import { createClient } from '@/infrastructure/auth/server';
import { NotesRepository } from '@/features/notes/repositories/notes.repository';
import { CoursesRepository } from '@/features/courses/repositories/courses.repository';
import { NotesGrid } from '@/features/notes/components/notes-grid';
import { CreateNoteSheet } from '@/features/notes/components/create-note-sheet';

export default async function NotesPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const notes = user ? await NotesRepository.getNotesByUserId(user.id) : [];
  const enrolledCourses = user ? await CoursesRepository.getEnrolledCourses(user.id) : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Knowledge Base</h1>
          <p className="text-muted-foreground mt-2">
            Your personal vault for lecture notes and study materials.
          </p>
        </div>
        
        {user && <CreateNoteSheet courses={enrolledCourses} />}
      </div>

      <NotesGrid notes={notes} />
    </div>
  );
}
