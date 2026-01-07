"use client";

export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Welcome to Lucky10</h1>
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <h2 className="mb-2 text-xl font-semibold">Current Round</h2>
        <p className="text-muted-foreground">
          Join the current lottery round and try your luck!
        </p>
        <div className="mt-4">
          <button className="rounded-md bg-primary px-4 py-2 text-white hover:bg-primary/90">
            Buy Tickets
          </button>
        </div>
      </div>
      
      <div className="rounded-lg border border-white/10 bg-white/5 p-4">
        <h2 className="mb-2 text-xl font-semibold">Recent Winners</h2>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span>Round #123</span>
            <span className="font-medium text-emerald-400">250 TON</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Round #122</span>
            <span className="font-medium text-emerald-400">180 TON</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Round #121</span>
            <span className="font-medium text-emerald-400">210 TON</span>
          </div>
        </div>
      </div>
    </div>
  );
}
