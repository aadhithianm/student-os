import { eq, and, gte, lte } from 'drizzle-orm';
import { db } from '@/infrastructure/db/drizzle';
import { classSessions } from '@/infrastructure/db/schema';

export const ClassSessionsRepository = {
  async getSessionsByUserId(userId: string) {
    return db.query.classSessions.findMany({
      where: eq(classSessions.userId, userId),
      with: { course: true },
      orderBy: (s, { asc }) => [asc(s.startTime)],
    });
  },

  /** Returns sessions whose startTime falls within a given calendar day (UTC). */
  async getSessionsForDay(userId: string, date: Date) {
    const start = new Date(date);
    start.setUTCHours(0, 0, 0, 0);
    const end = new Date(date);
    end.setUTCHours(23, 59, 59, 999);

    return db.query.classSessions.findMany({
      where: and(
        eq(classSessions.userId, userId),
        gte(classSessions.startTime, start),
        lte(classSessions.startTime, end),
      ),
      with: { course: true },
      orderBy: (s, { asc }) => [asc(s.startTime)],
    });
  },

  async createSession(data: {
    userId: string;
    courseId: string;
    title: string;
    type: 'lecture' | 'lab' | 'tutorial' | 'meeting';
    startTime: Date;
    endTime: Date;
    location?: string;
  }) {
    const [session] = await db
      .insert(classSessions)
      .values({ ...data, location: data.location ?? null })
      .returning();
    return session;
  },

  async markAttendance(id: string, userId: string, isAttended: boolean) {
    const [session] = await db
      .update(classSessions)
      .set({ isAttended, updatedAt: new Date() })
      .where(and(eq(classSessions.id, id), eq(classSessions.userId, userId)))
      .returning();
    return session;
  },
};
