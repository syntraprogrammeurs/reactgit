import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateOrderDto } from './dto/create-order.dto.js';
import type { Order } from './order.js';

const orderInclude = {
  items: { include: { product: true }, orderBy: { productId: 'asc' } },
} as const;

type OrderRow = Awaited<
  ReturnType<OrdersService['findRowsForUser']>
>[number];

function toOrder(row: OrderRow): Order {
  return {
    id: row.id,
    createdAt: row.createdAt.toISOString(),
    totalInCents: row.totalInCents,
    fullName: row.fullName,
    street: row.street,
    postalCode: row.postalCode,
    city: row.city,
    items: row.items.map((item) => ({
      productId: item.productId,
      productName: item.product.name,
      quantity: item.quantity,
      unitPriceInCents: item.unitPriceInCents,
    })),
  };
}

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  findRowsForUser(userId: number) {
    return this.prisma.order.findMany({
      where: { userId },
      include: orderInclude,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findForUser(userId: number): Promise<Order[]> {
    const rows = await this.findRowsForUser(userId);
    return rows.map(toOrder);
  }

  async create(userId: number, dto: CreateOrderDto): Promise<Order> {
    const productIds = dto.items.map((item) => item.productId);

    if (new Set(productIds).size !== productIds.length) {
      throw new BadRequestException(
        'Elk product mag maar één keer in een bestelling voorkomen.',
      );
    }

    // Een transactie: alles lukt, of niets wordt bewaard.
    const row = await this.prisma.$transaction(async (tx) => {
      const products = await tx.product.findMany({
        where: { id: { in: productIds } },
      });

      let totalInCents = 0;
      const lines: {
        productId: number;
        quantity: number;
        unitPriceInCents: number;
      }[] = [];

      for (const item of dto.items) {
        const product = products.find((row) => row.id === item.productId);

        if (product === undefined) {
          throw new BadRequestException(
            `Product ${item.productId} bestaat niet.`,
          );
        }

        // Verlaag de voorraad alleen als er genoeg is. De voorwaarde staat in
        // de query zelf, zodat twee bestellingen tegelijk elkaar niet storen.
        const updated = await tx.product.updateMany({
          where: { id: product.id, stock: { gte: item.quantity } },
          data: { stock: { decrement: item.quantity } },
        });

        if (updated.count === 0) {
          throw new ConflictException(
            `Er is niet genoeg voorraad van ${product.name}.`,
          );
        }

        // De prijs komt uit de database, nooit uit de request.
        totalInCents += product.priceInCents * item.quantity;
        lines.push({
          productId: product.id,
          quantity: item.quantity,
          unitPriceInCents: product.priceInCents,
        });
      }

      return tx.order.create({
        data: {
          userId,
          totalInCents,
          fullName: dto.fullName,
          street: dto.street,
          postalCode: dto.postalCode,
          city: dto.city,
          items: { create: lines },
        },
        include: orderInclude,
      });
    });

    return toOrder(row);
  }
}
