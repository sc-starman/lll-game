import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth';
import { getUserFundsAccount } from '@/lib/funds-db';

export async function GET() {
  try {
    // Get the current user
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get or create the user's funds account
    const fundsAccount = await getUserFundsAccount(user.id);

    // Format the response
    const response = {
      currency: fundsAccount.currency,
      available: parseFloat(fundsAccount.available.toString()),
      pending: parseFloat(fundsAccount.pending.toString()),
      depositAddress: fundsAccount.depositAddress,
      depositMemo: fundsAccount.depositMemo,
      minConfirmationsText: "Usually 1–3 minutes",
      network: "TON"
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error in GET /api/funds:', error);
    return NextResponse.json(
      { error: 'Internal Server Error', details: error.message },
      { status: 500 }
    );
  }
}
