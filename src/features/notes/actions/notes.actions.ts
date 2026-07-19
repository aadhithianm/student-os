'use server';

import { actionClient } from '@/core/actions/safe-action';
import { createNoteSchema, updateNoteSchema } from '../model/notes.schema';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { notes } from '@/infrastructure/db/schema';
import { revalidatePath } from 'next/cache';
import { eq, and } from 'drizzle-orm';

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

    const [note] = await db.insert(notes).values({
      title,
      content,
      courseId,
      userId: user.id,
    }).returning();

    revalidatePath('/dashboard/notes');
    revalidatePath('/dashboard/knowledge');
    return { success: true, note };
  });

export const updateNoteAction = actionClient
  .schema(updateNoteSchema)
  .action(async ({ parsedInput: { id, title, content } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    const updates: any = { updatedAt: new Date() };
    if (title !== undefined) updates.title = title;
    if (content !== undefined) updates.content = content;

    await db.update(notes)
      .set(updates)
      .where(and(eq(notes.id, id), eq(notes.userId, user.id)));

    revalidatePath(`/dashboard/knowledge/${id}`);
    revalidatePath('/dashboard/knowledge');
    revalidatePath('/dashboard/notes');
    return { success: true };
  });
