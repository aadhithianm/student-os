export * from './users';
export * from './terms';
export * from './courses';
export * from './enrollments';
export * from './portfolio';
export * from './notes';
export * from './tasks';
export * from './class-sessions';
export * from './flashcards';
export * from './skills';
export * from './career';
export * from './gamification';

import { relations } from 'drizzle-orm';
import { users } from './users';
import { terms } from './terms';
import { courses } from './courses';
import { enrollments } from './enrollments';
import { portfolioProjects } from './portfolio';
import { notes } from './notes';
import { tasks } from './tasks';
import { classSessions } from './class-sessions';
import { flashcards } from './flashcards';
import { skills } from './skills';
import { jobApplications } from './career';
import { userStreaks, activityLogs } from './gamification';

export const usersRelations = relations(users, ({ many, one }) => ({
  terms: many(terms),
  courses: many(courses),
  enrollments: many(enrollments),
  portfolioProjects: many(portfolioProjects),
  notes: many(notes),
  tasks: many(tasks),
  classSessions: many(classSessions),
  flashcards: many(flashcards),
  skills: many(skills),
  jobApplications: many(jobApplications),
  streaks: one(userStreaks, { fields: [users.id], references: [userStreaks.userId] }),
  activityLogs: many(activityLogs),
}));

export const userStreaksRelations = relations(userStreaks, ({ one }) => ({
  user: one(users, { fields: [userStreaks.userId], references: [users.id] }),
}));

export const activityLogsRelations = relations(activityLogs, ({ one }) => ({
  user: one(users, { fields: [activityLogs.userId], references: [users.id] }),
}));

export const termsRelations = relations(terms, ({ one, many }) => ({
  user: one(users, { fields: [terms.userId], references: [users.id] }),
  courses: many(courses),
}));

export const coursesRelations = relations(courses, ({ one, many }) => ({
  instructor: one(users, { fields: [courses.instructorId], references: [users.id] }),
  term: one(terms, { fields: [courses.termId], references: [terms.id] }),
  enrollments: many(enrollments),
  notes: many(notes),
  tasks: many(tasks),
  classSessions: many(classSessions),
}));

export const tasksRelations = relations(tasks, ({ one }) => ({
  user: one(users, { fields: [tasks.userId], references: [users.id] }),
  course: one(courses, { fields: [tasks.courseId], references: [courses.id] }),
}));

export const classSessionsRelations = relations(classSessions, ({ one }) => ({
  user: one(users, { fields: [classSessions.userId], references: [users.id] }),
  course: one(courses, { fields: [classSessions.courseId], references: [courses.id] }),
}));

export const flashcardsRelations = relations(flashcards, ({ one }) => ({
  user: one(users, { fields: [flashcards.userId], references: [users.id] }),
  note: one(notes, { fields: [flashcards.noteId], references: [notes.id] }),
}));

export const portfolioProjectsRelations = relations(portfolioProjects, ({ one }) => ({
  user: one(users, { fields: [portfolioProjects.userId], references: [users.id] }),
}));

export const notesRelations = relations(notes, ({ one, many }) => ({
  user: one(users, { fields: [notes.userId], references: [users.id] }),
  course: one(courses, { fields: [notes.courseId], references: [courses.id] }),
  flashcards: many(flashcards),
}));

export const enrollmentsRelations = relations(enrollments, ({ one }) => ({
  user: one(users, { fields: [enrollments.userId], references: [users.id] }),
  course: one(courses, { fields: [enrollments.courseId], references: [courses.id] }),
}));

export const skillsRelations = relations(skills, ({ one }) => ({
  user: one(users, { fields: [skills.userId], references: [users.id] }),
}));

export const jobApplicationsRelations = relations(jobApplications, ({ one }) => ({
  user: one(users, { fields: [jobApplications.userId], references: [users.id] }),
}));
