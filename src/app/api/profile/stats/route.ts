import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { getCurrentUser } from '../../../../../lib/auth';

// Define types for better type safety
type Ticket = {
  id: string;
  roundId: number;
  status: string;
  round?: {
    prize: string | number;
  };
};

type Referral = {
  id: string;
  referrerId: string;
};

type RewardAmount = {
  amount: string | number;
};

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

    // In a real implementation, we would query the database for these models
    // Since they don't exist in the current schema, we'll use mock data
    
    // Mock tickets data
    const tickets: Ticket[] = [];
    const totalTickets = 45; // Mock data
    const totalRoundsParticipated = 12; // Mock data
    const totalWins = 3; // Mock data
    const totalRewards = 750; // Mock data
    
    // Mock referrals data
    const referrals: Referral[] = [];
    const referralCount = 5; // Mock data
    
    // Mock referral rewards data
    const referralRewards: RewardAmount[] = [];
    const totalReferralRewards = 25; // Mock data
    
    // Format the response to match the expected UserStats type
    const userStats = {
      total_deposits: totalDeposits,
      total_tickets: totalTickets,
      total_rounds_participated: totalRoundsParticipated,
      total_wins: totalWins,
      total_rewards: totalRewards,
      referral_count: referralCount,
      referral_rewards: totalReferralRewards
    };

    return NextResponse.json(userStats);
  } catch (error: unknown) {
    console.error('Error in GET /api/profile/stats:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    
    // If there's a database error, return fallback data for development
    if (process.env.NODE_ENV === 'development') {
      return NextResponse.json({
        total_deposits: 150,
        total_tickets: 45,
        total_rounds_participated: 12,
        total_wins: 3,
        total_rewards: 750,
        referral_count: 5,
        referral_rewards: 25
      });
    }
    
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
