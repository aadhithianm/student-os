import { db } from './src/infrastructure/db/drizzle';
import { courses, enrollments } from './src/infrastructure/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
  try {
    const res = await db
      .select({
        id: courses.id,
        title: courses.title,
        description: courses.description,
        credits: courses.credits,
        status: enrollments.status,
        enrolledAt: enrollments.enrolledAt,
      })
      .from(enrollments)
      .innerJoin(courses, eq(enrollments.courseId, courses.id))
      .where(eq(enrollments.userId, '86f50e00-063d-4b22-8845-00129db3466e'));
    console.log(res);
  } catch (err) {
    console.error("ERROR:");
    console.error(err);
  }
  process.exit(0);
}

main();
