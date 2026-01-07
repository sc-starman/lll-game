// Types
export interface FundsData {
  currency: string;
  available: number;
  pending: number;
  depositAddress: string;
  depositMemo: string;
  minConfirmationsText: string;
  network: string;
}

export interface Transaction {
  id: string;
  amount: number;
  status: 'PENDING' | 'CONFIRMED' | 'FAILED';
  txHash?: string;
  createdAt: string;
}

// Helper function for making API calls
async function callApi<T>(
  endpoint: string, 
  options: RequestInit = {}
): Promise<T> {
  const url = `/api/${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  const response = await fetch(url, {
    ...options,
    headers,
    credentials: 'include' // Include cookies for authentication
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || `API call failed with status ${response.status}`);
  }

  return await response.json();
}

// Funds API functions
export const fundsApi = {
  // Get user funds data
  getFunds: async (): Promise<FundsData> => {
    return callApi<FundsData>('funds');
  },

  // Get user transactions
  getTransactions: async (limit: number = 10, offset: number = 0): Promise<Transaction[]> => {
    return callApi<Transaction[]>(`funds/transactions?limit=${limit}&offset=${offset}`);
  },

  // Create a deposit transaction (for wallet integration)
  createDepositTransaction: async (amount: number, txHash?: string): Promise<{ id: string }> => {
    return callApi<{ id: string }>('funds-deposit', {
      method: 'POST',
      body: JSON.stringify({ amount, txHash })
    });
  }
};

// Wallet interface for TON integration
export const walletInterface = {
  connectWallet: async (): Promise<{ address: string }> => {
    // This would be replaced with actual TON wallet integration
    // For now, we'll simulate a connection
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { address: 'EQCj...abc' };
  },
  
  sendTransaction: async ({ to, amount, memo }: { to: string; amount: number; memo: string }): Promise<{ txHash: string }> => {
    // This would be replaced with actual TON wallet transaction
    // For now, we'll simulate a transaction and create a record in our database
    await new Promise(resolve => setTimeout(resolve, 2000));
    const txHash = `tx_${Date.now().toString(36)}`;
    
    // Create a deposit transaction in our system
    await fundsApi.createDepositTransaction(amount, txHash);
    
    return { txHash };
  }
};
