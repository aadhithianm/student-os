'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAction } from 'next-safe-action/hooks';
import { loginSchema, type LoginInput } from '../model/auth.schema';
import { loginAction } from '../actions/auth.actions';
import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { SocialAuthButtons } from './social-auth-buttons';
import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

import { Label } from '@/ui/components/label';

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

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

  const router = useRouter();

  const { execute, isExecuting, result } = useAction(loginAction, {
    onSuccess: () => {
      toast.success('Successfully logged in');
      router.push('/dashboard');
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
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" placeholder="m@example.com" type="email" className="bg-white/5 border-white/10" {...register('email')} />
          {errors.email && (
            <p className="text-xs text-destructive">{errors.email.message}</p>
          )}
        </div>
        
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="#" className="text-xs text-primary hover:underline" onClick={(e) => { e.preventDefault(); toast.info("Password reset flow coming soon!"); }}>
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <Input id="password" type={showPassword ? "text" : "password"} className="bg-white/5 border-white/10 pr-10" {...register('password')} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-destructive">{errors.password.message}</p>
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
      
      <SocialAuthButtons />

      <div className="mt-8 text-center text-sm text-muted-foreground">
        Don't have an account?{' '}
        <Link href="/signup" className="text-primary hover:underline">
          Sign up
        </Link>
      </div>
    </div>
  );
}
