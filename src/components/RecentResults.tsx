import { motion } from 'motion/react'
import { Link } from 'react-router'
import { roomLabel } from '../game/rooms'
import { useRecent } from '../hooks/queries'
import { displayName, eth, timeAgo } from '../lib/format'
import { Avatar } from './ui/Avatar'

export function RecentResults() {
  const { data: rooms, isPending } = useRecent()

  if (isPending) return <div className="glass h-64 animate-pulse rounded-3xl" />
  if (!rooms?.length) {
    return <p className="glass text-muted rounded-3xl p-6 text-sm">No finished games yet. Be the first name on this list.</p>
  }

  return (
    <ul className="glass divide-line divide-y overflow-hidden rounded-3xl">
      {rooms.map((room, i) => {
        const winner = room.players.find((player) => player.isWinner)
        return (
          <motion.li key={room.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}>
            <Link to={`/rooms/${room.id}`} className="flex items-center gap-3 px-4 py-3 transition hover:bg-white/[0.03] sm:px-5">
              {winner && <Avatar characterId={winner.character} size={36} />}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm">
                  <span className="font-medium">{winner ? displayName(winner.nickname, winner.address) : 'Unknown'}</span>
                  {winner?.isHouse && (
                    <span className="text-muted ml-2 rounded bg-white/[0.08] px-1.5 py-0.5 text-[10px] uppercase">house</span>
                  )}
                </p>
                <p className="text-muted text-xs">
                  {roomLabel(room.size)} · {room.completedAt ? timeAgo(room.completedAt) : ''}
                </p>
              </div>
              <span className="tabular text-mint font-mono text-sm">+{eth(room.payout ?? '0')}</span>
            </Link>
          </motion.li>
        )
      })}
    </ul>
  )
}
