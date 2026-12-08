import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: { role: true },
    });
  }

  findById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { role: true },
    });
  }

  createCustomer(data: {
    email: string;
    fullName: string;
    passwordHash: string;
  }) {
    return this.prisma.user.create({
      data: { ...data, role: { connect: { name: 'customer' } } },
      include: { role: true },
    });
  }
}

export type UserWithRole = NonNullable<
  Awaited<ReturnType<UsersRepository['findById']>>
>;
