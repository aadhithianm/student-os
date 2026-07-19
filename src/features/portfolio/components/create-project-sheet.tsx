'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { createProjectSchema } from '../model/portfolio.schema';
import { createProjectAction } from '../actions/portfolio.actions';
import { z } from 'zod';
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

type FormInput = z.input<typeof createProjectSchema>;

export function CreateProjectSheet() {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormInput>({
    resolver: zodResolver(createProjectSchema as any),
    defaultValues: {
      title: '',
      description: '',
      projectUrl: '',
      githubUrl: '',
      techStack: '',
    },
  });

  const { execute, isExecuting } = useAction(createProjectAction, {
    onSuccess: () => {
      reset();
      setOpen(false);
    },
  });

  function onSubmit(values: FormInput) {
    execute(values);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="w-4 h-4 mr-2" />
        Add Project
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
        <SheetHeader>
          <SheetTitle>Add Portfolio Project</SheetTitle>
          <SheetDescription>
            Showcase your work to the world.
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
          <div className="space-y-2">
            <Label htmlFor="title">Project Title</Label>
            <Input id="title" placeholder="e.g. AI Student Assistant" {...register('title')} />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your project..."
              className="resize-none h-24"
              {...register('description')}
            />
            {errors.description && (
              <p className="text-sm text-destructive">{errors.description.message}</p>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="techStack">Tech Stack (comma separated)</Label>
            <Input id="techStack" placeholder="e.g. Next.js, React, Tailwind" {...register('techStack')} />
            {errors.techStack && (
              <p className="text-sm text-destructive">{errors.techStack.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectUrl">Live URL (Optional)</Label>
            <Input id="projectUrl" placeholder="https://..." {...register('projectUrl')} />
            {errors.projectUrl && (
              <p className="text-sm text-destructive">{errors.projectUrl.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="githubUrl">GitHub URL (Optional)</Label>
            <Input id="githubUrl" placeholder="https://github.com/..." {...register('githubUrl')} />
            {errors.githubUrl && (
              <p className="text-sm text-destructive">{errors.githubUrl.message}</p>
            )}
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" disabled={isExecuting}>
              {isExecuting ? 'Saving...' : 'Save Project'}
            </Button>
          </div>
        </form>
      </SheetContent>
      </Sheet>
    </>
  );
}
