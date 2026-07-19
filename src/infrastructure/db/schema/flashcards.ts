import { pgTable, uuid, text, timestamp, integer, real } from 'drizzle-orm/pg-core';
import { users } from './users';
import { notes } from './notes';

export const flashcards = pgTable('flashcards', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  // Nullable: flashcards can exist without a linked note (manual creation).
  noteId: uuid('note_id').references(() => notes.id, { onDelete: 'set null' }),
  question: text('question').notNull(),
  answer: text('answer').notNull(),
  // SM-2 spaced repetition fields
  nextReviewDate: timestamp('next_review_date').defaultNow().notNull(),
  interval: integer('interval').default(1).notNull(),       // days
  easeFactor: real('ease_factor').default(2.5).notNull(),   // SM-2 EF
  repetitions: integer('repetitions').default(0).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
