import { PrismaClient } from '@prisma/client';

// Prevent multiple PrismaClient instances in dev (hot-reload) by caching
// on globalThis. In production this just behaves like a normal singleton.
declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

const prisma = global.__prisma || new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

if (process.env.NODE_ENV !== 'production') {
  global.__prisma = prisma;
}

export default prisma;
