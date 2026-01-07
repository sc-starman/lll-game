import {
  DepositInfo,
  LanguageCode,
  Round,
  Ticket,
  TicketStatus,
  Transaction,
  TransactionStatus,
  TransactionType,
  UserProfile,
} from "@/types/lottery";

const randomBetween = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const sleep = (ms?: number) =>
  new Promise((resolve) => setTimeout(resolve, ms ?? randomBetween(420, 920)));

const NOW = () => new Date();

const sampleAddress =
  "EQDJCW1GzYu3K7tR3GzCcy5ZgvSXpLJxHjo2xK6uD14-xxxx";

export async function getCurrentRound(): Promise<Round> {
  await sleep();
  const start = new Date(NOW().getTime() - 15 * 60 * 1000);
  const close = new Date(NOW().getTime() + 45 * 60 * 1000);
  const draw = new Date(close.getTime() + 10 * 60 * 1000);

  return {
    id: 1287,
    startAt: start.toISOString(),
    closeAt: close.toISOString(),
    drawAt: draw.toISOString(),
    ticketPrice: "1.5",
    prize: "5000",
    status: "selling",
    ticketsSold: randomBetween(320, 920),
  };
}

export async function getMyTickets({
  status,
  page = 1,
}: {
  status?: TicketStatus;
  page?: number;
}): Promise<{ tickets: Ticket[]; hasMore: boolean }> {
  await sleep();
  const baseRound = 1287;
  const statuses: TicketStatus[] = ["active", "won", "lost"];
  const pageSize = 6;

  const mockTickets: Ticket[] = Array.from({ length: pageSize }, (_, idx) => {
    const ticketStatus =
      status || statuses[(page * idx + randomBetween(0, 2)) % statuses.length];
    const createdAt = new Date(
      NOW().getTime() - (page * idx + 1) * 12 * 60 * 1000
    ).toISOString();
    return {
      id: `L10-${page}${idx}${randomBetween(100, 999)}`,
      roundId: baseRound - (idx % 3),
      createdAt,
      status: ticketStatus,
    };
  });

  const filtered = status
    ? mockTickets.filter((t) => t.status === status)
    : mockTickets;
  return { tickets: filtered, hasMore: page < 3 };
}

export async function buyTickets({
  quantity,
  roundId,
  ticketPrice,
}: {
  quantity: number;
  roundId?: number;
  ticketPrice?: string;
}): Promise<{ tickets: Ticket[] }> {
  await sleep();
  const price = ticketPrice ? parseFloat(ticketPrice) : 1.5;
  const baseRound = roundId ?? 1287;
  const timestamp = NOW().toISOString();

  const tickets: Ticket[] = Array.from({ length: quantity }, (_, idx) => ({
    id: `T-${baseRound}-${randomBetween(10, 99)}${idx}${randomBetween(
      1000,
      9999
    )}`,
    roundId: baseRound,
    createdAt: timestamp,
    status: "active",
  }));

  console.info(
    `[mock] bought ${quantity} tickets for round ${baseRound} at $${price}`
  );
  return { tickets };
}

export async function getDepositInfo(
  telegramId?: string | number
): Promise<DepositInfo> {
  await sleep();
  const memo = `L10-${telegramId ?? "guest"}`;
  return {
    tonAddress: sampleAddress,
    memo,
    network: "TON",
    token: "USDT",
    minAmount: "5",
    confirmationsNote: "Funds settle after 1-2 blocks (~1 min).",
  };
}

export async function getTransactions(): Promise<Transaction[]> {
  await sleep();
  const now = NOW();
  return [
    {
      id: "tx-1",
      type: "deposit",
      amount: "150",
      token: "USDT",
      status: "completed",
      createdAt: new Date(now.getTime() - 60 * 60 * 1000).toISOString(),
    },
    {
      id: "tx-2",
      type: "ticket_buy",
      amount: "-7.5",
      token: "USDT",
      status: "completed",
      createdAt: new Date(now.getTime() - 48 * 60 * 1000).toISOString(),
    },
    {
      id: "tx-3",
      type: "prize",
      amount: "50",
      token: "USDT",
      status: "completed",
      createdAt: new Date(now.getTime() - 72 * 60 * 1000).toISOString(),
    },
  ];
}

export async function getRoundsHistory(): Promise<Round[]> {
  await sleep();
  const now = NOW();
  const closeOne = new Date(now.getTime() - 3 * 60 * 60 * 1000);
  const drawOne = new Date(closeOne.getTime() + 10 * 60 * 1000);
  const closeTwo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const drawTwo = new Date(closeTwo.getTime() + 10 * 60 * 1000);
  const closeThree = new Date(now.getTime() - 48 * 60 * 60 * 1000);
  const drawThree = new Date(closeThree.getTime() + 10 * 60 * 1000);

  return [
    {
      id: 1286,
      startAt: new Date(closeOne.getTime() - 60 * 60 * 1000).toISOString(),
      closeAt: closeOne.toISOString(),
      drawAt: drawOne.toISOString(),
      ticketPrice: "1.5",
      prize: "4500",
      status: "drawn",
      winnerTicketId: "T-1286-87422",
      ticketsSold: 820,
    },
    {
      id: 1285,
      startAt: new Date(closeTwo.getTime() - 60 * 60 * 1000).toISOString(),
      closeAt: closeTwo.toISOString(),
      drawAt: drawTwo.toISOString(),
      ticketPrice: "1.5",
      prize: "4300",
      status: "drawn",
      winnerTicketId: "T-1285-55531",
      ticketsSold: 760,
    },
    {
      id: 1284,
      startAt: new Date(closeThree.getTime() - 60 * 60 * 1000).toISOString(),
      closeAt: closeThree.toISOString(),
      drawAt: drawThree.toISOString(),
      ticketPrice: "1.5",
      prize: "4000",
      status: "drawn",
      winnerTicketId: "T-1284-12811",
      ticketsSold: 702,
    },
  ];
}

export async function getUserProfile(
  telegramId?: string | number,
  displayName?: string
): Promise<UserProfile> {
  await sleep();
  return {
    telegramId: String(telegramId ?? "guest"),
    displayName: displayName ?? "Guest",
    userMemo: `L10-${telegramId ?? "guest"}`,
    createdAt: NOW().toISOString(),
  };
}
