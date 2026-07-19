'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { createNoteSchema, type CreateNoteInput } from '../model/notes.schema';
import { createNoteAction } from '../actions/notes.actions';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/ui/components/sheet';
import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { Label } from '@/ui/components/label';
import { Textarea } from '@/ui/components/textarea';
import { Plus } from 'lucide-react';

interface CreateNoteSheetProps {
  courses: Array<{ id: string; title: string }>;
}

export function CreateNoteSheet({ courses }: CreateNoteSheetProps) {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateNoteInput>({
    resolver: zodResolver(createNoteSchema as any),
    defaultValues: {
      title: '',
      content: '',
      courseId: '',
    },
  });

  const { execute, isExecuting } = useAction(createNoteAction, {
    onSuccess: () => {
      reset();
      setOpen(false);
    },
  });

  function onSubmit(values: CreateNoteInput) {
    execute(values);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="w-4 h-4 mr-2" />
        New Note
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
        <SheetHeader>
          <SheetTitle>Create a New Note</SheetTitle>
          <SheetDescription>
            Add a lecture note or study material to your Knowledge Base.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
          <div className="space-y-2">
            <Label htmlFor="courseId">Course</Label>
            <select
              id="courseId"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              {...register('courseId')}
            >
              <option value="" disabled>Select a course</option>
              {courses.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
            {errors.courseId && (
              <p className="text-sm text-destructive">{errors.courseId.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="title">Note Title</Label>
            <Input id="title" placeholder="e.g. Intro to Data Science" {...register('title')} />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              placeholder="Start typing your note (Markdown supported in future)..."
              className="resize-none h-40"
              {...register('content')}
            />
            {errors.content && (
              <p className="text-sm text-destructive">{errors.content.message}</p>
            )}
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" disabled={isExecuting || courses.length === 0}>
              {isExecuting ? 'Saving...' : 'Save Note'}
            </Button>
          </div>
        </form>
      </SheetContent>
      </Sheet>
    </>
  );
}
