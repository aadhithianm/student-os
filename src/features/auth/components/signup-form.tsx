'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { signupSchema, type SignupInput } from '../model/auth.schema';
import { signupAction } from '../actions/auth.actions';
import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { Label } from '@/ui/components/label';

export function SignupForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema as any),
    defaultValues: {
      email: '',
      password: '',
      fullName: '',
    },
  });

  const router = useRouter();

  const { execute, isExecuting, result } = useAction(signupAction, {
    onSuccess: () => {
      toast.success('Account created successfully');
      router.push('/dashboard');
    },
  });

  function onSubmit(values: SignupInput) {
    execute(values);
  }

  return (
    <div className="mx-auto w-full max-w-sm space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Create an account</h1>
        <p className="text-sm text-neutral-500">
          Enter your details below to create your account
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name</Label>
          <Input id="fullName" placeholder="John Doe" {...register('fullName')} />
          {errors.fullName && (
            <p className="text-sm text-destructive">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" placeholder="m@example.com" type="email" {...register('email')} />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...register('password')} />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        {result.serverError && (
          <p className="text-sm font-medium text-destructive">
            {result.serverError}
          </p>
        )}

        <Button type="submit" className="w-full" disabled={isExecuting}>
          {isExecuting ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
    </div>
  );
}
