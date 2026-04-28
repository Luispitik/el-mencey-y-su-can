import { AdminNav } from '@/components/admin/AdminNav';
import { createClient } from '@/lib/supabase/server';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let userEmail: string | null = null;
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userEmail = user?.email ?? null;
  } catch {
    userEmail = null;
  }

  if (!userEmail) {
    return <>{children}</>;
  }

  return (
    <div className="admin-shell">
      <AdminNav email={userEmail} />
      <main className="admin-main">{children}</main>
    </div>
  );
}
