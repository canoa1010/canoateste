# Cérebro do Projeto – canoateste

## Stack
- Next.js 14 (App Router) + TypeScript
- Prisma 5 + PostgreSQL (Supabase)
- Tailwind CSS + Radix UI
- NextAuth, Stripe, Mercado Pago, Resend

## Configuração Supabase
- `DATABASE_URL` e `DIRECT_URL` apontam para Supabase (Settings → Database → Connection string → URI).
- `prisma/schema.prisma` usa `directUrl = env("DIRECT_URL")`.
- Comandos: `npx prisma migrate dev`, `npx prisma db seed`.

## Variáveis de ambiente (.env)
- `DATABASE_URL`, `DIRECT_URL`
- `NEXTAUTH_SECRET`, `NEXTAUTH_URL`
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`
- `MERCADOPAGO_ACCESS_TOKEN`
- `RESEND_API_KEY`

## Prisma – Models principais
- User, Address, Category, Brand, Product, ProductImage, ProductVariant, Inventory
- Cart, CartItem, Order, OrderItem, Payment, Review, Coupon, CouponUsage, ShippingRate

## Next.js – imagens remotas
- `next.config.mjs` permite: `**.supabase.co`, `images.unsplash.com`, `picsum.photos`.

## Branches
- `main` – estável
- `feat/supabase-config` – configuração Supabase + imagens remotas

## Erros resolvidos
1. **Can't reach database server at localhost:5432** → apontar para Supabase.
2. **Table public.Product does not exist** → rodar `prisma migrate dev`.
3. **Environment variable not found: DIRECT_URL** → adicionar no `.env`.
4. **next/image hostname not configured** → adicionar em `remotePatterns`.

## Próximos passos sugeridos
- Mergear PR #10 para `main`.
- Deploy na Vercel/Netlify com as variáveis de ambiente.
- Configurar domínio próprio.
- Integrar Obsidian/Graphify via exportação deste arquivo.
