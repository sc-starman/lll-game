"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
  icon: string;
};

export default function BottomNav() {
  const pathname = usePathname();
  
  // Define navigation items with material icons
  const navItems: NavItem[] = [
    { href: "/home", label: "Buy", icon: "confirmation_number" },
    { href: "/rounds", label: "My Rounds", icon: "history" },
    { href: "/funds", label: "Funds", icon: "account_balance_wallet" },
    { href: "/profile", label: "Profile", icon: "person" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#162026]/90 backdrop-blur-lg border-t border-white/5 pb-safe">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-full h-full gap-1 ${
                isActive 
                  ? "text-primary relative" 
                  : "text-slate-500 hover:text-slate-300 transition-colors"
              }`}
            >
              {isActive && (
                <div className="absolute -top-[1px] w-12 h-[2px] bg-primary rounded-b-full shadow-[0_0_10px_#0098eb]"></div>
              )}
              <span className={`material-symbols-outlined text-[24px] ${isActive ? 'fill-current' : ''}`}>
                {item.icon}
              </span>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
