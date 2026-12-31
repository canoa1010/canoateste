import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-xl font-bold text-brand-600">Canoa Store</Link>
        <div className="flex gap-4 text-sm">
          <Link href="/catalogo">Catálogo</Link>
          <Link href="/carrinho">Carrinho</Link>
          <Link href="/conta">Conta</Link>
        </div>
      </nav>
    </header>
  );
}
