import { NextResponse } from 'next/server';
import { z } from 'zod';
import { appendInquiry } from '@/lib/cms/repository';

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(150),
  service: z.string().trim().min(2, 'Please select a service').max(100),
  budget: z.string().trim().min(1, 'Please select a budget range').max(80),
  message: z.string().trim().min(10, 'Tell us a little more about your project (at least 10 characters)').max(3000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Validation failed',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const record = await appendInquiry(parsed.data);
    return NextResponse.json({ ok: true, id: record.id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to submit inquiry' },
      { status: 500 }
    );
  }
}
