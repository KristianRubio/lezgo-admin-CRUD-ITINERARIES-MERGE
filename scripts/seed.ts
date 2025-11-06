// scripts/seed.ts
import { PrismaClient } from '@prisma/client';
import { randomUUID } from 'crypto';
import { hashSync } from 'bcrypt'; // <-- FIX 1: Use 'bcrypt'

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clean up existing data
  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.user.deleteMany();

  const hashedPassword = hashSync('password123', 10);
  const userEmail = 'admin@example.com'; // Define email once

  await prisma.user.create({
    data: {
      id: randomUUID(),
      email: userEmail,
      firstName: 'Admin',
      lastName: 'User',
      emailVerified: true,
      image: null,
      accounts: {
        create: {
          id: randomUUID(),
          accountId: userEmail, // <-- FIX 2: This MUST match the email
          providerId: 'credentials',
          password: hashedPassword,
        },
      },
    },
  });

  console.log('Seeding complete.');
}

main()
  .catch((error) => {
    console.error('Error seeding database:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });