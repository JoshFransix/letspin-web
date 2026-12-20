import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { env } from '../../lib/env'
import { etherscan } from '../../lib/format'
import { sfx } from '../fx'
import { PanelLayout } from '../panel'

const QUESTIONS: [string, string][] = [
  [
    "What is Let'spin?",
    'A multiplayer wheel game on the Sepolia testnet. Pick a room of 2, 3, 5 or 10 players, everyone bets the same amount, and when the last seat fills one player takes 90% of the pot.',
  ],
  [
    'Is this real money?',
    'No. It runs on Sepolia, where ETH is free test currency. Grab some from a faucet such as Google Cloud Web3 or the pk910 PoW faucet.',
  ],
  [
    'Who picks the winner?',
    'Nobody, us included. When a room fills, the contract asks Chainlink VRF for a random number. It arrives with a cryptographic proof that is checked on-chain, and the winning seat is that number modulo the player count.',
  ],
  [
    'Where does my bet go?',
    'Straight into the game contract. The pot sits there until the round settles, and the same transaction that picks the winner pays them.',
  ],
  ['What is the fee?', '10% of each pot stays with the house. The winner gets the other 90%.'],
  [
    'Who are the house players?',
    'So nobody waits forever, house wallets fill open seats after a player has waited about 20 seconds. They bet the same amount, go through the same draw, are labelled on every seat and are left off the leaderboard.',
  ],
  ['Can I leave a room?', 'Yes. Until the room fills you can leave and get your whole bet back.'],
  [
    'What if the draw never finishes?',
    "If Chainlink hasn't answered after 24 hours, anyone can refund the room and every player gets their bet back. Pausing the game never blocks leaving, refunds or claims.",
  ],
  [
    'What does Claim mean?',
    "If your wallet can't accept a payout or refund automatically, the ETH waits in the contract under your address. A Claim button appears at the top of the screen until you collect it.",
  ],
  ['What is a nickname?', 'A name of up to 20 characters saved on-chain and shown on your podium in every room you join after setting it.'],
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <PanelLayout title="FAQ">
      <ul className="space-y-1.5">
        {QUESTIONS.map(([question, answer], i) => (
          <li key={question} className={`border-2 ${open === i ? 'border-mint bg-[#0b3d24]/60' : 'border-mint/40 bg-black/40'}`}>
            <button
              type="button"
              aria-expanded={open === i}
              onClick={() => {
                sfx.move()
                setOpen(open === i ? null : i)
              }}
              className="text-mint flex w-full items-center gap-2 px-2.5 py-2 text-left text-[13px] font-bold uppercase hover:text-white"
            >
              <span className="flex-1">{question}</span>
              <span className="text-[15px]">{open === i ? '-' : '+'}</span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.p
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden px-2.5 text-[12px] leading-relaxed text-white/85"
                >
                  <span className="block pb-2.5">{answer}</span>
                </motion.p>
              )}
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <a
        href={etherscan.address(env.contractAddress)}
        target="_blank"
        rel="noreferrer"
        className="text-cyan mt-4 block text-center text-[12px] uppercase hover:underline"
      >
        View the contract on Etherscan
      </a>
    </PanelLayout>
  )
}
