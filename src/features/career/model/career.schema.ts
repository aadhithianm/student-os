import { z } from 'zod';

export const createApplicationSchema = z.object({
  company: z.string().min(1, 'Company name is required').max(255),
  position: z.string().min(1, 'Position is required').max(255),
  status: z.enum(['wishlist', 'applied', 'interviewing', 'offered', 'rejected']),
  url: z.union([z.literal(''), z.string().url('Invalid URL')]).optional(),
});

export const updateApplicationStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(['wishlist', 'applied', 'interviewing', 'offered', 'rejected']),
});

export type CreateApplicationInput = z.infer<typeof createApplicationSchema>;
