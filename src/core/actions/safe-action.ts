import { createSafeActionClient } from 'next-safe-action';
import { createClient } from '@/infrastructure/auth/server';

export const actionClient = createSafeActionClient();

export const authActionClient = actionClient.use(async ({ next }) => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Unauthorized');
  }

  return next({ ctx: { user, supabase } });
});
