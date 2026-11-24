import { NextResponse } from 'next/server';
import {
  clearAdminSessionCookie,
  getAdminPassword,
  isAdminAuthenticated,
  setAdminSessionCookie,
} from '@/lib/auth/session';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({ authenticated });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { password?: string };
    const password = String(body.password ?? '');
    if (password !== getAdminPassword()) {
      return NextResponse.json({ error: 'Invalid admin password' }, { status: 401 });
    }
    await setAdminSessionCookie();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE() {
  await clearAdminSessionCookie();
  return NextResponse.json({ ok: true });
}
