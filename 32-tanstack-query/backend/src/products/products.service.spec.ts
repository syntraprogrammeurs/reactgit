import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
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
function createFakeRepository(usedInOrders = false) {
  return {
    findAll: async () => [mouseRow],
    findById: async (id: number) => (id === 1 ? mouseRow : null),
    categoryExists: async (categoryId: number) => categoryId === 1,
    isUsedInOrders: async () => usedInOrders,
    create: async () => mouseRow,
    update: async () => mouseRow,
    delete: async () => undefined,
  } as unknown as ProductsRepository;
}

const validDto = {
  name: 'Gaming Mouse',
  priceInCents: 4999,
  image: '/images/gaming-mouse.svg',
  stock: 12,
  categoryId: 1,
};

describe('ProductsService', () => {
  const service = new ProductsService(createFakeRepository());

  it('zet een rij uit de database om naar een product voor de API', async () => {
    const products = await service.findAll();

    expect(products[0]).toEqual({
      id: 1,
      name: 'Gaming Mouse',
      category: 'Muizen',
      categoryId: 1,
      priceInCents: 4999,
      image: '/images/gaming-mouse.svg',
      stock: 12,
    });
  });

  it('gooit een NotFoundException bij een onbekend id', async () => {
    await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
  });

  it('maakt een product aan in een bestaande categorie', async () => {
    const product = await service.create(validDto);

    expect(product.category).toBe('Muizen');
  });

  it('weigert een product in een categorie die niet bestaat', async () => {
    await expect(
      service.create({ ...validDto, categoryId: 99 }),
    ).rejects.toThrow(BadRequestException);
  });

  it('weigert een wijziging van een product dat niet bestaat', async () => {
    await expect(service.update(99, { stock: 1 })).rejects.toThrow(
      NotFoundException,
    );
  });

  it('weigert het verwijderen van een product dat in een bestelling zit', async () => {
    const serviceWithOrders = new ProductsService(createFakeRepository(true));

    await expect(serviceWithOrders.remove(1)).rejects.toThrow(
      ConflictException,
    );
  });
});
