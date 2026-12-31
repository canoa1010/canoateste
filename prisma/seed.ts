import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const categories = ['Eletrônicos', 'Moda', 'Casa', 'Beleza', 'Esporte'];
const brands = ['Canoa', 'TechPro', 'StyleCo', 'HomePlus', 'SportMax'];

async function main() {
  await prisma.category.createMany({
    data: categories.map((name) => ({ name, slug: name.toLowerCase() }))
  });
  await prisma.brand.createMany({
    data: brands.map((name) => ({ name, slug: name.toLowerCase() }))
  });

  const cats = await prisma.category.findMany();
  const brs = await prisma.brand.findMany();

  for (let i = 1; i <= 50; i++) {
    const cat = cats[i % cats.length];
    const brand = brs[i % brs.length];
    const product = await prisma.product.create({
      data: {
        name: `Produto ${i}`,
        slug: `produto-${i}`,
        description: `Descrição do produto ${i}.`,
        categoryId: cat.id,
        brandId: brand.id,
        priceCents: 1000 + i * 500,
        images: { create: [{ url: `https://picsum.photos/seed/${i}/600/600`, position: 0 }] },
        variants: {
          create: [
            { sku: `SKU-${i}-P`, size: 'P', color: 'Preto', stock: 10 },
            { sku: `SKU-${i}-M`, size: 'M', color: 'Preto', stock: 15 }
          ]
        }
      }
    });
    await prisma.inventory.createMany({
      data: product.variants
        ? []
        : []
    }).catch(() => {});
  }

  await prisma.shippingRate.createMany({
    data: [
      { carrier: 'Correios', service: 'PAC', minWeightG: 0, maxWeightG: 30000, priceCents: 2500 },
      { carrier: 'Correios', service: 'Sedex', minWeightG: 0, maxWeightG: 30000, priceCents: 4500 }
    ]
  });

  console.log('Seed concluído');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
