import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/auth/session';
import { getCmsContent, replaceCmsTab } from '@/lib/cms/repository';
import type { CmsTabName } from '@/lib/cms/types';

const VALID_TABS: CmsTabName[] = [
  'site_settings',
  'services',
  'projects',
  'process_steps',
  'why_nexova',
  'packages',
  'testimonials',
  'inquiries',
];

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const cms = await getCmsContent();
  return NextResponse.json(cms);
}

export async function PUT(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = (await request.json()) as {
      tab?: CmsTabName;
      rows?: Record<string, string>[];
    };
    if (!body.tab || !VALID_TABS.includes(body.tab)) {
      return NextResponse.json({ error: 'Invalid tab name' }, { status: 400 });
    }
    if (!Array.isArray(body.rows)) {
      return NextResponse.json({ error: 'Rows must be an array' }, { status: 400 });
    }

    const result = await replaceCmsTab(body.tab, body.rows);
    revalidatePath('/');
    revalidatePath('/demo');
    return NextResponse.json({ ok: true, mode: result.mode, updatedAt: new Date().toISOString() });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save changes' },
      { status: 500 }
    );
  }
}
