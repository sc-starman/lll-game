import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { getCurrentUser } from '../../../../../lib/auth';

// GET /api/rounds/my - Get the user's rounds
export async function GET() {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // In a real implementation, this would query the user's rounds from the database
    // For now, we'll return mock data to match the expected UserRound[] type
    const now = new Date();
    const baseRound = 1287;
    
    // Generate mock rounds data
    const userRounds = Array.from({ length: 3 }, (_, idx) => {
      const roundId = baseRound - idx;
      const closeTime = new Date(now.getTime() - (idx + 1) * 24 * 60 * 60 * 1000);
      const drawTime = new Date(closeTime.getTime() + 10 * 60 * 1000);
      
      // Determine round status and result
      const status = idx === 0 ? "drawn" : idx === 1 ? "drawn" : "drawn";
      const result = idx === 0 ? "won" : "lost";
      
      return {
        id: `round-${roundId}`,
        roundId: String(roundId),
        ticketCount: Math.floor(Math.random() * 5) + 1,
        ticketIds: Array.from({ length: Math.floor(Math.random() * 5) + 1 }, (_, i) => 
          `ticket-${roundId}-${i}`
        ),
        closeAt: closeTime.toISOString(),
        drawAt: drawTime.toISOString(),
        status,
        result,
        prize: idx === 0 ? "50" : "0"
      };
    });

    return NextResponse.json(userRounds);
  } catch (error: unknown) {
    console.error('Error in GET /api/rounds/my:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
