import Link from 'next/link';
import Image from 'next/image';

type Props = { product: { id: string; name: string; slug: string; priceCents: number; images: { url: string }[] } };

export function ProductCard({ product }: Props) {
  return (
    <Link href={`/produto/${product.slug}`} className="group block rounded-xl border p-3">
      {product.images[0] && (
        <Image src={product.images[0].url} alt={product.name} width={300} height={300} className="rounded-lg" />
      )}
      <h3 className="mt-2 font-medium group-hover:text-brand-600">{product.name}</h3>
      <p className="text-sm text-zinc-600">R$ {(product.priceCents / 100).toFixed(2)}</p>
    </Link>
  );
}
