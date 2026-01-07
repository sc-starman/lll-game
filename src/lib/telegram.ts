type TelegramUser = {
  id: number;
  first_name?: string;
  last_name?: string;
  username?: string;
};

export type TelegramInit = {
  user?: TelegramUser & { displayName: string };
  themeParams?: Record<string, unknown>;
};

export function initTelegram(): TelegramInit {
  if (typeof window === "undefined") return {};
  const tg = (window as any).Telegram?.WebApp;
  try {
    tg?.ready();
    tg?.expand();
  } catch (err) {
    console.debug("Telegram init skipped", err);
  }

  const user = tg?.initDataUnsafe?.user as TelegramUser | undefined;
  const displayName = user
    ? [user.first_name, user.last_name].filter(Boolean).join(" ") ||
      user.username ||
      `User ${user.id}`
    : undefined;

  return {
    user: user && displayName ? { ...user, displayName } : undefined,
    themeParams: tg?.themeParams,
  };
}

export function triggerHaptic(style: "light" | "medium" | "heavy" = "medium") {
  try {
    (window as any).Telegram?.WebApp?.HapticFeedback?.impactOccurred(style);
  } catch {
    if (style === "heavy") navigator.vibrate?.(25);
    if (style === "medium") navigator.vibrate?.(18);
    if (style === "light") navigator.vibrate?.(8);
  }
}
