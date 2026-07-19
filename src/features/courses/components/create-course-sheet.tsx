'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { createCourseSchema, type CreateCourseInput } from '../model/courses.schema';
import { createCourseAction } from '../actions/courses.actions';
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

export function CreateCourseSheet() {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateCourseInput>({
    resolver: zodResolver(createCourseSchema as any),
    defaultValues: {
      title: '',
      description: '',
      credits: 3,
    },
  });

  const { execute, isExecuting } = useAction(createCourseAction, {
    onSuccess: () => {
      reset();
      setOpen(false);
    },
  });

  function onSubmit(values: CreateCourseInput) {
    execute(values);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="w-4 h-4 mr-2" />
        Add Course
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
        <SheetHeader>
          <SheetTitle>Add a New Course</SheetTitle>
          <SheetDescription>
            Create a new course. You will be listed as the instructor.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
          <div className="space-y-2">
            <Label htmlFor="title">Course Title</Label>
            <Input id="title" placeholder="e.g. Intro to Data Science" {...register('title')} />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="What is this course about?"
              className="resize-none h-24"
              {...register('description')}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="credits">Credits</Label>
            <Input
              id="credits"
              type="number"
              min={1}
              max={10}
              {...register('credits', { valueAsNumber: true })}
            />
            {errors.credits && (
              <p className="text-sm text-destructive">{errors.credits.message}</p>
            )}
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" disabled={isExecuting}>
              {isExecuting ? 'Creating...' : 'Create Course'}
            </Button>
          </div>
        </form>
      </SheetContent>
      </Sheet>
    </>
  );
}
