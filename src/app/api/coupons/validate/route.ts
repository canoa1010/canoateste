import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { z } from 'zod';

const schema = z.object({ code: z.string().min(1), userId: z.string().min(1), totalCents: z.number().int().min(0) });

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const coupon = await prisma.coupon.findUnique({ where: { code: parsed.data.code } });
  if (!coupon) return NextResponse.json({ error: 'Cupom inválido' }, { status: 404 });
  if (coupon.expiresAt && coupon.expiresAt < new Date()) return NextResponse.json({ error: 'Cupom expirado' }, { status: 400 });
  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) return NextResponse.json({ error: 'Cupom esgotado' }, { status: 400 });
  const discount = coupon.type === 'PERCENT' ? Math.round(parsed.data.totalCents * coupon.value / 100) : coupon.value;
  return NextResponse.json({ discountCents: discount, couponId: coupon.id });
}
