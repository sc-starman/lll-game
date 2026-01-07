import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '../../../../lib/prisma';
import { getCurrentUser } from '../../../../lib/auth';

// GET /api/profile - Get the current user's profile
export async function GET() {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get the user's profile from the database
    const profile = await prisma.user.findUnique({
      where: { id: user.id },
      select: {
        id: true,
        email: true,
        displayName: true,
        telegramId: true,
        createdAt: true
      }
    });

    if (!profile) {
      return NextResponse.json(
        { error: 'Profile not found' },
        { status: 404 }
      );
    }

    // Format the response to match the expected UserProfileExtended type
    const userProfile = {
      id: profile.id,
      email: profile.email || '',
      display_name: profile.displayName || '',
      telegram_id: profile.telegramId || '',
      created_at: profile.createdAt.toISOString(),
      referral_code: `REF-${profile.id.substring(0, 8)}`,
      wallet_address: null // This would be fetched from a separate table if needed
    };

    return NextResponse.json(userProfile);
  } catch (error: unknown) {
    console.error('Error in GET /api/profile:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}

// POST /api/profile - Create or update the user's profile
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    
    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Parse the request body
    const body = await request.json();
    const { tg_user_id, wallet_address, referred_by } = body;

    // Update the user's profile
    const updatedUser = await prisma.user.update({
      where: { id: user.id },
      data: {
        telegramId: tg_user_id || undefined,
        // We would store wallet_address in a separate table if needed
      },
      select: {
        id: true,
        email: true,
        displayName: true,
        telegramId: true,
        createdAt: true
      }
    });

    // Format the response to match the expected UserProfileExtended type
    const userProfile = {
      id: updatedUser.id,
      email: updatedUser.email || '',
      display_name: updatedUser.displayName || '',
      telegram_id: updatedUser.telegramId || '',
      created_at: updatedUser.createdAt.toISOString(),
      referral_code: `REF-${updatedUser.id.substring(0, 8)}`,
      wallet_address: wallet_address || null
    };

    return NextResponse.json(userProfile);
  } catch (error: unknown) {
    console.error('Error in POST /api/profile:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: errorMessage },
      { status: 500 }
    );
  }
}
