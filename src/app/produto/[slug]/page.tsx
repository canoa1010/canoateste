import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import Image from 'next/image';

export default async function Produto({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: { images: true, variants: true, brand: true, category: true }
  });
  if (!product) notFound();
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          {product.images[0] && (
            <Image src={product.images[0].url} alt={product.name} width={600} height={600} className="rounded-2xl" />
          )}
        </div>
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-2 text-zinc-600">{product.description}</p>
          <p className="mt-4 text-2xl font-semibold">R$ {(product.priceCents / 100).toFixed(2)}</p>
          <div className="mt-4">
            <h3 className="font-medium">Variantes</h3>
            <ul className="mt-2 space-y-2">
              {product.variants.map((v) => (
                <li key={v.id} className="rounded-lg border p-2">
                  {v.color} / {v.size} — estoque {v.stock}
                </li>
              ))}
            </ul>
          </div>
          <button className="mt-6 rounded-xl bg-brand-600 px-6 py-3 text-white">Comprar</button>
        </div>
      </div>
    </main>
  );
}
