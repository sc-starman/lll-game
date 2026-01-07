import { prisma } from './prisma';
import crypto from 'crypto';

// Generate a deposit memo for a user
export function generateDepositMemo(userId: string): string {
  const hash = crypto.createHash('md5').update(userId).digest('hex');
  return `L10-${hash.substring(0, 5)}`;
}

// Get or create a user's funds account
export async function getUserFundsAccount(userId: string) {
  // Try to find the user's funds account
  const fundsAccount = await prisma.fundsAccount.findFirst({
    where: {
      userId,
      currency: 'USDT',
    },
  });

  // If the account exists, return it
  if (fundsAccount) {
    return fundsAccount;
  }

  // Otherwise, create a new account
  const depositMemo = generateDepositMemo(userId);
  
  return prisma.fundsAccount.create({
    data: {
      userId,
      currency: 'USDT',
      depositAddress: 'EQCjLUH-9csGLBYTD5jHMNpbPLYZzOWuTkQlxBD9Ih_iBkPL', // Project's deposit address
      depositMemo,
    },
  });
}

// Get user's transactions
export async function getUserTransactions(userId: string, limit = 10, offset = 0) {
  return prisma.fundsTransaction.findMany({
    where: {
      userId,
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: limit,
    skip: offset,
  });
}

// Create a deposit transaction
export async function createDepositTransaction(userId: string, amount: number, txHash?: string) {
  // Create the transaction
  const transaction = await prisma.fundsTransaction.create({
    data: {
      userId,
      amount,
      currency: 'USDT',
      txHash,
      status: 'PENDING',
      type: 'DEPOSIT',
      network: 'TON',
    },
  });

  // Update the user's pending balance
  await prisma.fundsAccount.updateMany({
    where: {
      userId,
      currency: 'USDT',
    },
    data: {
      pending: {
        increment: amount,
      },
    },
  });

  return transaction;
}

// Confirm a deposit transaction
export async function confirmDepositTransaction(transactionId: string) {
  // Get the transaction
  const transaction = await prisma.fundsTransaction.findUnique({
    where: {
      id: transactionId,
    },
  });

  if (!transaction || transaction.status !== 'PENDING') {
    throw new Error('Transaction not found or not in PENDING state');
  }

  // Update the transaction status
  await prisma.fundsTransaction.update({
    where: {
      id: transactionId,
    },
    data: {
      status: 'CONFIRMED',
    },
  });

  // Update the user's balances
  await prisma.fundsAccount.updateMany({
    where: {
      userId: transaction.userId,
      currency: transaction.currency,
    },
    data: {
      available: {
        increment: transaction.amount,
      },
      pending: {
        decrement: transaction.amount,
      },
    },
  });

  return transaction;
}

// Fail a deposit transaction
export async function failDepositTransaction(transactionId: string) {
  // Get the transaction
  const transaction = await prisma.fundsTransaction.findUnique({
    where: {
      id: transactionId,
    },
  });

  if (!transaction || transaction.status !== 'PENDING') {
    throw new Error('Transaction not found or not in PENDING state');
  }

  // Update the transaction status
  await prisma.fundsTransaction.update({
    where: {
      id: transactionId,
    },
    data: {
      status: 'FAILED',
    },
  });

  // Update the user's pending balance
  await prisma.fundsAccount.updateMany({
    where: {
      userId: transaction.userId,
      currency: transaction.currency,
    },
    data: {
      pending: {
        decrement: transaction.amount,
      },
    },
  });

  return transaction;
}
