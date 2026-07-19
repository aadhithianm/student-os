'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/ui/components/button';
import { Input } from '@/ui/components/input';
import { Label } from '@/ui/components/label';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema, type SignupInput } from '../model/auth.schema';
import { signupAction } from '../actions/auth.actions';
import { useAction } from 'next-safe-action/hooks';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { SocialAuthButtons } from './social-auth-buttons';
import { ArrowRight, ArrowLeft, Check, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/core/lib/utils';

const MAJORS = [
  'Computer Science', 'Business', 'Engineering', 'Medicine', 'Arts', 'Law', 'Other'
];

const GOALS = [
  'Better Grades', 'Time Management', 'Networking', 'Career Prep', 'Skill Building'
];

const FACULTY = [
  'Dr. Alan Turing (CS)', 'Dr. Marie Curie (Sci)', 'Dr. Adam Smith (Bus)', 'Other'
];

export function MultiStageSignup() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState({
    major: '',
    goals: [] as string[],
    faculty: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema as any),
  });

  const password = watch('password', '');

  const router = useRouter();
  const { execute, isExecuting, result } = useAction(signupAction, {
    onSuccess: () => {
      toast.success('Account created successfully');
      router.push('/dashboard');
    },
  });

  const calculateStrength = (pwd: string) => {
    let score = 0;
    if (pwd.length >= 8) score += 25;
    if (/[A-Z]/.test(pwd)) score += 25;
    if (/[0-9]/.test(pwd)) score += 25;
    if (/[^A-Za-z0-9]/.test(pwd)) score += 25;
    return score;
  };

  const strength = calculateStrength(password);

  const nextStep = () => setStep((s) => Math.min(s + 1, 4));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const toggleGoal = (goal: string) => {
    setSelections(prev => ({
      ...prev,
      goals: prev.goals.includes(goal) 
        ? prev.goals.filter(g => g !== goal)
        : [...prev.goals, goal]
    }));
  };

  return (
    <div className="w-full relative min-h-[400px]">
      
      {/* Progress Bar */}
      <div className="absolute -top-6 left-0 w-full flex gap-1 h-1">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className={cn("flex-1 rounded-full transition-colors duration-500", i <= step ? "bg-primary" : "bg-white/10")} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2 text-center mb-8">
              <h1 className="text-2xl font-bold tracking-tight">What are you studying?</h1>
              <p className="text-sm text-neutral-500">Personalize your workspace.</p>
            </div>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {MAJORS.map(m => (
                <button
                  key={m}
                  onClick={() => {
                    setSelections(prev => ({ ...prev, major: m }));
                    setTimeout(nextStep, 300);
                  }}
                  className={cn(
                    "px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 outline-none hover:scale-105",
                    selections.major === m ? "bg-primary text-primary-foreground border-primary" : "bg-white/5 border-white/10 hover:border-white/20"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2 text-center mb-8">
              <h1 className="text-2xl font-bold tracking-tight">What are your goals?</h1>
              <p className="text-sm text-neutral-500">Select all that apply.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map(g => {
                const isSelected = selections.goals.includes(g);
                return (
                  <button
                    key={g}
                    onClick={() => toggleGoal(g)}
                    className={cn(
                      "flex items-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all text-left",
                      isSelected ? "bg-primary/10 border-primary text-primary" : "bg-white/5 border-white/10 text-muted-foreground hover:border-white/20"
                    )}
                  >
                    <div className={cn("w-4 h-4 rounded border flex items-center justify-center shrink-0", isSelected ? "bg-primary border-primary" : "border-white/20")}>
                      {isSelected && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    {g}
                  </button>
                )
              })}
            </div>
            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={prevStep} className="px-3 bg-transparent border-white/10"><ArrowLeft className="w-4 h-4" /></Button>
              <Button onClick={nextStep} className="flex-1" disabled={selections.goals.length === 0}>Continue <ArrowRight className="w-4 h-4 ml-2" /></Button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2 text-center mb-8">
              <h1 className="text-2xl font-bold tracking-tight">Who is your advisor?</h1>
              <p className="text-sm text-neutral-500">We'll link your courses automatically.</p>
            </div>
            
            <div className="flex flex-col gap-3">
              {FACULTY.map(f => (
                <button
                  key={f}
                  onClick={() => {
                    setSelections(prev => ({ ...prev, faculty: f }));
                    setTimeout(nextStep, 300);
                  }}
                  className={cn(
                    "p-4 rounded-xl border text-sm font-medium transition-all text-left flex justify-between items-center",
                    selections.faculty === f ? "bg-primary/10 border-primary text-primary" : "bg-white/5 border-white/10 hover:bg-white/10"
                  )}
                >
                  {f}
                  {selections.faculty === f && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
            <div className="flex gap-3 pt-2">
              <Button variant="outline" onClick={prevStep} className="px-3 bg-transparent border-white/10"><ArrowLeft className="w-4 h-4" /></Button>
              <Button onClick={nextStep} variant="secondary" className="flex-1 bg-white/5 text-foreground hover:bg-white/10">Skip for now</Button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="space-y-2 text-center">
              <h1 className="text-2xl font-bold tracking-tight">Save your workspace</h1>
              <p className="text-sm text-neutral-500">Create an account to lock in your setup.</p>
            </div>

            <form onSubmit={handleSubmit((values) => execute(values))} className="space-y-4">
              <div className="space-y-1">
                <Label htmlFor="fullName">Full Name</Label>
                <Input id="fullName" className="bg-white/5 border-white/10" {...register('fullName')} />
                {errors.fullName && <p className="text-xs text-destructive mt-1">{errors.fullName.message}</p>}
              </div>

              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" className="bg-white/5 border-white/10" {...register('email')} />
                {errors.email && <p className="text-xs text-destructive mt-1">{errors.email.message}</p>}
              </div>
              
              <div className="space-y-1 relative">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input id="password" type={showPassword ? "text" : "password"} className="bg-white/5 border-white/10 pr-10" {...register('password')} />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-destructive mt-1">{errors.password.message}</p>}
                
                {password.length > 0 && (
                  <div className="mt-2 space-y-1.5">
                    <div className="flex gap-1 h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                      <div className={cn("h-full transition-all duration-300", strength <= 25 ? "bg-red-500 w-1/4" : strength <= 50 ? "bg-amber-500 w-2/4" : strength <= 75 ? "bg-blue-500 w-3/4" : "bg-emerald-500 w-full")} />
                    </div>
                    <p className="text-[10px] text-muted-foreground text-right">
                      {strength <= 25 ? "Weak" : strength <= 50 ? "Fair" : strength <= 75 ? "Good" : "Strong"}
                    </p>
                  </div>
                )}
              </div>

              {result.serverError && <p className="text-sm font-medium text-destructive">{result.serverError}</p>}

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="outline" onClick={prevStep} className="px-3 bg-transparent border-white/10"><ArrowLeft className="w-4 h-4" /></Button>
                <Button type="submit" className="flex-1" disabled={isExecuting}>
                  {isExecuting ? 'Creating...' : 'Create Account'}
                </Button>
              </div>
            </form>

            <SocialAuthButtons />
          </motion.div>
        )}
      </AnimatePresence>
      
      {step === 1 && (
        <div className="mt-8 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link href="/login" className="text-primary hover:underline">
            Sign in
          </Link>
        </div>
      )}
    </div>
  );
}
