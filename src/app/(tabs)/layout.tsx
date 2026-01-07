"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";

// Load translation messages
const messages = {
  nav: {
    home: "Home",
    rounds: "Rounds",
    funds: "Funds",
    profile: "Profile"
  }
};

export default function TabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <NextIntlClientProvider locale="en" messages={messages}>
      <AppShell>{children}</AppShell>
    </NextIntlClientProvider>
  );
}