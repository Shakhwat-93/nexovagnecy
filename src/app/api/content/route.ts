import { NextResponse } from 'next/server';
import { getCmsContent } from '@/lib/cms/repository';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const cms = await getCmsContent();
    return NextResponse.json({
      data: {
        ...cms.data,
        inquiries: [], // Never expose client leads on public endpoint
      },
      settings: cms.settings,
      updatedAt: cms.updatedAt,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to load CMS content' },
      { status: 500 }
    );
  }
}
