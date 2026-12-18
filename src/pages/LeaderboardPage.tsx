import { motion } from 'motion/react'
import { Link } from 'react-router'
import { useAccount } from 'wagmi'
import { useLeaderboard } from '../hooks/queries'
import { displayName, eth } from '../lib/format'

const MEDALS = ['#ffd23f', '#d6dcf0', '#e0915a']

export function LeaderboardPage() {
  const { data: players, isPending } = useLeaderboard()
  const { address } = useAccount()
  const me = address?.toLowerCase()

  return (
    <div>
      <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">Leaderboard</h1>
      <p className="text-muted mt-3">Ranked by total winnings. House players don't count.</p>

      <div className="glass mt-8 overflow-hidden rounded-3xl">
        <div className="border-line text-muted grid grid-cols-[2.5rem_minmax(0,1fr)_4.5rem_6.5rem] gap-3 border-b px-4 py-3 text-[11px] tracking-wider uppercase sm:grid-cols-[3rem_minmax(0,1fr)_5rem_5rem_8rem] sm:px-6">
          <span>#</span>
          <span>Player</span>
          <span className="hidden text-right sm:block">Played</span>
          <span className="text-right">Won</span>
          <span className="text-right">Winnings</span>
        </div>
        {isPending ? (
          <div className="h-80 animate-pulse" />
        ) : !players?.length ? (
          <p className="text-muted p-6 text-sm">Nobody has won yet. The first spot is open.</p>
        ) : (
          <ol>
            {players.map((player, i) => (
              <motion.li
                key={player.address}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i, 12) * 0.03 }}
                className={player.address === me ? 'bg-pink/[0.07]' : ''}
              >
                <Link
                  to={`/players/${player.address}`}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)_4.5rem_6.5rem] items-center gap-3 px-4 py-3.5 transition hover:bg-white/[0.03] sm:grid-cols-[3rem_minmax(0,1fr)_5rem_5rem_8rem] sm:px-6"
                >
                  <span className="font-display tabular text-lg font-bold" style={{ color: MEDALS[i] }}>
                    {i + 1}
                  </span>
                  <span className="truncate text-sm font-medium">
                    {displayName(player.nickname, player.address)}
                    {player.address === me && <span className="text-pink ml-2 text-xs">you</span>}
                  </span>
                  <span className="tabular text-muted hidden text-right font-mono text-sm sm:block">{player.gamesPlayed}</span>
                  <span className="tabular text-right font-mono text-sm">{player.gamesWon}</span>
                  <span className="tabular text-mint text-right font-mono text-sm">{eth(player.winnings)}</span>
                </Link>
              </motion.li>
            ))}
          </ol>
        )}
      </div>
    </div>
  )
}
