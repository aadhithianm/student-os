import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { notes, courses } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';
import { KnowledgeGraphClient } from './knowledge-client';

const mockLinks = [
  { id: "link1", sourceId: "note2", targetId: "note1" },
  { id: "link2", sourceId: "note1", targetId: "cs301" }
];

export default async function KnowledgePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return null;

  const [dbNotes, dbCourses] = await Promise.all([
    db.query.notes.findMany({ where: eq(notes.userId, user.id) }),
    db.query.courses.findMany({ where: eq(courses.instructorId, user.id) }) // Wait, enrollments? Actually let's just get courses linked to notes
  ]);
  
  // It's safer to get all courses this user is enrolled in. Since `courses.instructorId` might be empty for students.
  // Using the new repository:
  const { CoursesRepository } = await import('@/features/courses/repositories/courses.repository');
  const userCourses = await CoursesRepository.getEnrolledCourses(user.id);

  const coursesList = userCourses.map(c => ({
    id: c.id,
    name: c.title,
    code: c.code,
    color: c.color,
  }));

  const notesList = dbNotes.map(n => ({
    id: n.id,
    courseId: n.courseId,
    title: n.title,
  }));

  return <KnowledgeGraphClient coursesList={coursesList} notesList={notesList} linksList={mockLinks} />;
}
