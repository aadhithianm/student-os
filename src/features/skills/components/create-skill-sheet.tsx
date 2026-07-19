'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { createSkillSchema, type CreateSkillInput } from '../model/skills.schema';
import { createSkillAction } from '../actions/skills.actions';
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
import { Plus } from 'lucide-react';

export function CreateSkillSheet() {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateSkillInput>({
    resolver: zodResolver(createSkillSchema as any),
    defaultValues: {
      name: '',
      category: '',
      proficiency: 50,
    },
  });

  const { execute, isExecuting } = useAction(createSkillAction, {
    onSuccess: () => {
      reset();
      setOpen(false);
    },
  });

  function onSubmit(values: CreateSkillInput) {
    execute(values);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        <Plus className="w-4 h-4 mr-2" />
        Add Skill
      </Button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent>
        <SheetHeader>
          <SheetTitle>Log a New Skill</SheetTitle>
          <SheetDescription>
            Manually add a skill you've acquired. (In the future, AI will extract these automatically from your courses).
          </SheetDescription>
        </SheetHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-6">
          <div className="space-y-2">
            <Label htmlFor="name">Skill Name</Label>
            <Input id="name" placeholder="e.g. Next.js" {...register('name')} />
            {errors.name && (
              <p className="text-sm text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input id="category" placeholder="e.g. Frontend, Data Science..." {...register('category')} />
            {errors.category && (
              <p className="text-sm text-destructive">{errors.category.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="proficiency">Proficiency (1-100)</Label>
            <div className="flex items-center gap-4">
              <Input
                id="proficiency"
                type="range"
                min={1}
                max={100}
                className="flex-1"
                {...register('proficiency', { valueAsNumber: true })}
              />
              <Input 
                type="number" 
                className="w-20" 
                min={1} 
                max={100} 
                {...register('proficiency', { valueAsNumber: true })} 
              />
            </div>
            {errors.proficiency && (
              <p className="text-sm text-destructive">{errors.proficiency.message}</p>
            )}
          </div>

          <div className="pt-4 flex justify-end">
            <Button type="submit" disabled={isExecuting}>
              {isExecuting ? 'Saving...' : 'Save Skill'}
            </Button>
          </div>
        </form>
      </SheetContent>
      </Sheet>
    </>
  );
}
