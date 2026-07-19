import { pgTable, uuid, varchar, date, boolean, timestamp } from 'drizzle-orm/pg-core';
import { users } from './users';

export const terms = pgTable('terms', {
  id: uuid('id').defaultRandom().primaryKey(),
  // userId ownership — clean FK so multi-user/group scoping only needs a join table later.
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  name: varchar('name', { length: 100 }).notNull(), // e.g. "Fall 2026", "Semester 4"
  startDate: date('start_date').notNull(),
  endDate: date('end_date').notNull(),
  isActive: boolean('is_active').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});
