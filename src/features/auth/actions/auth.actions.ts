'use server';

import { actionClient } from '@/core/actions/safe-action';
import { loginSchema, signupSchema } from '../model/auth.schema';
import { createClient } from '@/infrastructure/auth/server';
import { redirect } from 'next/navigation';

export const loginAction = actionClient
  .schema(loginSchema)
  .action(async ({ parsedInput: { email, password } }) => {
    const supabase = await createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      throw new Error(error.message);
    }

    return { success: true };
  });

export const signupAction = actionClient
  .schema(signupSchema)
  .action(async ({ parsedInput: { email, password, fullName } }) => {
    const supabase = await createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return { success: true };
  });

export const logoutAction = async () => {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
};
