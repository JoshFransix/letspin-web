import { motion } from 'motion/react'
import { useAccount } from 'wagmi'
import { useLeaderboard } from '../../hooks/queries'
import { displayName, eth } from '../../lib/format'
import { PanelLayout, usePanels } from '../panel'

const MEDALS = ['#ffb020', '#f4f0ff', '#ff7a5c']

export function Leaderboard() {
  const { data: players, isPending, isError } = useLeaderboard()
  const { address } = useAccount()
  const { openPanel } = usePanels()
  const me = address?.toLowerCase()

  return (
    <PanelLayout title="Leaderboard">
      <p className="text-mint/70 mb-3 text-[12px] uppercase">Ranked by winnings. House players don't count.</p>
      <div className="text-mint/60 grid grid-cols-[2rem_minmax(0,1fr)_2.5rem_5rem] gap-2 px-2 pb-1 text-[11px] uppercase">
        <span>#</span>
        <span>Player</span>
        <span className="text-right">Won</span>
        <span className="text-right">ETH</span>
      </div>
      {isError ? (
        <p className="text-pink p-2 text-[12px] uppercase">Can't load the leaderboard right now</p>
      ) : isPending ? (
        <div className="bg-mint/10 h-48 animate-pulse" />
      ) : !players.length ? (
        <p className="text-mint/80 border-mint/40 border-2 p-3 text-center text-[13px] uppercase">
          Nobody has won yet. First place is open.
        </p>
      ) : (
        <ol className="space-y-1">
          {players.map((player, i) => (
            <motion.li
              key={player.address}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: Math.min(i, 12) * 0.03 }}
            >
              <button
                type="button"
                onClick={() => openPanel(`/players/${player.address}`)}
                className={`grid w-full grid-cols-[2rem_minmax(0,1fr)_2.5rem_5rem] items-center gap-2 border-2 px-2 py-1.5 text-left text-[13px] uppercase transition-colors ${
                  player.address === me ? 'border-pink bg-pink/15' : 'border-mint/40 hover:border-mint bg-black/40 hover:bg-[#0b3d24]'
                }`}
              >
                <span className="font-bold" style={{ color: MEDALS[i] ?? 'var(--color-mint)' }}>
                  {i + 1}
                </span>
                <span className="truncate text-white">{displayName(player.nickname, player.address)}</span>
                <span className="text-mint text-right">{player.gamesWon}</span>
                <span className="text-amber text-right">{eth(player.winnings, 3)}</span>
              </button>
            </motion.li>
          ))}
        </ol>
      )}
    </PanelLayout>
  )
}
