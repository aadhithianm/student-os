'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/components/card';
import { Badge } from '@/ui/components/badge';
import { Button } from '@/ui/components/button';
import { ExternalLink, Building2 } from 'lucide-react';

interface JobApplication {
  id: string;
  company: string;
  position: string;
  status: 'wishlist' | 'applied' | 'interviewing' | 'offered' | 'rejected';
  url: string | null;
  appliedAt: Date | null;
}

interface JobBoardProps {
  applications: JobApplication[];
}

const columns = [
  { id: 'wishlist', title: 'Wishlist' },
  { id: 'applied', title: 'Applied' },
  { id: 'interviewing', title: 'Interviewing' },
  { id: 'offered', title: 'Offered' },
  { id: 'rejected', title: 'Rejected' },
] as const;

export function JobBoard({ applications }: JobBoardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
      {columns.map((column) => {
        const columnApps = applications.filter((app) => app.status === column.id);

        return (
          <div key={column.id} className="flex flex-col gap-3 min-w-[250px]">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{column.title}</h3>
              <Badge variant="secondary">{columnApps.length}</Badge>
            </div>

            <div className="flex flex-col gap-3">
              {columnApps.length === 0 ? (
                <div className="border border-dashed rounded-lg p-4 text-center text-sm text-muted-foreground">
                  Empty
                </div>
              ) : (
                columnApps.map((app) => (
                  <Card key={app.id} className="flex flex-col cursor-pointer hover:border-primary/50 transition-colors">
                    <CardHeader className="p-4 pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="text-sm font-semibold truncate" title={app.position}>
                          {app.position}
                        </CardTitle>
                        {app.url && (
                          <a href={app.url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                            <ExternalLink className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                      <CardDescription className="flex items-center gap-1.5 text-xs">
                        <Building2 className="w-3 h-3" />
                        <span className="truncate">{app.company}</span>
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      {app.appliedAt && (
                        <p className="text-[10px] text-muted-foreground">
                          Applied: {app.appliedAt.toLocaleDateString()}
                        </p>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
