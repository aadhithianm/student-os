import { createClient } from '@/infrastructure/auth/server';
import { SkillsRepository } from '@/features/skills/repositories/skills.repository';
import { SkillsRadarChart } from '@/features/skills/components/skills-radar-chart';
import { CreateSkillSheet } from '@/features/skills/components/create-skill-sheet';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/components/card';

export default async function SkillsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const chartData = user ? await SkillsRepository.getRadarChartData(user.id) : [];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Skills Matrix</h1>
          <p className="text-muted-foreground mt-2">
            Visualize your strengths and track your professional growth.
          </p>
        </div>
        
        {user && <CreateSkillSheet />}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader className="items-center pb-4">
            <CardTitle>Capability Radar</CardTitle>
            <CardDescription>
              Your skills mapped across different domains.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1 pb-0">
            <SkillsRadarChart data={chartData} />
          </CardContent>
        </Card>

        {/* This second card could hold a detailed list or table of the raw skills, or AI recommendations in the future */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Analytics</CardTitle>
            <CardDescription>
              Detailed breakdown of your competencies.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <div className="space-y-4">
                {chartData.map((d) => (
                  <div key={d.category} className="flex items-center justify-between">
                    <span className="font-medium">{d.category}</span>
                    <span className="text-muted-foreground">{d.proficiency}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-muted-foreground mt-8">
                No analytics available.
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
