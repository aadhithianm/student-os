import { z } from 'zod';

export const createNoteSchema = z.object({
  courseId: z.string().uuid('Please select a valid course'),
  title: z.string().min(1, 'Title is required').max(255),
  content: z.string().min(1, 'Note content is required'),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;

export const updateNoteSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(255).optional(),
  content: z.string().optional(),
});

export type UpdateNoteInput = z.infer<typeof updateNoteSchema>;
