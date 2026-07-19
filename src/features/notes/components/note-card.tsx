import { FileText, BookOpen } from 'lucide-react';
import { cn } from '@/core/lib/utils';
import { buttonVariants } from '@/ui/components/button';
import Link from 'next/link';
import { ExtractSkillsButton } from '@/features/skills/components/extract-skills-button';

interface NoteCardProps {
  note: {
    id: string;
    title: string;
    content: string;
    createdAt: Date;
    course: {
      title: string;
    };
  };
}

export function NoteCard({ note }: NoteCardProps) {
  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow flex flex-col p-6 h-full transition-all hover:shadow-md cursor-pointer hover:border-primary/50">
      <div className="flex items-center gap-2 mb-3">
        <span className="inline-flex items-center rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
          <BookOpen className="w-3 h-3 mr-1" />
          {note.course.title}
        </span>
      </div>
      
      <h3 className="font-semibold text-lg leading-none tracking-tight line-clamp-1 mb-2">
        {note.title}
      </h3>
      
      <p className="text-sm text-muted-foreground flex-1 line-clamp-4 mb-4">
        {note.content}
      </p>

      <div className="mt-auto flex items-center justify-between pt-4 border-t border-border/50">
        <span className="text-xs text-muted-foreground">
          {new Date(note.createdAt).toLocaleDateString()}
        </span>
        <div className="flex items-center gap-2">
          <ExtractSkillsButton noteContent={note.content} />
          <div className="flex items-center text-xs text-primary font-medium ml-2">
            <FileText className="w-3 h-3 mr-1" />
            Read Note
          </div>
        </div>
      </div>
    </div>
  );
}
