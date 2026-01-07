/**
 * Prisma configuration for migrations
 * This file is used by Prisma 7.x for database migrations
 */

// Export the database configuration
module.exports = {
  // For database migrations
  database: {
    url: process.env.DATABASE_URL,
  },
};
