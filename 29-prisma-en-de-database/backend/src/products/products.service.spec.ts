import { NotFoundException } from '@nestjs/common';
import { ProductsRepository } from './products.repository.js';
import type { ProductWithCategory } from './products.repository.js';
import { ProductsService } from './products.service.js';

const mouseRow: ProductWithCategory = {
  id: 1,
  name: 'Gaming Mouse',
  priceInCents: 4999,
  image: '/images/gaming-mouse.svg',
  stock: 12,
  categoryId: 1,
  category: { id: 1, name: 'Muizen' },
};

// Een nagemaakte repository: de test heeft geen database nodig.
const fakeRepository = {
  findAll: async () => [mouseRow],
  findById: async (id: number) => (id === 1 ? mouseRow : null),
} as unknown as ProductsRepository;

describe('ProductsService', () => {
  const service = new ProductsService(fakeRepository);

  it('zet een rij uit de database om naar een product voor de API', async () => {
    const products = await service.findAll();

    expect(products).toEqual([
      {
        id: 1,
        name: 'Gaming Mouse',
        category: 'Muizen',
        priceInCents: 4999,
        image: '/images/gaming-mouse.svg',
        stock: 12,
      },
    ]);
  });

  it('vindt een product op id', async () => {
    const product = await service.findOne(1);

    expect(product.name).toBe('Gaming Mouse');
  });

  it('gooit een NotFoundException bij een onbekend id', async () => {
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });
});
