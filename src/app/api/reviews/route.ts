import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { z } from 'zod';

const schema = z.object({ productId: z.string().min(1), rating: z.number().int().min(1).max(5), comment: z.string().max(1000).optional(), userId: z.string().min(1) });

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const review = await prisma.review.create({ data: { productId: parsed.data.productId, userId: parsed.data.userId, rating: parsed.data.rating, comment: parsed.data.comment } });
  return NextResponse.json(review);
}
