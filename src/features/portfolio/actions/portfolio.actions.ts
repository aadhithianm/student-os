'use server';

import { actionClient } from '@/core/actions/safe-action';
import { createProjectSchema } from '../model/portfolio.schema';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { portfolioProjects } from '@/infrastructure/db/schema';
import { revalidatePath } from 'next/cache';

export const createProjectAction = actionClient
  .schema(createProjectSchema)
  .action(async ({ parsedInput: { title, description, projectUrl, githubUrl, techStack } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    await db.insert(portfolioProjects).values({
      title,
      description,
      projectUrl: projectUrl || null,
      githubUrl: githubUrl || null,
      techStack: techStack.split(',').map((s) => s.trim()).filter(Boolean),
      userId: user.id,
    });

    revalidatePath('/portfolio');
    return { success: true };
  });
