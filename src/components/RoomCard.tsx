import { AnimatePresence, motion } from 'motion/react'
import { useState, type PointerEvent } from 'react'
import { Link } from 'react-router'
import { useAccount } from 'wagmi'
import { payoutFor, roomLabel } from '../game/rooms'
import type { LobbySlot } from '../lib/api'
import { eth } from '../lib/format'
import { JoinDialog } from './JoinDialog'
import { Avatar } from './ui/Avatar'
import { Button } from './ui/Button'

const seatSize = (size: number) => (size >= 10 ? 25 : size >= 5 ? 30 : 40)

export function RoomCard({ slot }: { slot: LobbySlot }) {
  const { address } = useAccount()
  const [joining, setJoining] = useState(false)
  const { room, size, betAmount } = slot
  const players = room?.players ?? []
  const seated = address ? players.some((player) => player.address === address.toLowerCase()) : false

  function trackPointer(event: PointerEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--y', `${event.clientY - rect.top}px`)
  }

  return (
    <motion.article
      layout
      onPointerMove={trackPointer}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 26 }}
      className="glass group relative flex flex-col overflow-hidden rounded-3xl p-5"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [background:radial-gradient(320px_circle_at_var(--x)_var(--y),rgb(255_79_216/0.12),transparent_70%)] group-hover:opacity-100" />

      <header className="relative flex items-start justify-between gap-3">
        <div>
          <p className="text-muted text-xs tracking-wider uppercase">{size} seats</p>
          <h3 className="font-display mt-1 text-xl font-semibold tracking-tight">{roomLabel(size)}</h3>
        </div>
        <span className="tabular rounded-full bg-white/[0.06] px-2.5 py-1 font-mono text-xs">{eth(betAmount)} ETH</span>
      </header>

      <div className="relative mt-6 flex min-h-12 flex-wrap items-center gap-1">
        <AnimatePresence initial={false}>
          {Array.from({ length: size }, (_, seat) => {
            const player = players.find((candidate) => candidate.seat === seat)
            return player ? (
              <motion.span
                key={`p-${player.address}`}
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 520, damping: 18 }}
              >
                <Avatar characterId={player.character} size={seatSize(size)} />
              </motion.span>
            ) : (
              <span
                key={`e-${seat}`}
                className="rounded-xl border border-dashed border-white/15"
                style={{ width: seatSize(size), height: seatSize(size) }}
              />
            )
          })}
        </AnimatePresence>
      </div>

      <p className="text-muted relative mt-3 mb-6 text-sm">
        {room ? (
          <>
            <span className="text-white">{room.playerCount}</span> of {size} seated
          </>
        ) : (
          'Empty. Your bet opens it.'
        )}
      </p>

      <footer className="border-line relative mt-auto flex items-end justify-between gap-3 border-t pt-4">
        <div>
          <p className="text-muted text-[11px] tracking-wider uppercase">Winner takes</p>
          <p className="tabular font-mono text-lg">
            {eth(payoutFor(betAmount, size))} <span className="text-muted text-sm">ETH</span>
          </p>
        </div>
        {seated && room ? (
          <Link to={`/rooms/${room.id}`}>
            <Button variant="glass" size="sm">
              You're in, watch
            </Button>
          </Link>
        ) : (
          <Button size="sm" onClick={() => setJoining(true)}>
            Join
          </Button>
        )}
      </footer>

      {joining && (
        <JoinDialog
          open
          onClose={() => setJoining(false)}
          size={size}
          betAmount={betAmount}
          taken={players.map((player) => player.character)}
        />
      )}
    </motion.article>
  )
}
