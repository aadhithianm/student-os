'use server';

import { actionClient } from '@/core/actions/safe-action';
import { createCourseSchema } from '../model/courses.schema';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { courses } from '@/infrastructure/db/schema';
import { revalidatePath } from 'next/cache';

export const createCourseAction = actionClient
  .schema(createCourseSchema)
  .action(async ({ parsedInput: { title, description, credits } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    await db.insert(courses).values({
      title,
      description,
      credits,
      instructorId: user.id,
    });

    revalidatePath('/courses');
    return { success: true };
  });
