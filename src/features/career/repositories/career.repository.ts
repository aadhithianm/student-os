import { db } from '@/infrastructure/db/drizzle';
import { jobApplications } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';

export class CareerRepository {
  static async getApplicationsByUserId(userId: string) {
    return await db.select().from(jobApplications).where(eq(jobApplications.userId, userId));
  }
}
