'use server';

import { actionClient } from '@/core/actions/safe-action';
import { z } from 'zod';
import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { skills } from '@/infrastructure/db/schema';
import { revalidatePath } from 'next/cache';
import { generateObject } from 'ai';
import { google } from '@ai-sdk/google';

const extractSkillsSchema = z.object({
  noteContent: z.string().min(10, 'Note is too short to extract skills from.'),
});

// The structure we want the LLM to return
const skillsExtractionSchema = z.object({
  extractedSkills: z.array(
    z.object({
      name: z.string().describe('The name of the skill, e.g. React, Python, Data Analysis'),
      category: z.string().describe('The broad category, e.g. Frontend, Backend, Soft Skills, Mathematics'),
      proficiency: z.number().min(1).max(100).describe('Estimated proficiency from 1 to 100 based on the depth of the notes'),
    })
  ).describe('An array of skills extracted from the user\'s academic notes.'),
});

export const extractSkillsFromNoteAction = actionClient
  .schema(extractSkillsSchema)
  .action(async ({ parsedInput: { noteContent } }) => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      throw new Error('Unauthorized');
    }

    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY && !process.env.OPENAI_API_KEY) {
      throw new Error('LLM API Key is missing. Please add it to your .env.local file.');
    }

    try {
      const { object } = await generateObject({
        model: google('gemini-2.5-flash'), // You can change this to openai('gpt-4o-mini') if you prefer
        schema: skillsExtractionSchema,
        prompt: `Analyze the following academic notes/course material and extract the core professional skills the student is learning.
        For each skill, determine a broad category (like Frontend, Data Science, Writing) and estimate a proficiency (1-100) based on how advanced the topic is.
        Return ONLY the JSON array.
        
        Notes content:
        "${noteContent}"`,
      });

      if (object.extractedSkills.length === 0) {
        return { success: false, message: 'No skills found in this note.' };
      }

      // Insert all extracted skills into the database
      const skillsToInsert = object.extractedSkills.map((skill) => ({
        userId: user.id,
        name: skill.name,
        category: skill.category,
        proficiency: skill.proficiency,
      }));

      await db.insert(skills).values(skillsToInsert);
      
      revalidatePath('/skills');
      revalidatePath('/notes');
      
      return { 
        success: true, 
        count: skillsToInsert.length,
        skills: skillsToInsert 
      };
    } catch (error: any) {
      console.error('AI Extraction Error:', error);
      throw new Error(error.message || 'Failed to extract skills using AI.');
    }
  });
