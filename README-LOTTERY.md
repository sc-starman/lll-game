# Lucky10 Verifiable Lottery System

A complete "Off-chain tickets, On-chain winner" lottery system built with:
- Supabase (Postgres + Auth) + Supabase Edge Functions (Deno/TypeScript) as backend
- TACT (TON Blockchain) smart contract for on-chain commitments, random draw, and winner verification
- Next.js Telegram Mini App frontend

## System Overview

The Lucky10 Verifiable Lottery System runs in rounds of 10 days with the following workflow:

1. Users buy "tickets" off-chain through the Telegram Mini App
2. Tickets contribute to a user's "weight" in the lottery
3. At round close, the backend:
   - Creates a deterministic weighted range assignment for each participant
   - Builds a Merkle tree over participant leaves
   - Commits the Merkle root and total weight on-chain
4. The smart contract obtains randomness and selects a winning number
5. Anyone can submit a claim to finalize the winner by providing a valid Merkle proof

The system ensures transparency and fairness through:
- Deterministic range assignments
- On-chain randomness
- Verifiable Merkle proofs
- Full transparency of the winner selection process

## Project Structure

```
Lucky10/
├── contracts/                  # TACT smart contracts
│   ├── lottery.tact            # Main lottery contract
│   └── lottery.spec.ts         # Contract tests
├── edge-functions/             # Supabase Edge Functions
│   ├── shared/                 # Shared utilities
│   │   ├── supabase-client.ts  # Supabase client setup
│   │   ├── merkle-tree.ts      # Merkle tree implementation
│   │   └── ton-client.ts       # TON blockchain client
│   ├── createOrUpdateProfile/  # User profile management
│   ├── buyTickets/             # Ticket purchase
│   ├── currentRound/           # Current round info
│   ├── myRounds/               # User's rounds
│   ├── roundProof/             # Round proof retrieval
│   └── admin/                  # Admin functions
│       ├── closeRoundAndSnapshot/  # Close round and create snapshot
│       ├── commitOnchain/      # Commit round data on-chain
│       ├── drawOnchain/        # Draw winner on-chain
│       └── finalizeWinner/     # Finalize winner
├── supabase/                   # Supabase configuration
│   └── migrations/             # Database migrations
├── src/                        # Next.js frontend
│   ├── app/                    # App routes
│   │   ├── (tabs)/             # Tab pages
│   │   │   ├── home/           # Home/Buy Tickets page
│   │   │   ├── rounds/         # My Rounds page
│   │   │   └── profile/        # Profile page
│   │   └── proof/[roundId]/    # Round Proof/Verification page
│   ├── services/               # API services
│   │   └── api-extended.ts     # Extended API client
│   └── types/                  # TypeScript types
│       └── lottery-extended.ts # Extended lottery types
└── README-LOTTERY.md           # This file
```

## Setup Instructions

### 1. Supabase Setup

