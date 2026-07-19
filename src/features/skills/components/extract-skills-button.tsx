'use client';

import { useState } from 'react';
import { useAction } from 'next-safe-action/hooks';
import { extractSkillsFromNoteAction } from '../actions/ai.actions';
import { Button } from '@/ui/components/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface ExtractSkillsButtonProps {
  noteContent: string;
}

export function ExtractSkillsButton({ noteContent }: ExtractSkillsButtonProps) {
  const [hasExtracted, setHasExtracted] = useState(false);

  const { execute, isExecuting } = useAction(extractSkillsFromNoteAction, {
    onSuccess: (result) => {
      if (result.data?.success) {
        toast.success(`AI extracted ${result.data.count} skill(s) from this note!`);
        setHasExtracted(true);
      } else {
        toast.info(result.data?.message || 'No skills extracted.');
      }
    },
    onError: (error) => {
      toast.error(error.error.serverError || 'Failed to extract skills using AI.');
    }
  });

  return (
    <Button 
      variant="outline" 
      size="sm" 
      className="h-8 gap-1.5 text-xs font-medium"
      onClick={(e) => {
        e.stopPropagation();
        execute({ noteContent });
      }}
      disabled={isExecuting || hasExtracted}
    >
      {isExecuting ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : (
        <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
      )}
      {hasExtracted ? 'Extracted' : 'Extract Skills'}
    </Button>
  );
}
