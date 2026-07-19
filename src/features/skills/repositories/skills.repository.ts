import { db } from '@/infrastructure/db/drizzle';
import { skills } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';

export class SkillsRepository {
  static async getSkillsByUserId(userId: string) {
    return await db.select().from(skills).where(eq(skills.userId, userId));
  }

  static async getRadarChartData(userId: string) {
    const userSkills = await this.getSkillsByUserId(userId);

    // Group by category and calculate average proficiency
    const categoryMap = new Map<string, { total: number; count: number }>();

    for (const skill of userSkills) {
      const existing = categoryMap.get(skill.category) || { total: 0, count: 0 };
      categoryMap.set(skill.category, {
        total: existing.total + skill.proficiency,
        count: existing.count + 1,
      });
    }

    const chartData = Array.from(categoryMap.entries()).map(([category, stats]) => ({
      category,
      proficiency: Math.round(stats.total / stats.count),
    }));

    // Recharts radar chart works best with at least 3 points.
    // If the user has fewer than 3 categories, we can pad it with empty ones for visualization sake.
    if (chartData.length > 0 && chartData.length < 3) {
      const paddingCategories = ['Other', 'General', 'Soft Skills'];
      let i = 0;
      while (chartData.length < 3) {
        if (!categoryMap.has(paddingCategories[i])) {
          chartData.push({ category: paddingCategories[i], proficiency: 0 });
        }
        i++;
      }
    }

    return chartData;
  }
}
