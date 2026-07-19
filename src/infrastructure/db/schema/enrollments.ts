import { pgTable, uuid, timestamp, pgEnum, primaryKey } from 'drizzle-orm/pg-core';
import { users } from './users';
import { courses } from './courses';

export const enrollmentStatusEnum = pgEnum('enrollment_status', ['active', 'completed', 'dropped']);

export const enrollments = pgTable(
  'enrollments',
  {
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    courseId: uuid('course_id')
      .notNull()
      .references(() => courses.id, { onDelete: 'cascade' }),
    status: enrollmentStatusEnum('status').default('active').notNull(),
    enrolledAt: timestamp('enrolled_at').defaultNow().notNull(),
  },
  (t) => ({
    pk: primaryKey({ columns: [t.userId, t.courseId] }),
  })
);
