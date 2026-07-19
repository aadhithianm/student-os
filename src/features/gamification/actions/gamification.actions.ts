'use server';

import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { userStreaks, activityLogs } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

export async function logActivityAction(activityType: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Unauthorized');
  }

  // Log activity
  await db.insert(activityLogs).values({
    userId: user.id,
    activityType,
  });

  // Update streak
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const existingStreak = await db.query.userStreaks.findFirst({
    where: eq(userStreaks.userId, user.id),
  });

  if (!existingStreak) {
    await db.insert(userStreaks).values({
      userId: user.id,
      currentStreak: 1,
      longestStreak: 1,
      lastActiveAt: new Date(),
    });
  } else {
    let newStreak = existingStreak.currentStreak;
    const lastActive = existingStreak.lastActiveAt ? new Date(existingStreak.lastActiveAt) : new Date(0);
    lastActive.setHours(0, 0, 0, 0);

    const diffDays = Math.floor((today.getTime() - lastActive.getTime()) / (1000 * 3600 * 24));

    if (diffDays === 1) {
      // Consecutive day
      newStreak += 1;
    } else if (diffDays > 1) {
      // Missed a day, streak resets
      newStreak = 1;
    }
    // If diffDays === 0, they already did activity today, streak stays the same

    const longest = Math.max(newStreak, existingStreak.longestStreak);

    await db.update(userStreaks)
      .set({
        currentStreak: newStreak,
        longestStreak: longest,
        lastActiveAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(userStreaks.userId, user.id));
  }

  revalidatePath('/dashboard');
}
