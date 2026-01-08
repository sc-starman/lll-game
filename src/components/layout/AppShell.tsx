"use client"

import { PropsWithChildren } from "react";
import { useAppStore } from "@/store/useAppStore";
import BottomNav from "./BottomNav";

export function AppShell({ children }: PropsWithChildren) {
  const { userProfile, connectionStatus } = useAppStore();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1021] via-[#080c18] to-[#05070f] text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col pb-[120px]">
        <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-background-dark/80 backdrop-blur-md">
          <div className="size-10 flex items-center justify-center rounded-full active:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">settings</span>
          </div>
          <h1 className="text-lg font-bold tracking-tight">Lucky10</h1>
          <div className="size-10 flex items-center justify-center rounded-full active:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-slate-500 dark:text-slate-400">notifications</span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}
