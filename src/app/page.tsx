export default function Home() {
  const products = [
    { id: 1, name: 'Tênis Esportivo', price: 299.9, image: 'https://placehold.co/400x400?text=Tenis' },
    { id: 2, name: 'Camiseta Básica', price: 59.9, image: 'https://placehold.co/400x400?text=Camiseta' },
    { id: 3, name: 'Mochila Urban', price: 189.9, image: 'https://placehold.co/400x400?text=Mochila' },
    { id: 4, name: 'Relógio Smart', price: 499.9, image: 'https://placehold.co/400x400?text=Relogio' },
  ]

  return (
    <section className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Destaques</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div key={p.id} className="group border rounded-lg overflow-hidden hover:shadow-lg transition">
            <img src={p.image} alt={p.name} className="w-full aspect-square object-cover" />
            <div className="p-4">
              <h2 className="font-semibold text-lg">{p.name}</h2>
              <p className="text-primary font-bold mt-2">R$ {p.price.toFixed(2)}</p>
              <button className="mt-4 w-full bg-primary text-primary-foreground py-2 rounded-md hover:opacity-90 transition">
                Adicionar ao carrinho
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
