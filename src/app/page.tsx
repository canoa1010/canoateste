import { prisma } from '@/lib/db';
import { ProductCard } from '@/components/product-card';
import Link from 'next/link';

export default async function Home() {
  const products = await prisma.product.findMany({ take: 8, include: { images: true } });
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <section className="mb-12 rounded-2xl bg-brand-50 p-10 text-center">
        <h1 className="text-4xl font-bold text-brand-900">Canoa Store</h1>
        <p className="mt-3 text-lg text-brand-700">E-commerce moderno, acessível e rápido.</p>
        <Link href="/catalogo" className="mt-6 inline-block rounded-xl bg-brand-600 px-6 py-3 text-white">Comprar agora</Link>
      </section>
      <h2 className="mb-4 text-2xl font-semibold">Mais vendidos</h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
