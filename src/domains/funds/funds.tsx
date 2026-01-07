"use client"

export default function Funds() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Funds</h1>
      
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <h2 className="mb-2 text-xl font-semibold">Balance</h2>
        <p className="text-3xl font-bold text-emerald-400">125.5 TON</p>
        <div className="mt-4 flex gap-2">
          <button className="flex-1 rounded-md bg-primary px-4 py-2 text-white hover:bg-primary/90">
            Deposit
          </button>
          <button className="flex-1 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-white hover:bg-white/10">
            Withdraw
          </button>
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Transactions</h2>
        
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Deposit</h3>
              <p className="text-sm text-muted-foreground">Today, 14:32</p>
            </div>
            <p className="font-medium text-emerald-400">+50.0 TON</p>
          </div>
        </div>
        
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Ticket Purchase</h3>
              <p className="text-sm text-muted-foreground">Yesterday, 19:45</p>
            </div>
            <p className="font-medium text-red-400">-10.0 TON</p>
          </div>
        </div>
        
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Deposit</h3>
              <p className="text-sm text-muted-foreground">3 days ago</p>
            </div>
            <p className="font-medium text-emerald-400">+100.0 TON</p>
          </div>
        </div>
        
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Ticket Purchase</h3>
              <p className="text-sm text-muted-foreground">5 days ago</p>
            </div>
            <p className="font-medium text-red-400">-15.0 TON</p>
          </div>
        </div>
      </div>
      
      <div className="flex justify-center">
        <button className="text-sm text-primary hover:underline">
          View All Transactions
        </button>
      </div>
    </div>
  );
}
