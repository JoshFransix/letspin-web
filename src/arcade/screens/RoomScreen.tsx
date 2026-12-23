import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useAccount } from 'wagmi'
import { isSlow, isStalled, refundOpensAt } from '../../game/rooms'
import { useRoom } from '../../hooks/queries'
import { useLeaveRoom, useRefundRoom } from '../../hooks/useRoomActions'
import type { Room } from '../../lib/api'
import { displayName, eth, etherscan, timeAgo } from '../../lib/format'
import { art, preload } from '../../scene/art'
import { Arena } from '../Arena'
import { crowd, sfx } from '../fx'
import { fighter } from '../roster'
import { Blink, PixelButton, Segments } from '../ui'

export function RoomScreen() {
  const { id = '' } = useParams()
  const { data: room, isPending, isError } = useRoom(id)

  if (isPending) {
    return (
      <Centered>
        <motion.img
          src={art.wheel}
          alt=""
          className="pixelated size-[110px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
        />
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
  const [revealed, setRevealed] = useState(false)
  useRoomReactions(room)

  useEffect(() => {
    preload(room.players.flatMap(({ character }) => [fighter(character).win.src, fighter(character).avatar]))
  }, [room.players])

  const stalled = room.phase === 'spinning' && isStalled(room)
  const panel =
    room.phase === 'waiting' ? (
      <Waiting room={room} seated={seated} />
    ) : room.phase === 'refunded' ? (
      <Refunded room={room} />
    ) : room.phase === 'settled' ? (
      revealed && <Result room={room} me={me} />
    ) : stalled ? (
      <Stalled room={room} />
    ) : (
      <Drawing room={room} />
    )

  return (
    <div className="flex h-full flex-col">
      <p className="text-mint/70 flex justify-between text-[11px] uppercase">
        <span>Room #{room.id}</span>
        <span>
          {room.size}P · {eth(room.betAmount)} ETH
        </span>
      </p>
      <div className="relative min-h-0 flex-1">
        <Arena room={room} me={me} onReveal={() => setRevealed(true)} />
      </div>
      <div className="relative h-[120px] shrink-0 overflow-hidden">
        <AnimatePresence mode="wait">
          {panel && (
            <motion.div
              key={`${room.phase}-${revealed}-${stalled}`}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex h-full flex-col justify-center"
            >
              {panel}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Waiting({ room, seated }: { room: Room; seated: boolean }) {
  const navigate = useNavigate()
  const leave = useLeaveRoom()

  return (
    <div>
      <p className="mb-1 text-center text-[13px] text-white uppercase">
        Room getting full
        <Blink>...</Blink>
      </p>
      <Segments filled={room.playerCount} total={room.size} />
      <p className="text-mint/60 mt-1 text-center text-[11px] leading-snug uppercase">
        {seated ? 'The house fills empty seats after 20s' : 'Spins the moment the last seat fills'}
      </p>
      <div className="mt-1.5">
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
    <div className="pb-1 text-center">
      <p className="text-[14px] font-bold text-white uppercase">
        Drawing a winner
        <Blink>...</Blink>
      </p>
      <p className="text-mint/70 mt-0.5 text-[11px] leading-snug uppercase">
        {isSlow(room) && opensAt
          ? `Taking longer than usual. Refunds open ${timeAgo(new Date(opensAt).toISOString())} if Chainlink never answers`
          : 'Chainlink VRF is picking the winner'}
      </p>
      {room.vrfRequestTx && <TxLink hash={room.vrfRequestTx}>Randomness request</TxLink>}
    </div>
  )
}

function Stalled({ room }: { room: Room }) {
  const refund = useRefundRoom()
  return (
    <div className="text-center">
      <p className="text-[15px] font-bold text-white uppercase">Draw never finished</p>
      <p className="text-mint/80 mt-1 text-[11px] leading-snug uppercase">
        Chainlink never sent the number. Anyone can close the room and every player gets {eth(room.betAmount)} ETH back.
      </p>
      <PixelButton tone="solid" className="mt-2 w-full" disabled={refund.busy} onClick={() => void refund.execute(room.id)}>
        {refund.status === 'signing' ? 'Confirm in wallet' : refund.status === 'confirming' ? 'Refunding' : 'Refund everyone'}
      </PixelButton>
      {refund.error && <p className="text-pink mt-1 text-[12px]">{refund.error}</p>}
    </div>
  )
}

function Refunded({ room }: { room: Room }) {
  return (
    <div className="text-center">
      <p className="text-[15px] font-bold text-white uppercase">Draw refunded</p>
      <p className="text-mint/80 mt-1 text-[11px] leading-snug uppercase">
        All {room.playerCount} players got their {eth(room.betAmount)} ETH back. Nobody won or lost.
      </p>
      <PlayAgain size={room.size} className="mt-2" />
      {room.completedTx && <TxLink hash={room.completedTx}>Refund transaction</TxLink>}
    </div>
  )
}

function Result({ room, me }: { room: Room; me?: string }) {
  const winner = room.players.find((player) => player.isWinner)
  const played = room.players.some((player) => player.address === me)
  const won = played && winner?.address === me

  return (
    <div className="text-center">
      <p className={`text-[20px] font-bold uppercase ${won ? 'text-amber' : played ? 'text-pink' : 'text-white'}`}>
        {won ? `You won +${eth(room.payout ?? '0')}` : played ? `You lost -${eth(room.betAmount)}` : 'Winner'}
      </p>
      {winner && !won && (
        <p className="mt-0.5 flex items-center justify-center gap-1.5 text-[12px] uppercase">
          <span className="text-mint/70">{played ? 'Won by' : ''}</span>
          <span className="font-bold" style={{ color: fighter(winner.character).color }}>
            {displayName(winner.nickname, winner.address)}
          </span>
          {winner.isHouse && <span className="border-mint/60 text-mint/80 border px-1 text-[10px] leading-4">House</span>}
          <span className="text-amber">+{eth(room.payout ?? '0')}</span>
        </p>
      )}
      <PlayAgain size={room.size} className="mt-2" label={won ? 'Go again' : 'Play again'} />
      {room.completedTx && <TxLink hash={room.completedTx}>Payout transaction</TxLink>}
    </div>
  )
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

function TxLink({ hash, children }: { hash: string; children: string }) {
  return (
    <a
      href={etherscan.tx(hash)}
      target="_blank"
      rel="noreferrer"
      className="text-cyan mt-1 block text-[11px] uppercase underline-offset-2 hover:underline"
    >
      {children}
    </a>
  )
}

function Centered({ children }: { children: ReactNode }) {
  return <div className="flex h-full flex-col items-center justify-center text-center">{children}</div>
}

// Joins, leaves and the room locking come straight from the indexer; the winner reveal is driven by the arena landing.
function useRoomReactions(room: Room) {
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
    if (room.phase === 'refunded') crowd.react('groan')
  }, [room.phase, room.playerCount])
}
