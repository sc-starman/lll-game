"use client"

import Link from "next/link";
import { ElementType, PropsWithChildren } from "react";
import { usePathname } from "next/navigation";
import { CircleHelp, Clock4, Home, Settings2, Ticket, WalletMinimal, User, Medal } from "lucide-react";
import { Badge } from "../shared/Badge";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { useTranslations } from "next-intl";

export function AppShell({ children }: PropsWithChildren) {
  const { userProfile, connectionStatus } = useAppStore();

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1021] via-[#080c18] to-[#05070f] text-slate-50">
      <div className="mx-auto flex min-h-screen max-w-xl flex-col px-4 pb-[120px] pt-3">
        <TopBar
          connectionStatus={connectionStatus}
          displayName={userProfile?.displayName || "Guest"}
        />
        <main className="flex-1 pb-6">{children}</main>
      </div>
      <BottomNav />
    </div>
  );
}

function TopBar({
  connectionStatus,
  displayName,
}: {
  connectionStatus: "connected" | "guest";
  displayName: string;
}) {
  return (
    <header className="sticky top-0 z-20 mb-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">Lucky10</p>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-white">لاتاری تون</span>
            <Badge
              variant="secondary"
              className={cn(
                "border-white/10 bg-white/10 text-xs text-white",
                connectionStatus === "connected" ? "text-emerald-300" : "text-amber-300"
              )}
            >
              {connectionStatus === "connected" ? "Connected" : "Guest"}
            </Badge>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-muted-foreground">
            {displayName}
          </span>
          <button
            aria-label="Help"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
          >
            <CircleHelp className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}

type NavItem = { href: string; label: string; icon: ElementType };

// Navigation items are now defined inside the BottomNav component to access translations

function BottomNav() {
  const pathname = usePathname();
  const t = useTranslations("nav");

  // Define navigation items with translation keys
  const navItems: NavItem[] = [
    { href: "/home", label: t("home"), icon: Home },
    { href: "/rounds", label: t("rounds"), icon: Medal },
    { href: "/funds", label: t("funds"), icon: WalletMinimal },
    { href: "/profile", label: t("profile"), icon: User },
  ];

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-30 pb-[max(12px,env(safe-area-inset-bottom))]">
      <div className="pointer-events-auto mx-auto max-w-xl px-4">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-white/10 px-2 py-2 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.45)]">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-12 w-12 flex-col items-center justify-center gap-1 rounded-full text-[11px] transition-all",
                  active
                    ? "bg-white/10 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_10px_30px_rgba(0,0,0,0.35)]"
                    : "text-muted-foreground hover:text-white"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="leading-none">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
