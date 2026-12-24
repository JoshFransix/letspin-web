# Let'spin

A multiplayer wheel game on Sepolia, played on an arcade cabinet on a neon rooftop. Pick a room size, pick one of ten fighters and place a bet. When the room fills, Chainlink VRF picks the winner on-chain and the contract pays them 90% of the pot.

Live at [letspin.joshfransix.work](https://letspin.joshfransix.work). The API and indexer live in [letspin-api](https://github.com/JoshFransix/letspin-api), the contract in [letspin-contracts](https://github.com/JoshFransix/letspin-contracts).

![The Fransix Games cabinet with the Let'spin game select](docs/home.webp)

| Drawing a winner | The reveal | On a phone |
| --- | --- | --- |
| ![Five fighters on podiums around the wheel](docs/arena.webp) | ![The winner takes centre stage](docs/reveal.webp) | ![The cabinet on a phone](docs/mobile.webp) |

## How a game plays out

1. Pick a room size (2, 3, 5 or 10 players) and a fighter, then join. If no one else turns up, a house player takes the empty seats after about 20 seconds.
2. The fighters stand on podiums around the wheel and the TV head shows whoever the pointer is passing.
3. The last seat locks the room and the contract asks Chainlink VRF for a random number. The pointer spins at full speed while the request is pending.
4. When the backend reports the winner, the pointer slows from its current speed onto that seat, the winner jumps to centre stage and the crowd reacts.

The wheel never decides anything. It only lands where the chain already put the winner.

Players can leave a room that has not filled, retry a draw after an hour, and refund a room whose draw Chainlink never answered after a day. A payout the winner's wallet refuses is kept as a credit they can claim later.

## How it fits together

- **Contract** holds the bets, asks Chainlink VRF for randomness and pays the winner. The frontend sends `join`, `leave`, `refund`, `claim` and `setNickname`, and reads `credits` to show anything waiting to be claimed.
- **Backend** indexes contract events into Postgres and pushes room snapshots over Socket.IO, so the lobby and the arena update without anyone refreshing or polling the chain.
- **Frontend** (this repo) renders the arcade: the scene and cabinet in `src/scene`, the screens, arena, panels and sound in `src/arcade`. The game flow always runs inside the cabinet screen. Side actions like the leaderboard, history, nickname and FAQ open as a modal on desktop and inside the cabinet on phones.

## Stack

Vite, React 19, TypeScript, Tailwind CSS 4, Motion, wagmi and viem, Reown AppKit for wallet, email and social login, TanStack Query, Socket.IO. Sound effects are synthesised with the Web Audio API.

## Running locally

```bash
cp .env.example .env    # set VITE_REOWN_PROJECT_ID
npm install
npm run dev
```

`VITE_API_URL` defaults to the deployed API, which already allows `http://localhost:5173`. To run against a local backend instead, set it to `http://localhost:3002`.

You'll need Sepolia ETH to play. The [PoW faucet](https://sepolia-faucet.pk910.de) works without a mainnet balance.

## Art

All the art was made for this project: the city, crowd, cabinet, wheel, podiums, TV head and the ten fighters. `scripts/art.mjs` turns the raw images into game-ready files. It cuts out backgrounds, slices sprite strips, measures the screen, button holes and pivots into `src/assets/scene/manifest.json`, and shrinks each file to the size it is actually drawn at. The layout reads positions from the manifest, so regenerating a piece of art does not mean touching code.

```bash
node scripts/art.mjs path/to/raw-art
```
