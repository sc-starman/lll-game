export type UserProfile = {
  telegramId: string;
  displayName: string;
  userMemo: string;
  createdAt: string;
};

export type TicketStatus = "active" | "won" | "lost";

export type Ticket = {
  id: string;
  roundId: number;
  createdAt: string;
  status: TicketStatus;
};

export type RoundStatus = "selling" | "closed" | "drawn";

export type Round = {
  id: number;
  startAt: string;
  closeAt: string;
  drawAt: string;
  ticketPrice: string;
  prize: string;
  status: RoundStatus;
  winnerTicketId?: string;
  ticketsSold?: number;
};

export type DepositInfo = {
  tonAddress: string;
  memo: string;
  network: "TON";
  token: "USDT";
  minAmount: string;
  confirmationsNote: string;
};

export type TransactionType = "deposit" | "ticket_buy" | "prize";
export type TransactionStatus = "pending" | "completed" | "failed";

export type Transaction = {
  id: string;
  type: TransactionType;
  amount: string;
  token: "USDT" | "TON";
  status: TransactionStatus;
  createdAt: string;
  memo?: string;
};

export type LanguageCode = "en" | "fa" | "tr" | "fa-AF";

export const LANGUAGES: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fa", label: "فارسی" },
  { code: "tr", label: "Türkçe" },
  { code: "fa-AF", label: "دری / افغان" },
];
