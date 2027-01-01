# Como rodar o e-commerce localmente

## Requisitos
- Node.js 20+
- Conta Supabase (ou PostgreSQL local)

## Passos
1. Clone o repositório:
   git clone https://github.com/canoa1010/canoateste.git
   cd canoateste
2. Checkout da branch consolidada:
   git checkout feat/supabase-config
3. Instale dependências:
   npm install
4. Configure variáveis:
   cp .env.example .env
   # edite .env com DATABASE_URL (Supabase), DIRECT_URL, NEXTAUTH_SECRET, etc.
5. Banco de dados:
   npx prisma migrate dev
   npx prisma db seed
6. Rodar:
   npm run dev
   # acesse http://localhost:3000

## Testes
   npm run test
