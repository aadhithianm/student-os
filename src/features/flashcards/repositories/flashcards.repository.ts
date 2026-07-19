import { eq, and, lte } from 'drizzle-orm';
import { db } from '@/infrastructure/db/drizzle';
import { flashcards } from '@/infrastructure/db/schema';

export const FlashcardsRepository = {
  async getFlashcardsByUserId(userId: string) {
    return db.query.flashcards.findMany({
      where: eq(flashcards.userId, userId),
      with: { note: true },
      orderBy: (f, { asc }) => [asc(f.nextReviewDate)],
    });
  },

  /** Cards whose nextReviewDate is now or in the past — due for SM-2 review. */
  async getDueFlashcards(userId: string) {
    return db.query.flashcards.findMany({
      where: and(
        eq(flashcards.userId, userId),
        lte(flashcards.nextReviewDate, new Date()),
      ),
      orderBy: (f, { asc }) => [asc(f.nextReviewDate)],
    });
  },

  async createFlashcard(data: {
    userId: string;
    noteId?: string;
    question: string;
    answer: string;
  }) {
    const [card] = await db
      .insert(flashcards)
      .values({
        userId: data.userId,
        noteId: data.noteId ?? null,
        question: data.question,
        answer: data.answer,
      })
      .returning();
    return card;
  },

  /**
   * Apply SM-2 spaced repetition after a review.
   * grade: 0-5 (0-2 = fail, 3-5 = pass)
   */
  async reviewFlashcard(id: string, userId: string, grade: number) {
    const card = await db.query.flashcards.findFirst({
      where: and(eq(flashcards.id, id), eq(flashcards.userId, userId)),
    });
    if (!card) throw new Error('Flashcard not found');

    let { repetitions, interval, easeFactor } = card;

    if (grade >= 3) {
      if (repetitions === 0) interval = 1;
      else if (repetitions === 1) interval = 6;
      else interval = Math.ceil(interval * easeFactor);
      repetitions += 1;
    } else {
      repetitions = 0;
      interval = 1;
    }

    easeFactor = Math.max(
      1.3,
      easeFactor + 0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02),
    );

    const nextReviewDate = new Date(Date.now() + interval * 24 * 60 * 60 * 1000);

    const [updated] = await db
      .update(flashcards)
      .set({ repetitions, interval, easeFactor, nextReviewDate, updatedAt: new Date() })
      .where(and(eq(flashcards.id, id), eq(flashcards.userId, userId)))
      .returning();
    return updated;
  },

  async deleteFlashcard(id: string, userId: string) {
    await db
      .delete(flashcards)
      .where(and(eq(flashcards.id, id), eq(flashcards.userId, userId)));
  },
};
