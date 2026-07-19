'use server';

import { actionClient } from '@/core/actions/safe-action';
import { createNoteSchema } from '../model/notes.schema';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { notes } from '@/infrastructure/db/schema';
import { revalidatePath } from 'next/cache';

export const createNoteAction = actionClient
  .schema(createNoteSchema)
  .action(async ({ parsedInput: { title, content, courseId } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    await db.insert(notes).values({
      title,
      content,
      courseId,
      userId: user.id,
    });

    revalidatePath('/notes');
    return { success: true };
  });
