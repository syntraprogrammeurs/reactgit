import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '../src/generated/prisma/client.js';

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const products = [
  { name: 'Gaming Mouse', category: 'Muizen', priceInCents: 4999, image: '/images/gaming-mouse.svg', stock: 12 },
  { name: 'Mechanical Keyboard', category: 'Toetsenborden', priceInCents: 8999, image: '/images/mechanical-keyboard.svg', stock: 5 },
  { name: 'Wireless Headset', category: 'Headsets', priceInCents: 7999, image: '/images/wireless-headset.svg', stock: 0 },
  { name: '27 inch Monitor', category: 'Monitoren', priceInCents: 24999, image: '/images/monitor-27.svg', stock: 3 },
  { name: 'Gaming Laptop', category: 'Laptops', priceInCents: 129999, image: '/images/gaming-laptop.svg', stock: 2 },
  { name: 'USB-C Hub', category: 'Accessoires', priceInCents: 3499, image: '/images/usb-c-hub.svg', stock: 20 },
];

async function main() {
  // Begin met lege tabellen en laat de tellers opnieuw bij 1 starten.
  await prisma.$executeRawUnsafe(
    'TRUNCATE "OrderItem", "Order", "User", "Role", "Product", "Category" RESTART IDENTITY CASCADE',
  );

  await prisma.role.createMany({
    data: [{ name: 'customer' }, { name: 'admin' }],
  });

  for (const product of products) {
    const category = await prisma.category.upsert({
      where: { name: product.category },
      update: {},
      create: { name: product.category },
    });

    await prisma.product.create({
      data: {
        name: product.name,
        priceInCents: product.priceInCents,
        image: product.image,
        stock: product.stock,
        categoryId: category.id,
      },
    });
  }

  // Twee oefenaccounts. Gebruik deze wachtwoorden nooit buiten deze cursus.
  await prisma.user.create({
    data: {
      email: 'admin@techstore.test',
      fullName: 'Admin TECHSTORE',
      passwordHash: await bcrypt.hash('Admin123!', 10),
      role: { connect: { name: 'admin' } },
    },
  });
  await prisma.user.create({
    data: {
      email: 'emma@voorbeeld.be',
      fullName: 'Emma Peeters',
      passwordHash: await bcrypt.hash('Emma1234!', 10),
      role: { connect: { name: 'customer' } },
    },
  });

  const count = await prisma.product.count();
  const userCount = await prisma.user.count();
  console.log(
    `Klaar: ${count} producten en ${userCount} gebruikers in de database.`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
