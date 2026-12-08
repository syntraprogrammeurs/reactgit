import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import type { CreateProductDto } from './dto/create-product.dto.js';
import type { UpdateProductDto } from './dto/update-product.dto.js';
import type { Product } from './product.js';
import { ProductsRepository } from './products.repository.js';
import type { ProductWithCategory } from './products.repository.js';

function toProduct(row: ProductWithCategory): Product {
  return {
    id: row.id,
    name: row.name,
    category: row.category.name,
    categoryId: row.categoryId,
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

  async create(dto: CreateProductDto): Promise<Product> {
    await this.ensureCategoryExists(dto.categoryId);

    const row = await this.productsRepository.create(dto);
    return toProduct(row);
  }

  async update(id: number, dto: UpdateProductDto): Promise<Product> {
    await this.findOne(id);

    if (dto.categoryId !== undefined) {
      await this.ensureCategoryExists(dto.categoryId);
    }

    const row = await this.productsRepository.update(id, dto);
    return toProduct(row);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);

    if (await this.productsRepository.isUsedInOrders(id)) {
      throw new ConflictException(
        `Product ${id} zit in een bestelling en kan niet verwijderd worden.`,
      );
    }

    await this.productsRepository.delete(id);
  }

  private async ensureCategoryExists(categoryId: number): Promise<void> {
    if (!(await this.productsRepository.categoryExists(categoryId))) {
      throw new BadRequestException(`Categorie ${categoryId} bestaat niet.`);
    }
  }
}
