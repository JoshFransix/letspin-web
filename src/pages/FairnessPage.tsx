import { env } from '../lib/env'
import { etherscan } from '../lib/format'

const STEPS = [
  {
    title: 'Bets go straight to the contract',
    body: 'Your bet is a transaction to the game contract. The pot sits there, not with us, until the round settles.',
  },
  {
    title: 'A full room asks Chainlink for randomness',
    body: 'When the last seat fills, the contract requests a random number from Chainlink VRF. The request is public and you can see it on Etherscan for every room.',
  },
  {
    title: 'The number comes with a proof',
    body: 'VRF returns the number together with a cryptographic proof, and the coordinator contract checks that proof before the game ever sees it. Nobody, including the operator, can predict or swap it.',
  },
  {
    title: 'The contract picks and pays',
    body: 'The winning seat is the random number modulo the number of players. The same transaction sends 90% of the pot to the winner and keeps 10% as the house fee. If the winning wallet refuses the ETH, it waits in the contract for them to claim.',
  },
  {
    title: 'Your stake can always come back out',
    body: "Until a room fills you can leave it and take your bet back. If Chainlink never answers a draw, anyone can refund the whole room after 24 hours. The operator can ask Chainlink again, but can't use that to push the refund deadline back, and pausing the game never blocks leaving, refunds or claims.",
  },
]

export function FairnessPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">How it stays fair</h1>
      <p className="text-muted mt-4 text-lg">
        Let'spin can't choose who wins. Everything that decides a round happens on-chain, and every room links to the transactions that
        prove it.
      </p>

      <ol className="mt-10 space-y-3">
        {STEPS.map((step, i) => (
          <li key={step.title} className="glass flex gap-5 rounded-3xl p-5 sm:p-6">
            <span className="font-display text-brand text-3xl font-bold">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h2 className="font-medium">{step.title}</h2>
              <p className="text-muted mt-1.5 text-sm leading-relaxed">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="glass mt-10 rounded-3xl p-6">
        <h2 className="font-medium">About the house players</h2>
        <p className="text-muted mt-2 text-sm leading-relaxed">
          So nobody waits forever, a small pool of house wallets fills the open seats once a player has been waiting about 20 seconds. They
          bet the same amount, go through the same VRF draw and are labelled on every seat. They never open rooms on their own and they're
          left off the leaderboard.
        </p>
        <a
          href={etherscan.address(env.contractAddress)}
          target="_blank"
          rel="noreferrer"
          className="text-cyan mt-5 inline-block font-mono text-sm hover:underline"
        >
          View the contract on Etherscan
        </a>
      </div>
    </div>
  )
}
