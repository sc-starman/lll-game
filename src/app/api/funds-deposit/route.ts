import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { createDepositTransaction } from '@/lib/funds-db';

export async function POST(request: NextRequest) {
  try {
    // Get the current user
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse the request body
    const body = await request.json();
    const { amount, txHash } = body;

    // Validate the amount
    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    // Create the deposit transaction
    const transaction = await createDepositTransaction(user.id, amount, txHash);

    return NextResponse.json({
      id: transaction.id,
      amount: parseFloat(transaction.amount.toString()),
      status: transaction.status,
      txHash: transaction.txHash || undefined,
      createdAt: transaction.createdAt.toISOString()
    });
  } catch (error: unknown) {
    console.error('Error in POST /api/funds-deposit:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
