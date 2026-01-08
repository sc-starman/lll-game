"use client";

import { AppShell } from "@/components/layout/AppShellNew";
import { NextIntlClientProvider } from "next-intl";
import { useEffect, useState } from "react";
import { LanguageProvider, loadMessages } from "@/contexts/LanguageContext";

export default function TabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [messages, setMessages] = useState<Record<string, any>>({});
  const [currentLocale, setCurrentLocale] = useState('en');
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function loadLocaleMessages() {
      // Check if there's a saved locale preference
      const savedLocale = localStorage.getItem('preferred-locale') || 'en';
      const loadedMessages = await loadMessages(savedLocale);
      setMessages(loadedMessages);
      setCurrentLocale(savedLocale);
      setLoading(false);
    }
    
    loadLocaleMessages();
  }, []);
  
  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }
  
  return (
    <LanguageProvider>
      <NextIntlClientProvider locale={currentLocale} messages={messages} timeZone="UTC">
        <AppShell>{children}</AppShell>
      </NextIntlClientProvider>
    </LanguageProvider>
  );
}