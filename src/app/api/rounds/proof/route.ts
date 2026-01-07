import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../../lib/prisma';
import { getCurrentUser } from '../../../../../lib/auth';

// GET /api/rounds/proof - Get proof for a specific round
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get the round ID from the query parameters
    const searchParams = request.nextUrl.searchParams;
    const roundId = searchParams.get('round_id');

    if (!roundId) {
      return NextResponse.json(
        { error: 'Missing round_id parameter' },
        { status: 400 }
      );
    }

    // In a real implementation, this would query the round proof from the database
    // For now, we'll return mock data to match the expected RoundProof type
    const roundProof = {
      roundId,
      commitHash: "0x" + Array.from({ length: 64 }, () => 
        "0123456789abcdef"[Math.floor(Math.random() * 16)]
      ).join(''),
      drawHash: "0x" + Array.from({ length: 64 }, () => 
        "0123456789abcdef"[Math.floor(Math.random() * 16)]
      ).join(''),
      winnerTicketId: `ticket-${roundId}-winner`,
      merkleRoot: "0x" + Array.from({ length: 64 }, () => 
        "0123456789abcdef"[Math.floor(Math.random() * 16)]
      ).join(''),
      ticketsCount: Math.floor(Math.random() * 1000) + 500,
      commitTxHash: "0x" + Array.from({ length: 64 }, () => 
        "0123456789abcdef"[Math.floor(Math.random() * 16)]
      ).join(''),
      drawTxHash: "0x" + Array.from({ length: 64 }, () => 
        "0123456789abcdef"[Math.floor(Math.random() * 16)]
      ).join('')
    };

    return NextResponse.json(roundProof);
  } catch (error: unknown) {
    console.error('Error in GET /api/rounds/proof:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
