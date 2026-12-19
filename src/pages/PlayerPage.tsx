import { Link, useParams } from 'react-router'
import { isAddress } from 'viem'
import { useAccount } from 'wagmi'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { roomLabel } from '../game/rooms'
import { usePlayer } from '../hooks/queries'
import { ApiError } from '../lib/api'
import { displayName, eth, etherscan, shortAddress, timeAgo } from '../lib/format'

export function PlayerPage() {
  const { address = '' } = useParams()
  const { address: connected } = useAccount()
  const valid = isAddress(address)
  const { data, isPending, error } = usePlayer(valid ? address : undefined)
  const isMe = connected?.toLowerCase() === address.toLowerCase()

  if (!valid) return <Empty title="That isn't a wallet address" />
  if (error instanceof ApiError && error.status === 404) {
    return <Empty title={isMe ? "You haven't played yet" : 'No games for this wallet'} subtitle={shortAddress(address)} cta={isMe} />
  }
  if (isPending || !data) return <div className="glass h-96 animate-pulse rounded-3xl" />

  const { user, games } = data
  const winRate = user.gamesPlayed ? Math.round((user.gamesWon / user.gamesPlayed) * 100) : 0
  const net = BigInt(user.winnings) - BigInt(user.wagered)

  return (
    <div>
      <p className="text-muted font-mono text-xs">
        <a href={etherscan.address(user.address)} target="_blank" rel="noreferrer" className="hover:text-white">
          {user.address}
        </a>
      </p>
      <h1 className="font-display mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
        {displayName(user.nickname, user.address)}
        {user.isHouse && <span className="text-muted ml-3 align-middle text-base">house player</span>}
      </h1>

      <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ['Played', String(user.gamesPlayed)],
          ['Won', `${user.gamesWon} (${winRate}%)`],
          ['Winnings', `${eth(user.winnings)} ETH`],
          ['Net', `${net >= 0n ? '+' : '-'}${eth(net < 0n ? -net : net)} ETH`],
        ].map(([label, value]) => (
          <div key={label} className="glass rounded-3xl p-5">
            <dt className="text-muted text-[11px] tracking-wider uppercase">{label}</dt>
            <dd className={`tabular mt-2 font-mono text-xl ${label === 'Net' ? (net >= 0n ? 'text-mint' : 'text-[#ff8a8a]') : ''}`}>
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="font-display mt-12 mb-4 text-2xl font-semibold tracking-tight">Recent games</h2>
      <ul className="glass divide-line divide-y overflow-hidden rounded-3xl">
        {games.map((room) => {
          const seat = room.players.find((player) => player.address === user.address.toLowerCase())
          const won = room.winner === user.address.toLowerCase()
          return (
            <li key={room.id}>
              <Link to={`/rooms/${room.id}`} className="flex items-center gap-3 px-5 py-3.5 transition hover:bg-white/[0.03]">
                {seat && <Avatar characterId={seat.character} size={34} />}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">
                    {roomLabel(room.size)} <span className="text-muted font-mono text-xs">#{room.id}</span>
                  </p>
                  <p className="text-muted text-xs">{seat ? timeAgo(seat.joinedAt) : ''}</p>
                </div>
                <span
                  className={`tabular font-mono text-sm ${room.phase === 'refunded' ? 'text-muted' : room.phase !== 'settled' ? 'text-amber' : won ? 'text-mint' : 'text-muted'}`}
                >
                  {room.phase !== 'settled' ? room.phase : won ? `+${eth(room.payout ?? '0')}` : `-${eth(room.betAmount)}`}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Empty({ title, subtitle, cta = false }: { title: string; subtitle?: string; cta?: boolean }) {
  return (
    <div className="py-24 text-center">
      <p className="font-display text-2xl font-semibold">{title}</p>
      {subtitle && <p className="text-muted mt-2 font-mono text-sm">{subtitle}</p>}
      {cta && (
        <Link to="/" className="mt-6 inline-block">
          <Button>Find a room</Button>
        </Link>
      )}
    </div>
  )
}
