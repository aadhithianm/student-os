import { pgTable, uuid, varchar, text, integer, timestamp } from 'drizzle-orm/pg-core';
import { users } from './users';
import { terms } from './terms';

export const courses = pgTable('courses', {
  id: uuid('id').defaultRandom().primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  instructorId: uuid('instructor_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  // Term reference — nullable so existing rows aren't broken; backfill via UI.
  termId: uuid('term_id').references(() => terms.id, { onDelete: 'set null' }),
  code: varchar('code', { length: 20 }), // e.g. "CS301"
  color: varchar('color', { length: 7 }), // hex color e.g. "#4F46E5"
  credits: integer('credits').default(3).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
