'use server';

import { authActionClient } from '@/core/actions/safe-action';
import { createSessionSchema, markAttendanceSchema } from '../model/class-sessions.schema';
import { ClassSessionsRepository } from '../repositories/class-sessions.repository';
import { revalidatePath } from 'next/cache';

export const createSessionAction = authActionClient
  .schema(createSessionSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await ClassSessionsRepository.createSession({
      userId: user.id,
      courseId: parsedInput.courseId,
      title: parsedInput.title,
      type: parsedInput.type,
      startTime: new Date(parsedInput.startTime),
      endTime: new Date(parsedInput.endTime),
      location: parsedInput.location,
    });
    revalidatePath('/dashboard');
    revalidatePath('/dashboard/courses');
    return { success: true };
  });

export const markAttendanceAction = authActionClient
  .schema(markAttendanceSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await ClassSessionsRepository.markAttendance(parsedInput.id, user.id, parsedInput.isAttended);
    revalidatePath('/dashboard');
    return { success: true };
  });
