import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getUserTransactions } from '@/lib/funds-db';

export async function GET(request: NextRequest) {
  try {
    // Get the current user
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse query parameters
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const offset = parseInt(searchParams.get('offset') || '0', 10);

    // Get the user's transactions
    const transactions = await getUserTransactions(user.id, limit, offset);

    // Format the response
    const formattedTransactions = transactions.map(tx => ({
      id: tx.id,
      amount: parseFloat(tx.amount.toString()),
      status: tx.status,
      txHash: tx.txHash || undefined,
      createdAt: tx.createdAt.toISOString()
    }));

    return NextResponse.json(formattedTransactions);
  } catch (error: unknown) {
    console.error('Error in GET /api/funds/transactions:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
