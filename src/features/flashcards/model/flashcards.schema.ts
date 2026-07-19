import { z } from 'zod';

export const createFlashcardSchema = z.object({
  noteId: z.string().uuid().optional(),
  question: z.string().min(1),
  answer: z.string().min(1),
});

export const reviewFlashcardSchema = z.object({
  id: z.string().uuid(),
  grade: z.number().int().min(0).max(5),
});

export const deleteFlashcardSchema = z.object({
  id: z.string().uuid(),
});

export type CreateFlashcardInput = z.infer<typeof createFlashcardSchema>;
export type ReviewFlashcardInput = z.infer<typeof reviewFlashcardSchema>;
