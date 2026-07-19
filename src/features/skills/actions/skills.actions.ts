'use server';

import { actionClient } from '@/core/actions/safe-action';
import { createSkillSchema } from '../model/skills.schema';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { skills } from '@/infrastructure/db/schema';
import { revalidatePath } from 'next/cache';

export const createSkillAction = actionClient
  .schema(createSkillSchema)
  .action(async ({ parsedInput: { name, category, proficiency } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    await db.insert(skills).values({
      name,
      category,
      proficiency,
      userId: user.id,
    });

    revalidatePath('/skills');
    return { success: true };
  });
