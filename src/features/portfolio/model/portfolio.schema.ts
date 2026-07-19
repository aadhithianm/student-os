import { z } from 'zod';

export const createProjectSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters').max(255),
  description: z.string().min(10, 'Please provide a detailed description'),
  projectUrl: z.union([z.literal(''), z.string().url()]).optional(),
  githubUrl: z.union([z.literal(''), z.string().url()]).optional(),
  techStack: z.string().min(1, 'Provide at least one technology'),
});

export type CreateProjectInput = z.infer<typeof createProjectSchema>;
