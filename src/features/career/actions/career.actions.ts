'use server';

import { actionClient } from '@/core/actions/safe-action';
import { createApplicationSchema, updateApplicationStatusSchema } from '../model/career.schema';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { jobApplications } from '@/infrastructure/db/schema';
import { eq, and } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export const createApplicationAction = actionClient
  .schema(createApplicationSchema)
  .action(async ({ parsedInput: { company, position, status, url } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    await db.insert(jobApplications).values({
      company,
      position,
      status,
      url: url || null,
      userId: user.id,
      appliedAt: status !== 'wishlist' ? new Date() : null,
    });

    revalidatePath('/career');
    return { success: true };
  });

export const updateApplicationStatusAction = actionClient
  .schema(updateApplicationStatusSchema)
  .action(async ({ parsedInput: { id, status } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    await db
      .update(jobApplications)
      .set({ 
        status, 
        updatedAt: new Date(),
        // Only set appliedAt if moving from wishlist to applied
        ...(status === 'applied' && { appliedAt: new Date() }) 
      })
      .where(and(eq(jobApplications.id, id), eq(jobApplications.userId, user.id)));

    revalidatePath('/career');
    return { success: true };
  });
