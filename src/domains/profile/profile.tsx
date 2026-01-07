"use client"


export default function Profile() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>
      
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <div className="flex items-center gap-4">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-xl font-bold text-white">
            U
          </div>
          <div>
            <h2 className="text-xl font-semibold">User123</h2>
            <p className="text-sm text-muted-foreground">Joined 3 months ago</p>
          </div>
        </div>
      </div>
      
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <h2 className="mb-4 text-xl font-semibold">Statistics</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-md border border-white/10 bg-white/5 p-3">
            <p className="text-sm text-muted-foreground">Total Tickets</p>
            <p className="text-xl font-bold">42</p>
          </div>
          <div className="rounded-md border border-white/10 bg-white/5 p-3">
            <p className="text-sm text-muted-foreground">Rounds Participated</p>
            <p className="text-xl font-bold">15</p>
          </div>
          <div className="rounded-md border border-white/10 bg-white/5 p-3">
            <p className="text-sm text-muted-foreground">Rounds Won</p>
            <p className="text-xl font-bold">1</p>
          </div>
          <div className="rounded-md border border-white/10 bg-white/5 p-3">
            <p className="text-sm text-muted-foreground">Total Winnings</p>
            <p className="text-xl font-bold text-emerald-400">250 TON</p>
          </div>
        </div>
      </div>
      
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <h2 className="mb-4 text-xl font-semibold">Account Settings</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Display Name
            </label>
            <input
              type="text"
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white"
              defaultValue="User123"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-1">
              Email
            </label>
            <input
              type="email"
              className="w-full rounded-md border border-white/10 bg-white/5 px-3 py-2 text-white"
              defaultValue="user@example.com"
            />
          </div>
          <div className="pt-2">
            <button className="rounded-md bg-primary px-4 py-2 text-white hover:bg-primary/90">
              Save Changes
            </button>
          </div>
        </div>
      </div>
      
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <h2 className="mb-2 text-xl font-semibold">Connected Wallet</h2>
        <p className="font-mono text-sm text-muted-foreground break-all">
          EQCjLUH-9csGLBYTD5jHMNpbPLYZzOWuTkQlxBD9Ih_iBkPL
        </p>
        <div className="mt-4">
          <button className="text-sm text-primary hover:underline">
            Disconnect Wallet
          </button>
        </div>
      </div>
    </div>
  );
}