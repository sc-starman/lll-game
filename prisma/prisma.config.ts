import { PrismaConfig } from '@prisma/client/config';

const config: PrismaConfig = {
  database: {
    url: process.env.DATABASE_URL || 'postgresql://sarrafex:fWFWE432SCVD43!!$%^%^@localhost:5432/lucky10_db?schema=public',
  },
};

export default config;
