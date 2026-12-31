# Canoa Store

E-commerce completo em Next.js 14 + Tailwind + Prisma + PostgreSQL.

## Setup

```bash
cp .env.example .env
npm install
npx prisma migrate dev
npm run prisma:seed
npm run dev
```

## Scripts
- `npm run dev` — dev server
- `npm run build` — build produção
- `npm run typecheck` — typecheck
- `npm run test` — unit tests
- `npm run test:e2e` — e2e
