import { motion } from 'motion/react'
import { useEffect, useRef } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useAccount } from 'wagmi'
import { isSlow, isStalled, refundOpensAt } from '../../game/rooms'
import { useRoom } from '../../hooks/queries'
import { useLeaveRoom, useRefundRoom } from '../../hooks/useRoomActions'
import type { Room } from '../../lib/api'
import { displayName, eth, etherscan, timeAgo } from '../../lib/format'
import { art } from '../../scene/art'
import { crowd, sfx } from '../fx'
import { fighter } from '../roster'
import { Blink, PixelButton, ScreenTitle, Segments } from '../ui'

export function RoomScreen() {
  const { id = '' } = useParams()
  const { data: room, isPending, isError } = useRoom(id)

  if (isPending) {
    return (
      <Centered>
        <SpinningWheel speed={6} />
        <p className="mt-4 text-[15px] text-white uppercase">
          Finding room #{id}
          <Blink>...</Blink>
        </p>
        <p className="text-mint/70 mt-1 text-[12px] uppercase">New seats take a few seconds to show up</p>
      </Centered>
    )
  }

  if (isError) {
    return (
      <Centered>
        <p className="text-[15px] font-bold text-white uppercase">Room #{id} isn't here</p>
        <p className="text-mint/70 mt-2 text-[12px] uppercase">It may not exist yet, or the indexer is catching up</p>
        <BackToRooms />
      </Centered>
    )
  }

  return <RoomState key={room.id} room={room} />
}

function RoomState({ room }: { room: Room }) {
  const { address } = useAccount()
  const me = address?.toLowerCase()
  const seated = room.players.some((player) => player.address === me)
  useRoomReactions(room, me)

  if (room.phase === 'waiting') return <Waiting room={room} seated={seated} />
  if (room.phase === 'refunded') return <Refunded room={room} />
  if (room.phase === 'settled') return <Result room={room} me={me} />
  return isStalled(room) ? <Stalled room={room} /> : <Drawing room={room} />
}

function Waiting({ room, seated }: { room: Room; seated: boolean }) {
  const navigate = useNavigate()
  const leave = useLeaveRoom()

  return (
    <div className="flex h-full flex-col">
      <ScreenTitle kicker={`Room #${room.id} · ${eth(room.betAmount)} ETH`}>{room.size} players</ScreenTitle>

      <div className="flex flex-1 flex-col items-center justify-center">
        <SpinningWheel speed={14} />
        <ul className="mt-3 grid w-full grid-cols-2 gap-x-3 gap-y-0.5 px-1 text-[12px] uppercase">
          {Array.from({ length: room.size }, (_, seat) => {
            const player = room.players.find((candidate) => candidate.seat === seat)
            return (
              <motion.li
                key={seat}
                initial={false}
                animate={{ opacity: player ? 1 : 0.35 }}
                className={`truncate ${player?.address === undefined ? 'text-mint/60' : 'text-mint'}`}
              >
                {seat + 1}. {player ? displayName(player.nickname, player.address) : 'open seat'}
              </motion.li>
            )
          })}
        </ul>
      </div>

      <p className="mb-1.5 text-center text-[14px] text-white uppercase">
        Room getting full
        <Blink>...</Blink>
      </p>
      <Segments filled={room.playerCount} total={room.size} />
      <p className="text-mint/60 mt-1.5 text-center text-[11px] leading-snug uppercase">
        {seated ? 'House players fill empty seats after about 20 seconds' : 'Spins the moment the last seat fills'}
      </p>

      <div className="mt-2">
        {seated ? (
          <PixelButton tone="danger" className="w-full" disabled={leave.busy} onClick={() => void leave.execute(room.id)}>
            {leave.status === 'signing'
              ? 'Confirm in wallet'
              : leave.status === 'confirming'
                ? 'Leaving'
                : `Leave, get ${eth(room.betAmount)} back`}
          </PixelButton>
        ) : (
          <PixelButton tone="solid" className="w-full" onClick={() => navigate(`/play/${room.size}`)}>
            Take a seat
          </PixelButton>
        )}
        {leave.error && <p className="text-pink mt-1 text-center text-[12px]">{leave.error}</p>}
      </div>
    </div>
  )
}

function Drawing({ room }: { room: Room }) {
  const opensAt = refundOpensAt(room)
  return (
    <Centered>
      <ScreenTitle kicker={`Room #${room.id}`}>Drawing a winner</ScreenTitle>
      <div className="my-5">
        <SpinningWheel speed={1.2} />
      </div>
      <p className="text-mint/80 px-2 text-[12px] leading-snug uppercase">
        {isSlow(room) && opensAt
          ? `Taking longer than usual. If Chainlink never answers, refunds open ${timeAgo(new Date(opensAt).toISOString())}`
          : 'Pot locked. Chainlink VRF is picking the winner'}
      </p>
      {room.vrfRequestTx && <TxLink hash={room.vrfRequestTx}>Randomness request</TxLink>}
    </Centered>
  )
}

