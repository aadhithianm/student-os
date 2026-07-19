import { createClient } from '@/infrastructure/auth/server';
import { db } from '@/infrastructure/db/drizzle';
import { users } from '@/infrastructure/db/schema';
import { eq } from 'drizzle-orm';
import { SettingsForm } from '@/features/settings/components/settings-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/ui/components/card';

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let profile = null;
  if (user) {
    const data = await db.select().from(users).where(eq(users.id, user.id));
    profile = data[0] || null;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground mt-2">
          Manage your account settings and preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            This is how others will see you on the platform.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SettingsForm
            initialData={{
              fullName: profile?.fullName || '',
              avatarUrl: profile?.avatarUrl || '',
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
