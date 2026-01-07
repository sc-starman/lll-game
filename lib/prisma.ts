import { PrismaClient} from '@prisma/client';

// Define the type for global prisma instance
declare global {
  var prisma: PrismaClient | undefined;
}

// Configuration for Prisma client
const config = {
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
} as any;

// Create or reuse the Prisma client instance
const prisma = global.prisma || new PrismaClient(config);

// In development, attach the client to the global object to prevent multiple instances
if (process.env.NODE_ENV !== 'production') global.prisma = prisma;

export { prisma };
