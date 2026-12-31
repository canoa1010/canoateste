import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { checkoutSchema } from '@/lib/validations';

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 });
  const body = await req.json();
  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: 'Usuário não encontrado' }, { status: 404 });
  const cart = await prisma.cart.findUnique({ where: { userId: user.id }, include: { items: { include: { variant: true } } } });
  if (!cart || cart.items.length === 0) return NextResponse.json({ error: 'Carrinho vazio' }, { status: 400 });
  const totalCents = cart.items.reduce((s, i) => s + (i.variant.priceCents ?? 0) * i.quantity, 0);
  const order = await prisma.order.create({
    data: {
      userId: user.id,
      totalCents,
      items: { create: cart.items.map((i) => ({ variantId: i.variantId, quantity: i.quantity, priceCents: i.variant.priceCents ?? 0 })) }
    }
  });
  await prisma.payment.create({ data: { orderId: order.id, method: parsed.data.paymentMethod, status: 'PENDING', amountCents: totalCents } });
  return NextResponse.json({ orderId: order.id });
}
