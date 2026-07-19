export * from './users';
export * from './courses';
export * from './enrollments';
export * from './portfolio';
export * from './notes';
export * from './skills';
export * from './career';

import { relations } from 'drizzle-orm';
import { users } from './users';
import { courses } from './courses';
import { enrollments } from './enrollments';
import { portfolioProjects } from './portfolio';
import { notes } from './notes';
import { skills } from './skills';
import { jobApplications } from './career';

export const usersRelations = relations(users, ({ many }) => ({
  courses: many(courses), // Courses instructed by the user
  enrollments: many(enrollments),
  portfolioProjects: many(portfolioProjects),
  notes: many(notes),
  skills: many(skills),
  jobApplications: many(jobApplications),
}));

export const portfolioProjectsRelations = relations(portfolioProjects, ({ one }) => ({
  user: one(users, {
    fields: [portfolioProjects.userId],
    references: [users.id],
  }),
}));

export const coursesRelations = relations(courses, ({ one, many }) => ({
  instructor: one(users, {
    fields: [courses.instructorId],
    references: [users.id],
  }),
  enrollments: many(enrollments),
  notes: many(notes),
}));

export const notesRelations = relations(notes, ({ one }) => ({
  user: one(users, {
    fields: [notes.userId],
    references: [users.id],
  }),
  course: one(courses, {
    fields: [notes.courseId],
    references: [courses.id],
  }),
}));

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  user: one(users, {
    fields: [enrollments.userId],
    references: [users.id],
  }),
  course: one(courses, {
    fields: [enrollments.courseId],
    references: [courses.id],
  }),
}));