1. Create a new Supabase project at [supabase.com](https://supabase.com)

2. Set up the database schema:
   ```bash
   # Install Supabase CLI
   npm install -g supabase
   
   # Login to Supabase
   supabase login
   
   # Link your project
   supabase link --project-ref <your-project-ref>
   
   # Apply migrations
   supabase db push
   ```

3. Configure authentication:
   - Enable Email/Password authentication
   - Set up JWT configuration
   - Configure allowed redirect URLs for your frontend

4. Set up the following secrets in Supabase:
   - `ADMIN_SECRET_KEY`: Secret key for admin functions
   - `WALLET_MNEMONIC`: Mnemonic for the service wallet
   - `TON_API_KEY`: API key for TON Center (if needed)

### 2. Smart Contract Deployment

1. Install TON development tools:
   ```bash
   npm install -g @ton/cli
   ```

2. Compile the TACT contract:
   ```bash
   cd contracts
   ton-compiler compile lottery.tact
   ```

3. Deploy the contract:
   ```bash
   # Generate a new wallet if needed
   ton-cli wallet create
   
   # Deploy the contract
   ton-cli contract deploy ./output/lottery_LotteryContract.compiled.json \
     --network mainnet \
     --parameters '{"owner":"<YOUR_OWNER_ADDRESS>"}'
   ```

4. Save the deployed contract address for the next steps.

### 3. Edge Functions Deployment

1. Deploy the Edge Functions to Supabase:
   ```bash
   # Deploy all functions
   supabase functions deploy createOrUpdateProfile
   supabase functions deploy buyTickets
   supabase functions deploy currentRound
   supabase functions deploy myRounds
   supabase functions deploy roundProof
   supabase functions deploy admin/closeRoundAndSnapshot
   supabase functions deploy admin/commitOnchain
   supabase functions deploy admin/drawOnchain
   supabase functions deploy admin/finalizeWinner
   ```

2. Set environment variables for the Edge Functions:
   ```bash
   supabase secrets set \
     ADMIN_SECRET_KEY=<your-admin-secret> \
     WALLET_MNEMONIC=<your-wallet-mnemonic> \
     CONTRACT_ADDRESS=<your-contract-address> \
     CHAIN_RPC_URL=<ton-rpc-url> \
     TON_API_KEY=<ton-api-key>
   ```

### 4. Frontend Configuration

1. Set up environment variables in `.env.local`:
   ```
   NEXT_PUBLIC_SUPABASE_URL=<your-supabase-url>
   NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-supabase-anon-key>
   NEXT_PUBLIC_CONTRACT_ADDRESS=<your-contract-address>
   NEXT_PUBLIC_EXPLORER_URL=<ton-explorer-url>
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Run the development server:
   ```bash
   pnpm run dev
   ```

### 5. Scheduled Jobs Setup

Set up scheduled jobs to automate the lottery process:

1. Create a cron job or GitHub Action to call the admin functions in sequence:

   ```bash
   # Example cron job (runs daily)
   0 0 * * * curl -X POST https://<your-project>.supabase.co/functions/v1/admin/closeRoundAndSnapshot -H "Authorization: Bearer <service-role-key>" -H "X-Admin-Secret: <admin-secret>"
   5 0 * * * curl -X POST https://<your-project>.supabase.co/functions/v1/admin/commitOnchain -H "Authorization: Bearer <service-role-key>" -H "X-Admin-Secret: <admin-secret>" -d '{"round_id":"<round-id>"}'
   10 0 * * * curl -X POST https://<your-project>.supabase.co/functions/v1/admin/drawOnchain -H "Authorization: Bearer <service-role-key>" -H "X-Admin-Secret: <admin-secret>" -d '{"round_id":"<round-id>"}'
   15 0 * * * curl -X POST https://<your-project>.supabase.co/functions/v1/admin/finalizeWinner -H "Authorization: Bearer <service-role-key>" -H "X-Admin-Secret: <admin-secret>" -d '{"round_id":"<round-id>"}'
   ```

2. Alternatively, use Supabase's scheduled functions feature (if available).

## Telegram Mini App Integration

1. Create a new bot with [@BotFather](https://t.me/BotFather)
2. Set up your Mini App:
   ```
   /newapp
   ```
3. Configure the Mini App URL to point to your deployed frontend
4. Update your frontend to use the Telegram Web App SDK (already integrated in the existing codebase)

## Testing

1. Smart Contract Tests:
   ```bash
   cd contracts
   npm test
   ```

2. Edge Functions Local Testing:
   ```bash
   supabase functions serve --no-verify-jwt
   ```

3. Frontend Testing:
   ```bash
   pnpm run dev
   ```

## Production Deployment

1. Deploy the frontend to Vercel or your preferred hosting:
   ```bash
   pnpm run build
   vercel deploy
   ```

2. Ensure all Supabase Edge Functions are deployed to production
3. Set up the scheduled jobs for production
4. Configure the Telegram Mini App to use the production URL

## Security Considerations

- The system uses Row Level Security (RLS) in Supabase to protect user data
- Admin functions are protected by a secret key
- Smart contract operations are secured by owner permissions
- Merkle proofs provide cryptographic verification of participation
- On-chain randomness ensures fair winner selection

## Troubleshooting

- **Edge Function Errors**: Check the Supabase logs for detailed error messages
- **Smart Contract Issues**: Use the TON Explorer to inspect transaction status
- **Frontend Problems**: Check browser console logs and network requests
- **Database Errors**: Verify RLS policies and table permissions

## License

This project is licensed under the MIT License - see the LICENSE file for details.
