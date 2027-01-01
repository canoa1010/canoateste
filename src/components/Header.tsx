import Link from 'next/link'
import { ShoppingCart, Search } from 'lucide-react'

export function Header() {
  return (
    <header className="border-b bg-background/80 backdrop-blur sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">Loja</Link>
        <div className="flex items-center gap-4">
          <button aria-label="Buscar" className="p-2 hover:bg-muted rounded-md">
            <Search className="w-5 h-5" />
          </button>
          <button aria-label="Carrinho" className="p-2 hover:bg-muted rounded-md relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
          </button>
        </div>
      </div>
    </header>
  )
}
