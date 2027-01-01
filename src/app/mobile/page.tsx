import { Home, Search, ShoppingCart, User } from 'lucide-react'

export default function MobilePage() {
  const products = [
    { id: 1, name: 'Tênis Esportivo', price: 299.9, image: 'https://placehold.co/300x300?text=Tenis' },
    { id: 2, name: 'Camiseta Básica', price: 59.9, image: 'https://placehold.co/300x300?text=Camiseta' },
    { id: 3, name: 'Mochila Urban', price: 189.9, image: 'https://placehold.co/300x300?text=Mochila' },
  ]

  return (
    <div className="min-h-screen bg-muted pb-16">
      {/* Header mobile */}
      <header className="sticky top-0 z-50 bg-background border-b px-4 h-14 flex items-center justify-between">
        <span className="font-bold text-lg">Loja</span>
        <button aria-label="Buscar" className="p-2">
          <Search className="w-5 h-5" />
        </button>
      </header>

      {/* Banner */}
      <div className="mx-4 mt-4 rounded-xl bg-primary text-primary-foreground p-6">
        <h1 className="text-xl font-bold">Ofertas da semana</h1>
        <p className="text-sm opacity-90 mt-1">Até 50% off</p>
      </div>

      {/* Produtos */}
      <section className="px-4 mt-6">
        <h2 className="font-semibold mb-3">Destaques</h2>
        <div className="grid grid-cols-2 gap-3">
          {products.map((p) => (
            <div key={p.id} className="bg-background rounded-lg overflow-hidden shadow-sm">
              <img src={p.image} alt={p.name} className="w-full aspect-square object-cover" />
              <div className="p-3">
                <h3 className="text-sm font-medium line-clamp-2">{p.name}</h3>
                <p className="text-primary font-bold mt-1">R$ {p.price.toFixed(2)}</p>
                <button className="mt-2 w-full bg-primary text-primary-foreground text-sm py-1.5 rounded-md">
                  Adicionar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 inset-x-0 bg-background border-t h-16 flex items-center justify-around">
        <button className="flex flex-col items-center text-primary">
          <Home className="w-5 h-5" />
          <span className="text-xs mt-1">Início</span>
        </button>
        <button className="flex flex-col items-center text-muted-foreground">
          <Search className="w-5 h-5" />
          <span className="text-xs mt-1">Buscar</span>
        </button>
        <button className="flex flex-col items-center text-muted-foreground relative">
          <ShoppingCart className="w-5 h-5" />
          <span className="absolute top-0 right-2 bg-primary text-primary-foreground text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
          <span className="text-xs mt-1">Carrinho</span>
        </button>
        <button className="flex flex-col items-center text-muted-foreground">
          <User className="w-5 h-5" />
          <span className="text-xs mt-1">Conta</span>
        </button>
      </nav>
    </div>
  )
}
