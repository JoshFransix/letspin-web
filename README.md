# Let'spin

A multiplayer wheel game on Sepolia. Pick a room size, pick one of ten characters and place a bet. When the room fills, Chainlink VRF picks the winner on-chain and the contract pays them 90% of the pot.

Live at [letspin.joshfransix.work](https://letspin.joshfransix.work). The API and indexer live in [letspin-api](https://github.com/JoshFransix/letspin-api), the contract in [letspin-contracts](https://github.com/JoshFransix/letspin-contracts).

## How it fits together

- **Contract** holds the bets, asks Chainlink VRF for randomness and pays the winner. Players can leave a room that has not filled, refund a draw Chainlink never answered, and claim a payout their wallet refused. The frontend sends `join`, `leave`, `refund`, `claim` and `setNickname`, and reads `credits` to show anything waiting to be claimed.
- **Backend** indexes contract events into Postgres and pushes room snapshots over Socket.IO, so the lobby and the wheel update without anyone refreshing or polling the chain.
- **Frontend** (this repo) renders the lobby, rooms, leaderboard and player history from the API, and keeps the React Query cache in sync with the socket feed.

The wheel never decides anything. It spins while the VRF request is pending, and once the backend reports the winner it decelerates onto that seat from whatever speed it was already turning at.

## Stack

Vite, React 19, TypeScript, Tailwind CSS 4, Motion, wagmi and viem, Reown AppKit for wallet, email and social login, TanStack Query, Socket.IO.

## Running locally

```bash
cp .env.example .env    # set VITE_REOWN_PROJECT_ID
npm install
npm run dev
```

`VITE_API_URL` defaults to the deployed API, which already allows `http://localhost:5173`. To run against a local backend instead, set it to `http://localhost:3002`.

You'll need Sepolia ETH to play. The [PoW faucet](https://sepolia-faucet.pk910.de) works without a mainnet balance.

## Art

The pixel characters are from the original game. Their frame sequences are packed into one sprite strip per animation and played with CSS `steps()`, which took the asset folder from about 34 MB down to 130 KB.
