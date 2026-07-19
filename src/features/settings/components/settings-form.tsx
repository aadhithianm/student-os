'use client';

import { useForm } from 'react-hook-form';
import { useAction } from 'next-safe-action/hooks';
import { updateProfileAction } from '../actions/settings.actions';
import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { Label } from '@/ui/components/label';

interface SettingsFormProps {
  initialData: {
    fullName: string;
    avatarUrl: string;
  };
}

export function SettingsForm({ initialData }: SettingsFormProps) {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      fullName: initialData.fullName || '',
      avatarUrl: initialData.avatarUrl || '',
    },
  });

  const { execute, isExecuting } = useAction(updateProfileAction);

  return (
    <form onSubmit={handleSubmit(execute)} className="space-y-6 max-w-xl">
      <div className="space-y-2">
        <Label htmlFor="fullName">Full Name</Label>
        <Input id="fullName" {...register('fullName')} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="avatarUrl">Avatar URL</Label>
        <Input id="avatarUrl" placeholder="https://github.com/..." {...register('avatarUrl')} />
      </div>

      <Button type="submit" disabled={isExecuting}>
        {isExecuting ? 'Saving...' : 'Save Changes'}
      </Button>
    </form>
  );
}