function Stalled({ room }: { room: Room }) {
  const refund = useRefundRoom()
  return (
    <Centered>
      <ScreenTitle kicker={`Room #${room.id}`}>Draw never finished</ScreenTitle>
      <p className="text-mint/80 mt-3 px-2 text-[12px] leading-snug uppercase">
        Chainlink never sent the random number. Anyone can close the room now and every player gets {eth(room.betAmount)} ETH back.
      </p>
      <PixelButton tone="solid" className="mt-5 w-full" disabled={refund.busy} onClick={() => void refund.execute(room.id)}>
        {refund.status === 'signing' ? 'Confirm in wallet' : refund.status === 'confirming' ? 'Refunding' : 'Refund everyone'}
      </PixelButton>
      {refund.error && <p className="text-pink mt-1 text-[12px]">{refund.error}</p>}
    </Centered>
  )
}

function Refunded({ room }: { room: Room }) {
  return (
    <Centered>
      <ScreenTitle kicker={`Room #${room.id}`}>Draw refunded</ScreenTitle>
      <p className="text-mint/80 mt-3 px-2 text-[12px] leading-snug uppercase">
        All {room.playerCount} players got their {eth(room.betAmount)} ETH back. Nobody won or lost.
      </p>
      <PlayAgain size={room.size} className="mt-5" />
      {room.completedTx && <TxLink hash={room.completedTx}>Refund transaction</TxLink>}
    </Centered>
  )
}

function Result({ room, me }: { room: Room; me?: string }) {
  const winner = room.players.find((player) => player.isWinner)
  const mine = winner?.address === me
  return (
    <Centered>
      <ScreenTitle kicker={`Room #${room.id}`}>{mine ? "It's you!" : 'Winner'}</ScreenTitle>
      {winner && (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 14 }}
        >
          <p className="mt-4 text-[20px] font-bold uppercase" style={{ color: fighter(winner.character).color }}>
            {displayName(winner.nickname, winner.address)}
          </p>
          <p className="text-mint/70 text-[12px] uppercase">with {fighter(winner.character).name}</p>
          <p className="text-amber mt-3 text-[18px] font-bold">+{eth(room.payout ?? '0')} ETH</p>
        </motion.div>
      )}
      <PlayAgain size={room.size} className="mt-6" label={mine ? 'Go again' : 'Play again'} />
      {room.completedTx && <TxLink hash={room.completedTx}>Payout transaction</TxLink>}
    </Centered>
  )
}

function SpinningWheel({ speed }: { speed: number }) {
  return (
    <div className="relative size-[110px]">
      <motion.img
        src={art.wheel}
        alt=""
        className="pixelated size-full"
        animate={{ rotate: 360 }}
        transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
      />
    </div>
  )
}

function TxLink({ hash, children }: { hash: string; children: string }) {
  return (
    <a
      href={etherscan.tx(hash)}
      target="_blank"
      rel="noreferrer"
      className="text-cyan mt-3 text-[12px] uppercase underline-offset-2 hover:underline"
    >
      {children}
    </a>
  )
}

function Centered({ children }: { children: React.ReactNode }) {
  return <div className="flex h-full flex-col items-center justify-center text-center">{children}</div>
}

function BackToRooms() {
  const navigate = useNavigate()
  return (
    <PixelButton className="mt-5" onClick={() => navigate('/play')}>
      Back to rooms
    </PixelButton>
  )
}

function PlayAgain({ size, className, label = 'Play again' }: { size: number; className: string; label?: string }) {
  const navigate = useNavigate()
  return (
    <PixelButton tone="solid" size="lg" className={`w-full ${className}`} onClick={() => navigate(`/play/${size}`)}>
      {label}
    </PixelButton>
  )
}

// The crowd and sound react to what the indexer reports; the first render only records the starting state.
function useRoomReactions(room: Room, me?: string) {
  const previous = useRef({ phase: room.phase, count: room.playerCount })

  useEffect(() => {
    const before = previous.current
    previous.current = { phase: room.phase, count: room.playerCount }

    if (room.phase === 'waiting' && room.playerCount > before.count) {
      sfx.join()
      crowd.react('hype')
    }
    if (room.phase === 'waiting' && room.playerCount < before.count) sfx.leave()
    if (before.phase === room.phase) return

    if (room.phase === 'spinning') {
      sfx.start()
      crowd.react('hype')
    }
    if (room.phase === 'settled') {
      if (room.winner === me) sfx.win()
      else sfx.lose()
      crowd.react('cheer')
    }
    if (room.phase === 'refunded') crowd.react('groan')
  }, [room.phase, room.playerCount, room.winner, me])
}
