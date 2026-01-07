"use client"


export default function Rounds() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Lottery Rounds</h1>
      
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <h2 className="mb-4 text-xl font-semibold">Current Round</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Round #124</span>
            <span className="font-medium text-emerald-400">Active</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Prize Pool</span>
            <span className="font-medium">320 TON</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Tickets Sold</span>
            <span className="font-medium">156</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Time Remaining</span>
            <span className="font-medium">12h 34m</span>
          </div>
          <div className="mt-4">
            <button className="w-full rounded-md bg-primary px-4 py-2 text-white hover:bg-primary/90">
              Buy Tickets
            </button>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Past Rounds</h2>
        
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Round #123</h3>
              <p className="text-sm text-muted-foreground">Ended 2 days ago</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-emerald-400">250 TON</p>
              <p className="text-sm text-muted-foreground">142 tickets</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Winner: user123...4ab</span>
            <button className="text-sm text-primary hover:underline">View Details</button>
          </div>
        </div>
        
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Round #122</h3>
              <p className="text-sm text-muted-foreground">Ended 5 days ago</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-emerald-400">180 TON</p>
              <p className="text-sm text-muted-foreground">98 tickets</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Winner: user456...7cd</span>
            <button className="text-sm text-primary hover:underline">View Details</button>
          </div>
        </div>
        
        <div className="rounded-lg border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium">Round #121</h3>
              <p className="text-sm text-muted-foreground">Ended 1 week ago</p>
            </div>
            <div className="text-right">
              <p className="font-medium text-emerald-400">210 TON</p>
              <p className="text-sm text-muted-foreground">115 tickets</p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Winner: user789...0ef</span>
            <button className="text-sm text-primary hover:underline">View Details</button>
          </div>
        </div>
      </div>
    </div>
  );
}