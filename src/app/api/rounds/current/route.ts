import { NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { getCurrentUser } from '../../../../../lib/auth';

// GET /api/rounds/current - Get the current active round
export async function GET() {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // In a real implementation, this would query the rounds table
    // For now, we'll return mock data to match the expected RoundExtended type
    const now = new Date();
    const start = new Date(now.getTime() - 15 * 60 * 1000);
    const close = new Date(now.getTime() + 45 * 60 * 1000);
    const draw = new Date(close.getTime() + 10 * 60 * 1000);

    const currentRound = {
      id: "current-round-1",
      startAt: start.toISOString(),
      closeAt: close.toISOString(),
      drawAt: draw.toISOString(),
      ticketPrice: "1.5",
      prize: "5000",
      status: "selling",
      ticketsSold: Math.floor(Math.random() * 600) + 300,
      userTickets: []
    };

    return NextResponse.json(currentRound);
  } catch (error: unknown) {
    console.error('Error in GET /api/rounds/current:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
