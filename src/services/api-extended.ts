import { RoundExtended, RoundProof, TicketPurchase, UserProfileExtended, UserRound, UserStats } from "@/types/lottery-extended";

// Base URL for API calls - using relative URLs for Next.js API routes
const API_BASE_URL = '';

// Helper function to handle API responses
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || `API error: ${response.status}`);
  }
  return response.json();
}

// Get the current user's profile
export async function getUserProfile(): Promise<UserProfileExtended> {
  const response = await fetch(`${API_BASE_URL}/api/profile`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' // Include cookies for authentication
  });
  
  return handleResponse<UserProfileExtended>(response);
}

// Create or update user profile
export async function createOrUpdateProfile(data: { tg_user_id?: string, wallet_address?: string, referred_by?: string }): Promise<UserProfileExtended> {
  const response = await fetch(`${API_BASE_URL}/api/profile`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include', // Include cookies for authentication
    body: JSON.stringify(data)
  });
  
  return handleResponse<UserProfileExtended>(response);
}

// Get the current round
export async function getCurrentRound(): Promise<RoundExtended> {
  const response = await fetch(`${API_BASE_URL}/api/rounds/current`, {
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' // Include cookies for authentication
  });
  
  return handleResponse<RoundExtended>(response);
}

// Buy tickets for a round
export async function buyTickets(roundId: string, quantity: number): Promise<TicketPurchase> {
  const response = await fetch(`${API_BASE_URL}/api/tickets/buy`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include', // Include cookies for authentication
    body: JSON.stringify({ round_id: roundId, quantity })
  });
  
  return handleResponse<{ tickets: TicketPurchase }>(response).then(data => data.tickets);
}

// Get user's rounds
export async function getMyRounds(): Promise<UserRound[]> {
  const response = await fetch(`${API_BASE_URL}/api/rounds/my`, {
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' // Include cookies for authentication
  });
  
  return handleResponse<UserRound[]>(response);
}

// Get round proof
export async function getRoundProof(roundId: string): Promise<RoundProof> {
  const response = await fetch(`${API_BASE_URL}/api/rounds/proof?round_id=${roundId}`, {
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' // Include cookies for authentication
  });
  
  return handleResponse<RoundProof>(response);
}

// Get user stats
export async function getUserStats(): Promise<UserStats> {
  const response = await fetch(`${API_BASE_URL}/api/profile/stats`, {
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' // Include cookies for authentication
  });
  
  return handleResponse<UserStats>(response);
}
