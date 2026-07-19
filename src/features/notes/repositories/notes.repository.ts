import { eq } from 'drizzle-orm';
import { db } from '@/infrastructure/db/drizzle';
import { notes } from '@/infrastructure/db/schema';

export const NotesRepository = {
  /**
   * Fetches all notes for a given user, including the course relation.
   */
  async getNotesByUserId(userId: string) {
    return db.query.notes.findMany({
      where: eq(notes.userId, userId),
      with: {
        course: true,
      },
      orderBy: (notes, { desc }) => [desc(notes.createdAt)],
    });
  },
};
