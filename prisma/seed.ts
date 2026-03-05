// app/seed/seed.ts
import prisma from '@/lib/prisma';

const seed = async () => {
  console.log('Starting seed...');

  try {
    console.log('Seed completed successfully!');
    console.log({});
  } catch (error) {
    console.error('Error occurred during seeding:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();