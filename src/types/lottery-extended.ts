import { LanguageCode, TransactionStatus, TransactionType } from "./lottery";

export type UserProfileExtended = {
  user_id: string;
  tg_user_id: string;
  wallet_address: string;
  referral_code: string;
  referred_by?: string;
  created_at: string;
};

export type RoundStatusExtended = "SCHEDULED" | "OPEN" | "CLOSED" | "COMMITTED" | "DRAWN" | "FINALIZED";

export type RoundExtended = {
  id: string;
  round_number: number;
  starts_at: string;
  ends_at: string;
  status: RoundStatusExtended;
  prize_pool: number;
  total_tickets: number;
  merkle_root?: string;
  total_weight?: string;
  onchain_commit_tx?: string;
  winning_number?: string;
  winner_wallet?: string;
  onchain_winner_tx?: string;
  user_tickets?: number;
  win_probability?: number;
  user_referral_code?: string;
};

export type UserRound = {
  id: string;
  round_number: number;
  starts_at: string;
  ends_at: string;
  prize_pool: number;
  status: RoundStatusExtended;
  user_tickets: number;
  result: "pending" | "won" | "lost";
  has_proof: boolean;
  winner_wallet?: string;
};

export type ParticipantSnapshot = {
  wallet_address: string;
  weight: number;
  range_start: string;
  range_end: string;
  salt: string;
  leaf_hash: string;
};

export type RoundProof = {
  round: {
    id: string;
    round_number: number;
    status: RoundStatusExtended;
    merkle_root: string;
    total_weight: string;
    winning_number?: string;
    onchain_commit_tx?: string;
    winner_wallet?: string;
    onchain_winner_tx?: string;
  };
  participant: ParticipantSnapshot;
  proof: string[];
  is_potential_winner: boolean;
  calldata: {
    roundId: string;
    wallet: string;
    start: string;
    end: string;
    salt: string;
    proof: string[];
  };
};

export type UserStats = {
  rounds_participated: number;
  wins: number;
  losses: number;
  referrals: number;
  total_tickets_bought: number;
};

export type TicketPurchase = {
  quantity: number;
  unitPrice: number;
  paidAmount: number;
  userTotal: number;
  roundTotal: number;
  prizePool: number;
};
