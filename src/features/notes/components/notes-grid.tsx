import { NoteCard } from './note-card';

interface NotesGridProps {
  notes: Array<{
    id: string;
    title: string;
    content: string;
    createdAt: Date;
    course: {
      title: string;
    };
  }>;
}

export function NotesGrid({ notes }: NotesGridProps) {
  if (!notes.length) {
    return (
      <div className="flex flex-col items-center justify-center p-12 border border-dashed rounded-lg bg-card text-card-foreground">
        <p className="text-muted-foreground text-center">
          Your Knowledge Base is empty. <br />
          Start taking notes for your courses to see them here!
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {notes.map((note) => (
        <NoteCard key={note.id} note={note} />
      ))}
    </div>
  );
}
