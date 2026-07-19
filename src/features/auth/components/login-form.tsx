'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { loginSchema, type LoginInput } from '../model/auth.schema';
import { loginAction } from '../actions/auth.actions';
import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';


import { Label } from '@/ui/components/label';

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema as any),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { execute, isExecuting, result } = useAction(loginAction, {
    onSuccess: () => {
      window.location.href = '/dashboard';
    },
  });

  function onSubmit(values: LoginInput) {
    execute(values);
  }

  return (
    <div className="mx-auto w-full max-w-sm space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight">Welcome back</h1>
        <p className="text-sm text-neutral-500">
          Enter your email to sign in to your account
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          {isExecuting ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>
    </div>
  );
}
