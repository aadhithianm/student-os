import { eq } from 'drizzle-orm';
import { db } from '@/infrastructure/db/drizzle';
import { portfolioProjects } from '@/infrastructure/db/schema';

export const PortfolioRepository = {
  /**
   * Fetches all portfolio projects for a given user.
   */
  async getProjectsByUserId(userId: string) {
    return db
      .select()
      .from(portfolioProjects)
      .where(eq(portfolioProjects.userId, userId))
      .orderBy(portfolioProjects.createdAt);
  },
};
