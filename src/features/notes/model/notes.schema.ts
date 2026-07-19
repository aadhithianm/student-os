import { z } from 'zod';

export const createNoteSchema = z.object({
  courseId: z.string().uuid('Please select a valid course'),
  title: z.string().min(1, 'Title is required').max(255),
  content: z.string().min(1, 'Note content is required'),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
