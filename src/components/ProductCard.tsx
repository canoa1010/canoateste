import * as React from 'react'

export interface ProductCardProps {
  name: string
  price: number
  image: string
}

export function ProductCard({ name, price, image }: ProductCardProps) {
  return (
    <div className="group border rounded-lg overflow-hidden hover:shadow-lg transition">
      <img src={image} alt={name} className="w-full aspect-square object-cover" />
      <div className="p-4">
        <h2 className="font-semibold text-lg">{name}</h2>
        <p className="text-primary font-bold mt-2">R$ {price.toFixed(2)}</p>
        <button className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded-md hover:opacity-90 transition">
          Adicionar ao carrinho
        </button>
      </div>
    </div>
  )
}
