import { Injectable, NotFoundException } from '@nestjs/common';
import type { Product } from './product.js';

@Injectable()
export class ProductsService {
  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Gaming Mouse',
      category: 'Muizen',
      priceInCents: 4999,
      image: '/images/gaming-mouse.svg',
      stock: 12,
    },
    {
      id: 2,
      name: 'Mechanical Keyboard',
      category: 'Toetsenborden',
      priceInCents: 8999,
      image: '/images/mechanical-keyboard.svg',
      stock: 5,
    },
    {
      id: 3,
      name: 'Wireless Headset',
      category: 'Headsets',
      priceInCents: 7999,
      image: '/images/wireless-headset.svg',
      stock: 0,
    },
    {
      id: 4,
      name: '27 inch Monitor',
      category: 'Monitoren',
      priceInCents: 24999,
      image: '/images/monitor-27.svg',
      stock: 3,
    },
    {
      id: 5,
      name: 'Gaming Laptop',
      category: 'Laptops',
      priceInCents: 129999,
      image: '/images/gaming-laptop.svg',
      stock: 2,
    },
    {
      id: 6,
      name: 'USB-C Hub',
      category: 'Accessoires',
      priceInCents: 3499,
      image: '/images/usb-c-hub.svg',
      stock: 20,
    },
  ];

  findAll(): Product[] {
    return this.products;
  }

  findOne(id: number): Product {
    const product = this.products.find((item) => item.id === id);

    if (product === undefined) {
      throw new NotFoundException(`Product ${id} bestaat niet.`);
    }

    return product;
  }
}
