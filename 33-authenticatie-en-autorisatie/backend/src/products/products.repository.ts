import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';

@Injectable()
export class ProductsRepository {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.product.findMany({
      include: { category: true },
      orderBy: { id: 'asc' },
    });
  }

  findById(id: number) {
    return this.prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
  }

  categoryExists(categoryId: number): Promise<boolean> {
    return this.prisma.category
      .count({ where: { id: categoryId } })
      .then((count) => count > 0);
  }

  isUsedInOrders(productId: number): Promise<boolean> {
    return this.prisma.orderItem
      .count({ where: { productId } })
      .then((count) => count > 0);
  }

  create(data: CreateProductDto) {
    return this.prisma.product.create({
      data,
      include: { category: true },
    });
  }

  update(id: number, data: UpdateProductDto) {
    return this.prisma.product.update({
      where: { id },
      data,
      include: { category: true },
    });
  }

  async delete(id: number): Promise<void> {
    await this.prisma.product.delete({ where: { id } });
  }
}

export type ProductWithCategory = NonNullable<
  Awaited<ReturnType<ProductsRepository['findById']>>
>;
