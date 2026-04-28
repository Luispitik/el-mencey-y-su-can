import { NextResponse, type NextRequest } from 'next/server';
import { createClient } from '@/lib/supabase/server';

function safeRedirectPath(value: string | null): string {
  const fallback = '/admin';
  if (!value) return fallback;
  // Solo paths relativos del propio origen. Bloquea //evil.com, https://evil.com, javascript:, data:, etc.
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/\\')) {
    return fallback;
  }
  return value;
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get('code');
  const redirectTo = safeRedirectPath(url.searchParams.get('redirectTo'));

  if (code) {
    const supabase = await createClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  return NextResponse.redirect(new URL(redirectTo, url.origin));
}
