import { eq, desc, and } from 'drizzle-orm';
import { db } from '@/infrastructure/db/drizzle';
import { tasks } from '@/infrastructure/db/schema';

export const TasksRepository = {
  /**
   * Fetches all tasks for a given user ordered by creation date (newest first).
   * userId is always the primary ownership filter — clean for future group access
   * via a memberships join without changing this signature.
   */
  async getTasksByUserId(userId: string) {
    return db.query.tasks.findMany({
      where: eq(tasks.userId, userId),
      with: { course: true },
      orderBy: [desc(tasks.createdAt)],
    });
  },

  async createTask(data: {
    userId: string;
    title: string;
    description?: string;
    dueDate?: Date;
    courseId?: string;
  }) {
    const [task] = await db
      .insert(tasks)
      .values({
        userId: data.userId,
        title: data.title,
        description: data.description,
        dueDate: data.dueDate,
        courseId: data.courseId ?? null,
      })
      .returning();
    return task;
  },

  async updateTaskStatus(id: string, userId: string, status: 'todo' | 'in_progress' | 'done') {
    const [task] = await db
      .update(tasks)
      .set({ status, updatedAt: new Date() })
      // userId guard on every write — ownership enforced at the DB layer.
      .where(and(eq(tasks.id, id), eq(tasks.userId, userId)))
      .returning();
    return task;
  },

  async deleteTask(id: string, userId: string) {
    await db
      .delete(tasks)
      .where(and(eq(tasks.id, id), eq(tasks.userId, userId)));
  },
};
