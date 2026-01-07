import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { getCurrentUser } from '../../../../../lib/auth';

// GET /api/profile/stats - Get the current user's stats
export async function GET() {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get the user's transactions to calculate total deposits
    const deposits = await prisma.fundsTransaction.findMany({
      where: {
        userId: user.id,
        status: 'CONFIRMED',
        type: 'DEPOSIT'
      },
      select: {
        amount: true
      }
    });

    // Calculate total deposits
    const totalDeposits = deposits.reduce((sum: number, tx: { amount: any }) => sum + Number(tx.amount), 0);

    // Get the user's tickets to calculate participation and wins
    // In a real implementation, this would query the tickets table
    // For now, we'll return mock data
    
    // Format the response to match the expected UserStats type
    const userStats = {
      total_deposits: totalDeposits,
      total_tickets: 0, // Mock data
      total_rounds_participated: 0, // Mock data
      total_wins: 0, // Mock data
      total_rewards: 0, // Mock data
      referral_count: 0, // Mock data
      referral_rewards: 0 // Mock data
    };

    return NextResponse.json(userStats);
  } catch (error: unknown) {
    console.error('Error in GET /api/profile/stats:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
