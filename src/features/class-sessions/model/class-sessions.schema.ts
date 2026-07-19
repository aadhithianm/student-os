import { z } from 'zod';

export const createSessionSchema = z.object({
  courseId: z.string().uuid(),
  title: z.string().min(1).max(255),
  type: z.enum(['lecture', 'lab', 'tutorial', 'meeting']),
  startTime: z.string().datetime(),
  endTime: z.string().datetime(),
  location: z.string().max(255).optional(),
});

export const markAttendanceSchema = z.object({
  id: z.string().uuid(),
  isAttended: z.boolean(),
});

export type CreateSessionInput = z.infer<typeof createSessionSchema>;
export type MarkAttendanceInput = z.infer<typeof markAttendanceSchema>;
