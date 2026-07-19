import { z } from 'zod';

export const createCourseSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(255),
  description: z.string().optional(),
  credits: z.coerce.number().min(1).max(10).default(3),
});

export type CreateCourseInput = z.infer<typeof createCourseSchema>;
