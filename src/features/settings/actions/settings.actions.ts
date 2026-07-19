'use server';

import { actionClient } from '@/core/actions/safe-action';
import { z } from 'zod';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { users } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

const updateProfileSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  avatarUrl: z.union([z.literal(''), z.string().url('Invalid URL')]).optional(),
});

export const updateProfileAction = actionClient
  .schema(updateProfileSchema)
  .action(async ({ parsedInput: { fullName, avatarUrl } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    await db
      .update(users)
      .set({
        fullName,
        avatarUrl: avatarUrl || null,
        updatedAt: new Date(),
      })
      .where(eq(users.id, user.id));

    revalidatePath('/settings');
    revalidatePath('/', 'layout');
    return { success: true };
  });
