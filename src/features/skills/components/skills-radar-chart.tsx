'use client';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/ui/components/chart';

interface SkillsRadarChartProps {
  data: Array<{ category: string; proficiency: number }>;
}

const chartConfig = {
  proficiency: {
    label: 'Proficiency',
    color: 'hsl(var(--primary))',
  },
};

export function SkillsRadarChart({ data }: SkillsRadarChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[300px] text-muted-foreground">
        <p>No skills logged yet.</p>
        <p className="text-sm">Add some skills to see your radar chart!</p>
      </div>
    );
  }

  return (
    <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[350px]">
      <RadarChart data={data} margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <PolarGrid />
        <PolarAngleAxis dataKey="category" />
        <PolarRadiusAxis angle={30} domain={[0, 100]} />
        <Radar
          dataKey="proficiency"
          fill="var(--color-proficiency)"
          fillOpacity={0.6}
          stroke="var(--color-proficiency)"
          strokeWidth={2}
        />
      </RadarChart>
    </ChartContainer>
  );
}
