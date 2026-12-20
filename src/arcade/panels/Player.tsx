import { useNavigate, useParams } from 'react-router'
import { isAddress } from 'viem'
import { useAccount } from 'wagmi'
import { usePlayer } from '../../hooks/queries'
import { ApiError } from '../../lib/api'
import { displayName, eth, etherscan, shortAddress, timeAgo } from '../../lib/format'
import { PanelLayout } from '../panel'
import { PixelButton } from '../ui'

export function Player() {
  const { address = '' } = useParams()
  const { address: connected } = useAccount()
  const navigate = useNavigate()
  const valid = isAddress(address)
  const { data, isPending, error } = usePlayer(valid ? address : undefined)
  const isMe = connected?.toLowerCase() === address.toLowerCase()
  const title = isMe ? 'My games' : 'Player'

  if (!valid) return <Empty title={title} text="That isn't a wallet address" />
  if (error instanceof ApiError && error.status === 404) {
    return (
      <Empty title={title} text={isMe ? "You haven't played yet" : `No games for ${shortAddress(address)}`}>
        {isMe && (
          <PixelButton tone="solid" className="mt-4" onClick={() => navigate('/play')}>
            Find a room
          </PixelButton>
        )}
      </Empty>
    )
  }
  if (isPending || !data) {
    return (
      <PanelLayout title={title}>
        <div className="bg-mint/10 h-48 animate-pulse" />
      </PanelLayout>
    )
  }

  const { user, games } = data
  const winRate = user.gamesPlayed ? Math.round((user.gamesWon / user.gamesPlayed) * 100) : 0
  const net = BigInt(user.winnings) - BigInt(user.wagered)
  const stats = [
    ['Played', String(user.gamesPlayed)],
    ['Won', `${user.gamesWon} (${winRate}%)`],
    ['Winnings', `${eth(user.winnings, 3)}`],
    ['Net', `${net >= 0n ? '+' : '-'}${eth(net < 0n ? -net : net, 3)}`],
  ]

  return (
    <PanelLayout title={title}>
      <p className="text-center text-[16px] font-bold text-white uppercase">{displayName(user.nickname, user.address)}</p>
      <a
        href={etherscan.address(user.address)}
        target="_blank"
        rel="noreferrer"
        className="text-cyan block text-center text-[11px] uppercase hover:underline"
      >
        {shortAddress(user.address)}
        {user.isHouse && ' · house player'}
      </a>

      <dl className="mt-3 grid grid-cols-2 gap-1.5">
        {stats.map(([label, value]) => (
          <div key={label} className="border-mint/50 border-2 bg-black/40 px-2 py-1.5 text-center">
            <dt className="text-mint/60 text-[11px] uppercase">{label}</dt>
            <dd className={`text-[15px] font-bold ${label === 'Net' ? (net >= 0n ? 'text-mint' : 'text-pink') : 'text-white'}`}>{value}</dd>
          </div>
        ))}
      </dl>

      <p className="text-mint/70 mt-4 mb-1.5 text-[12px] uppercase">Recent games</p>
      <ul className="space-y-1">
        {games.map((room) => {
          const seat = room.players.find((player) => player.address === user.address.toLowerCase())
          const won = room.winner === user.address.toLowerCase()
          const outcome =
            room.phase === 'refunded'
              ? ['Refunded', 'text-mint/50']
              : room.phase !== 'settled'
                ? [room.phase, 'text-amber']
                : won
                  ? [`+${eth(room.payout ?? '0', 3)}`, 'text-mint']
                  : [`-${eth(room.betAmount, 3)}`, 'text-pink']
          return (
            <li key={room.id}>
              <button
                type="button"
                onClick={() => navigate(`/rooms/${room.id}`)}
                className="border-mint/40 hover:border-mint flex w-full items-center gap-2 border-2 bg-black/40 px-2 py-1.5 text-left text-[12px] uppercase transition-colors hover:bg-[#0b3d24]"
              >
                <span className="flex-1 text-white">
                  {room.size}P room #{room.id}
                </span>
                <span className="text-mint/50 text-[11px]">{seat ? timeAgo(seat.joinedAt) : ''}</span>
                <span className={`w-20 text-right font-bold ${outcome[1]}`}>{outcome[0]}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </PanelLayout>
  )
}

function Empty({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <PanelLayout title={title}>
      <div className="flex flex-col items-center py-8 text-center">
        <p className="text-[14px] text-white uppercase">{text}</p>
        {children}
      </div>
    </PanelLayout>
  )
}
