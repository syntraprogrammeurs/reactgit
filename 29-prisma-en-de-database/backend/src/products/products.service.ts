import { Injectable, NotFoundException } from '@nestjs/common';
import type { Product } from './product.js';
import { ProductsRepository } from './products.repository.js';
import type { ProductWithCategory } from './products.repository.js';

function toProduct(row: ProductWithCategory): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category.name,
    priceInCents: row.priceInCents,
    image: row.image,
    stock: row.stock,
  };
}

@Injectable()
export class ProductsService {
  constructor(private readonly productsRepository: ProductsRepository) {}

  async findAll(): Promise<Product[]> {
    const rows = await this.productsRepository.findAll();
    return rows.map(toProduct);
  }

  async findOne(id: number): Promise<Product> {
    const row = await this.productsRepository.findById(id);

    if (row === null) {
      throw new NotFoundException(`Product ${id} bestaat niet.`);
    }

    return toProduct(row);
  }
}
