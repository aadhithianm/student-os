import { pgTable, timestamp, integer, uuid, text } from 'drizzle-orm/pg-core';
import { users } from './users';

export const userStreaks = pgTable('streaks', {
  id: uuid('id')
    .primaryKey()
    .defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' })
    .unique(),
  currentStreak: integer('current_streak').notNull().default(0),
  longestStreak: integer('longest_streak').notNull().default(0),
  lastActiveAt: timestamp('last_active_at', { mode: 'date' }),
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { mode: 'date' }).notNull().defaultNow(),
});

export const activityLogs = pgTable('activities', {
  id: uuid('id')
    .primaryKey()
    .defaultRandom(),
  userId: uuid('user_id')
    .notNull()
    .references(() => users.id, { onDelete: 'cascade' }),
  activityType: text('activity_type').notNull(), // 'flashcard_review', 'note_created', 'login'
  createdAt: timestamp('created_at', { mode: 'date' }).notNull().defaultNow(),
});
