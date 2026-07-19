import { z } from 'zod';

export const createSkillSchema = z.object({
  name: z.string().min(1, 'Skill name is required').max(255),
  category: z.string().min(1, 'Category is required').max(255),
  proficiency: z.coerce.number().min(1).max(100),
});

export type CreateSkillInput = z.infer<typeof createSkillSchema>;
