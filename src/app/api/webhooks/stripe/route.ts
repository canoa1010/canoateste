import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  const body = await req.json();
  const eventId = body?.id;
  if (!eventId) return NextResponse.json({ error: 'missing id' }, { status: 400 });
  return NextResponse.json({ received: true });
}
