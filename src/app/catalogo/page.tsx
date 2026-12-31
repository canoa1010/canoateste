import { prisma } from '@/lib/db';
import { ProductCard } from '@/components/product-card';

export default async function Catalogo({ searchParams }: { searchParams: { q?: string; category?: string } }) {
  const products = await prisma.product.findMany({
    where: {
      name: searchParams.q ? { contains: searchParams.q, mode: 'insensitive' } : undefined,
      category: searchParams.category ? { slug: searchParams.category } : undefined
    },
    include: { images: true, brand: true }
  });
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold">Catálogo</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
