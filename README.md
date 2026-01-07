# Lucky10 – Verifiable Crypto Lottery (Telegram Mini App UI)

Dark, neon-accented Telegram Mini App UI for a TON-based lottery. The experience is fully stubbed on the client with mocked Supabase Edge Functions. UI is bilingual-ready (English by default; Persian, Turkish, Afghani options).

## What’s inside
- Tabs: Home/Buy Ticket, My Tickets, Deposit (USDT on TON), History, Settings with bottom navigation in Persian labels.
- Round + ticket flows: countdown, price/prize card, quantity stepper, confirmation bottom sheet, success modal listing ticket IDs.
- Deposit UX: address + memo copy, QR placeholder, “I’ve deposited” sheet that adds a pending transaction.
- History: transactions and past rounds with modal detail.
- Settings: profile card, notification toggle (UI only), language selector (fa/en/tr/fa-AF), about + support button.
- UX polish: skeletons, toasts, safe-area padding, haptic helper hook for Telegram.
- State: Zustand store caches user profile, funding flag, current round, tickets, transactions, rounds.
- API stubs: `src/services/api.ts` returns mocked data with simulated latency (400-900ms).
- Edge functions (Deno) under `edge-functions/` mirror the stubs for Supabase deployment later.

## Project structure
- `src/app/(tabs)/` – tab pages: `home`, `tickets`, `deposit`, `history`, `settings`; shared tab layout with top bar + bottom nav.
- `src/components/layout/AppShell.tsx` – header, status chip, bottom navigation.
- `src/components/shared/` – Card, Button, Badge, Tabs, Skeleton, EmptyState, BottomSheet wrappers.
- `src/store/useAppStore.ts` – Zustand store + actions (bootstrap, fetch round/tickets/transactions, buy tickets, add pending deposit, language).
- `src/services/api.ts` – mock async services.
- `src/lib/telegram.ts` – Telegram WebApp init + haptic helper.
- `edge-functions/*` – Supabase Edge Function stubs (current round, tickets, buy, deposit info, transactions, rounds history).

## Run locally
```bash
pnpm install          # add dependencies (includes zustand)
pnpm run dev          # start Next.js on http://localhost:3000
```
No real blockchain calls are made. All data is mocked in the store/services and edge-function samples.

## Supabase Edge Functions
Deploy the files in `edge-functions/` to your Supabase project as needed:
- `current-round`
- `my-tickets`
- `buy-tickets`
- `deposit-info`
- `transactions`
- `rounds-history`
Each uses the standard `serve` handler and returns JSON mock payloads you can replace with real logic.

## Integrating real TON logic later
- Replace service calls in `src/services/api.ts` (and matching store actions) with your real endpoints or on-chain verifications.
- Wire the deposit memo/address to live infrastructure; the memo currently derives from Telegram ID.
- Hook Telegram WebApp auth deeper if needed; bootstrap currently sets profile from `window.Telegram.WebApp.initDataUnsafe` when available.
