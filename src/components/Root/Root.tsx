'use client';

import { PropsWithChildren, useEffect, useRef } from 'react';
import './index.css';
import { Toaster as Sonner } from "@/components/ui/sonner";
import { initTelegram } from '@/lib/telegram';
import { useAppStore } from '@/store/useAppStore';

export function Root({ children }: PropsWithChildren) {
  const bootstrap = useAppStore((s) => s.bootstrap);
  const bootedRef = useRef(false);

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;
    const { user } = initTelegram();
    bootstrap({ telegramId: user?.id, displayName: user?.displayName });
  }, [bootstrap]);

  return (
    <>
      {children}
      <Sonner />
    </>
  );
}
