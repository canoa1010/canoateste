import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function POST(req: Request) {
  // Webhook idempotente: processar evento de pagamento
  const body = await req.json();
  const eventId = body?.id;
  if (!eventId) return NextResponse.json({ error: 'missing id' }, { status: 400 });
  // Idempotência simplificada: verificar se já processado (placeholder)
  return NextResponse.json({ received: true });
}
