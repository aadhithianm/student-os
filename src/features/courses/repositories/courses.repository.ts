import { eq } from 'drizzle-orm';
import { db } from '@/infrastructure/db/drizzle';
import { courses, enrollments } from '@/infrastructure/db/schema';

export const CoursesRepository = {
  /**
   * Fetches all courses a user is actively enrolled in.
   */
  async getEnrolledCourses(userId: string) {
    return db
      .select({
        id: courses.id,
        title: courses.title,
        description: courses.description,
        credits: courses.credits,
        code: courses.code,
        color: courses.color,
        status: enrollments.status,
        enrolledAt: enrollments.enrolledAt,
      })
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.userId, userId));
  },

  /**
   * Fetches all courses available in the system.
   */
  async getAllCourses() {
    return db.select().from(courses);
  },
};
