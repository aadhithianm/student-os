'use server';

import { authActionClient } from '@/core/actions/safe-action';
import { createFlashcardSchema, reviewFlashcardSchema, deleteFlashcardSchema } from '../model/flashcards.schema';
import { FlashcardsRepository } from '../repositories/flashcards.repository';
import { revalidatePath } from 'next/cache';

export const createFlashcardAction = authActionClient
  .schema(createFlashcardSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await FlashcardsRepository.createFlashcard({
      userId: user.id,
      noteId: parsedInput.noteId,
      question: parsedInput.question,
      answer: parsedInput.answer,
    });
    revalidatePath('/dashboard');
    return { success: true };
  });

export const reviewFlashcardAction = authActionClient
  .schema(reviewFlashcardSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await FlashcardsRepository.reviewFlashcard(parsedInput.id, user.id, parsedInput.grade);
    revalidatePath('/dashboard');
    return { success: true };
  });

export const deleteFlashcardAction = authActionClient
  .schema(deleteFlashcardSchema)
  .action(async ({ parsedInput, ctx: { user } }) => {
    await FlashcardsRepository.deleteFlashcard(parsedInput.id, user.id);
    revalidatePath('/dashboard');
    return { success: true };
  });
