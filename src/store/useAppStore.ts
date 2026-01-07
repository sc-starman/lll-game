import { create } from "zustand";
import {
  buyTickets as apiBuyTickets,
  getCurrentRound,
  getDepositInfo,
  getMyTickets,
  getRoundsHistory,
  getTransactions,
  getUserProfile,
} from "@/services/api";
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

type ConnectionStatus = "connected" | "guest";

type AppState = {
  userProfile: UserProfile | null;
  connectionStatus: ConnectionStatus;
  language: LanguageCode;
  walletFunded: boolean;

  currentRound: Round | null;
  currentRoundLoading: boolean;

  tickets: Ticket[];
  ticketsLoading: boolean;
  ticketsHasMore: boolean;

  transactions: Transaction[];
  transactionsLoading: boolean;

  rounds: Round[];
  roundsLoading: boolean;

  depositInfo: DepositInfo | null;
  depositLoading: boolean;

  bootstrap: (params?: { telegramId?: string | number; displayName?: string }) => Promise<void>;
  setLanguage: (code: LanguageCode) => void;
  fetchCurrentRound: () => Promise<void>;
  fetchTickets: (params?: { status?: TicketStatus; page?: number }) => Promise<void>;
  buyTickets: (quantity: number) => Promise<Ticket[]>;
  fetchDepositInfo: () => Promise<void>;
  fetchTransactions: () => Promise<void>;
  fetchRoundsHistory: () => Promise<void>;
  addPendingDeposit: (params: { amount: string; txHash?: string }) => void;
};

export const useAppStore = create<AppState>((set, get) => ({
  userProfile: null,
  connectionStatus: "guest",
  language: "en",
  walletFunded: false,

  currentRound: null,
  currentRoundLoading: false,

  tickets: [],
  ticketsLoading: false,
  ticketsHasMore: true,

  transactions: [],
  transactionsLoading: false,

  rounds: [],
  roundsLoading: false,

  depositInfo: null,
  depositLoading: false,

  bootstrap: async (params) => {
    const profile = await getUserProfile(params?.telegramId, params?.displayName);
    set({
      userProfile: profile,
      connectionStatus: params?.telegramId ? "connected" : "guest",
    });

    await Promise.allSettled([
      get().fetchCurrentRound(),
      get().fetchDepositInfo(),
      get().fetchTransactions(),
      get().fetchRoundsHistory(),
      get().fetchTickets({ page: 1 }),
    ]);
  },

  setLanguage: (code) => set({ language: code }),

  fetchCurrentRound: async () => {
    set({ currentRoundLoading: true });
    try {
      const round = await getCurrentRound();
      set({ currentRound: round });
    } catch (error) {
      console.error("current round error", error);
    } finally {
      set({ currentRoundLoading: false });
    }
  },

  fetchTickets: async (params) => {
    set({ ticketsLoading: true });
    try {
      const page = params?.page ?? 1;
      const status = params?.status;
      const res = await getMyTickets({ status, page });
      set((state) => ({
        tickets: page === 1 ? res.tickets : [...state.tickets, ...res.tickets],
        ticketsHasMore: res.hasMore,
      }));
    } catch (error) {
      console.error("tickets error", error);
    } finally {
      set({ ticketsLoading: false });
    }
  },

  buyTickets: async (quantity) => {
    const { currentRound } = get();
    const res = await apiBuyTickets({
      quantity,
      roundId: currentRound?.id,
      ticketPrice: currentRound?.ticketPrice,
    });

    const ticketBuyTx: Transaction = {
      id: `tx-${Date.now()}`,
      type: "ticket_buy",
      amount: `-${(quantity * parseFloat(currentRound?.ticketPrice ?? "1.5")).toFixed(2)}`,
      token: "USDT",
      status: "completed",
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      tickets: [...res.tickets, ...state.tickets],
      transactions: [ticketBuyTx, ...state.transactions],
    }));

    return res.tickets;
  },

  fetchDepositInfo: async () => {
    set({ depositLoading: true });
    try {
      const profile = get().userProfile;
      const info = await getDepositInfo(profile?.telegramId);
      set({ depositInfo: info });
    } catch (error) {
      console.error("deposit info error", error);
    } finally {
      set({ depositLoading: false });
    }
  },

  fetchTransactions: async () => {
    set({ transactionsLoading: true });
    try {
      const txs = await getTransactions();
      const funded = txs.some(
        (t) => t.type === "deposit" && t.status === "completed"
      );
      set({ transactions: txs, walletFunded: funded });
    } catch (error) {
      console.error("transactions error", error);
    } finally {
      set({ transactionsLoading: false });
    }
  },

  fetchRoundsHistory: async () => {
    set({ roundsLoading: true });
    try {
      const rounds = await getRoundsHistory();
      set({ rounds });
    } catch (error) {
      console.error("rounds error", error);
    } finally {
      set({ roundsLoading: false });
    }
  },

  addPendingDeposit: ({ amount, txHash }) => {
    const tx: Transaction = {
      id: `tx-${Date.now()}`,
      type: "deposit",
      amount,
      token: "USDT",
      status: "pending",
      createdAt: new Date().toISOString(),
      memo: txHash,
    };
    set((state) => ({
      transactions: [tx, ...state.transactions],
      walletFunded: state.walletFunded || parseFloat(amount) > 0,
    }));
  },
}));
