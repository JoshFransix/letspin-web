import { motion } from 'motion/react'
import { Link } from 'react-router'
import { RecentResults } from '../components/RecentResults'
import { RoomCard } from '../components/RoomCard'
import { Sprite } from '../components/ui/Sprite'
import { Wheel } from '../components/Wheel'
import { CHARACTERS } from '../game/characters'
import { isStalled, roomLabel } from '../game/rooms'
import { useLobby } from '../hooks/queries'

export function LobbyPage() {
  const { data: lobby, isPending, isError } = useLobby()
  const spinning = lobby?.spinning.filter((room) => !isStalled(room)) ?? []

  return (
    <div className="space-y-14">
      <section className="relative pt-4 text-center sm:pt-10">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display mx-auto max-w-3xl text-[2.6rem] leading-[1.02] font-bold tracking-tight sm:text-7xl"
        >
          Pick a room. Pick a fighter. <span className="text-brand">Spin.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-muted mx-auto mt-5 max-w-xl text-balance sm:text-lg"
        >
          Every round is settled on Sepolia with Chainlink VRF, so nobody, us included, can pick the winner. Winner takes 90% of the pot.
        </motion.p>

        <div className="mx-auto mt-10 flex max-w-3xl items-end justify-center gap-2 overflow-hidden sm:gap-5">
          {CHARACTERS.map((character, i) => (
            <motion.div
              key={character.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: [0, -6, 0] }}
              transition={{
                opacity: { delay: 0.25 + i * 0.05 },
                y: { delay: 0.25 + i * 0.05, duration: 2.4, repeat: Infinity, repeatDelay: i * 0.2, ease: 'easeInOut' },
              }}
              className={i > 5 ? 'hidden sm:block' : ''}
            >
              <Sprite strip={character.idle} scale={2} fps={6 + (i % 3)} />
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Rooms</h2>
          <p className="text-muted text-sm">Waiting alone? A house player sits down after 20 seconds.</p>
        </div>
        {isError ? (
          <p className="glass text-muted rounded-3xl p-6 text-sm">Couldn't reach the game server. Retrying in the background.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {isPending
              ? Array.from({ length: 4 }, (_, i) => <div key={i} className="glass h-72 animate-pulse rounded-3xl" />)
              : lobby.slots.map((slot) => <RoomCard key={slot.size} slot={slot} />)}
          </div>
        )}
      </section>

      {spinning.length > 0 && (
        <section>
          <h2 className="font-display mb-5 text-2xl font-semibold tracking-tight">Spinning now</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {spinning.map((room) => (
              <Link key={room.id} to={`/rooms/${room.id}`} className="glass w-44 shrink-0 rounded-3xl p-4 transition hover:bg-white/[0.06]">
                <Wheel size={room.size} players={room.players} phase="spinning" winnerSeat={null} />
                <p className="mt-3 text-center text-sm">{roomLabel(room.size)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <h2 className="font-display text-2xl font-semibold tracking-tight">How a round works</h2>
          <ol className="mt-5 space-y-4">
            {[
              ['Take a seat', 'Choose a room size and a character, then place the bet. The first bet opens a fresh room.'],
              ['The room fills', 'Once every seat is taken the contract locks the pot and asks Chainlink VRF for a random number.'],
              ['The wheel lands', 'The random number picks the winner on-chain and the payout goes straight to their wallet.'],
            ].map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-sm">
                  {i + 1}
                </span>
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="text-muted mt-1 text-sm leading-relaxed">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="font-display mb-5 text-2xl font-semibold tracking-tight">Latest winners</h2>
          <RecentResults />
        </div>
      </section>
    </div>
  )
}
