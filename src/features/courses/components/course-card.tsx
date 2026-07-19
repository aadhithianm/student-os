import { BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/core/lib/utils';

interface CourseCardProps {
  course: {
    id: string;
    title: string;
    description: string | null;
    credits: number;
    status?: 'active' | 'completed' | 'dropped';
  };
}

const STATUS_STYLES = {
  active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  completed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  dropped: 'bg-muted text-muted-foreground border-border',
};

export function CourseCard({ course }: CourseCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="rounded-xl border bg-card text-card-foreground shadow flex flex-col p-6 h-full transition-colors hover:border-primary/30"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 bg-primary/10 rounded-lg text-primary">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-semibold leading-none tracking-tight line-clamp-1">
            {course.title}
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {course.credits} Credits
          </p>
        </div>
      </div>
      
      <p className="text-sm text-muted-foreground flex-1 line-clamp-3 mb-4">
        {course.description || 'No description provided.'}
      </p>

      {course.status && (
        <div className="mt-auto">
          <span className={cn(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] uppercase font-semibold tracking-wider",
            STATUS_STYLES[course.status]
          )}>
            {course.status}
          </span>
        </div>
      )}
    </motion.div>
  );
}
