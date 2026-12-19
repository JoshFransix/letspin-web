import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { useAccount } from 'wagmi'
import { JoinDialog } from '../components/JoinDialog'
import { Avatar } from '../components/ui/Avatar'
import { Button } from '../components/ui/Button'
import { Sprite } from '../components/ui/Sprite'
import { Wheel } from '../components/Wheel'
import { WinBurst } from '../components/WinBurst'
import { character } from '../game/characters'
import { isSlow, isStalled, payoutFor, refundOpensAt, roomLabel } from '../game/rooms'
import { useRoom } from '../hooks/queries'
import { useLeaveRoom, useRefundRoom } from '../hooks/useRoomActions'
import type { Player, Room } from '../lib/api'
import { env } from '../lib/env'
import { displayName, eth, etherscan, shortAddress, timeAgo } from '../lib/format'

export function RoomPage() {
  const { id = '' } = useParams()
  const { data: room, isPending, isError } = useRoom(id)

  if (isPending) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <span className="animate-spin-slow border-t-pink h-10 w-10 rounded-full border-2 border-white/10" />
        <p className="mt-5 font-medium">Finding room #{id} on-chain</p>
        <p className="text-muted mt-1 text-sm">New seats take a few seconds to show up.</p>
      </div>
    )
  }

  if (isError) {
    return (
      <div className="py-24 text-center">
        <p className="font-display text-2xl font-semibold">Room #{id} isn't here</p>
        <p className="text-muted mt-2">It may not exist yet, or the indexer is still catching up.</p>
        <Link to="/" className="mt-6 inline-block">
          <Button variant="glass">Back to the lobby</Button>
        </Link>
      </div>
    )
  }

  return <RoomView key={room.id} room={room} />
}

function RoomView({ room }: { room: Room }) {
  const { address } = useAccount()
  const [revealed, setRevealed] = useState(false)
  const [joining, setJoining] = useState(false)

  const me = address?.toLowerCase()
  const mySeat = room.players.find((player) => player.address === me)?.seat ?? null
  const winner = room.players.find((player) => player.isWinner) ?? null
  const showResult = room.phase === 'settled' && revealed && winner
  const stalled = isStalled(room)

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
      <div className="relative mx-auto w-full max-w-[560px] lg:sticky lg:top-24">
        <Wheel
          size={room.size}
          players={room.players}
          phase={stalled || room.phase === 'refunded' ? 'waiting' : room.phase}
          winnerSeat={winner?.seat ?? null}
          highlightSeat={mySeat}
          onLanded={() => setRevealed(true)}
        >
          <WheelHub room={room} winner={showResult ? winner : null} />
        </Wheel>
        {showResult && <WinBurst pieces={winner.address === me ? 48 : 24} />}
      </div>

      <div className="min-w-0 space-y-5">
        <header>
          <p className="text-muted font-mono text-xs">Room #{room.id}</p>
          <h1 className="font-display mt-1 text-4xl font-bold tracking-tight">{roomLabel(room.size)}</h1>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Chip label="Bet" value={`${eth(room.betAmount)} ETH`} />
            <Chip label="Winner takes" value={`${eth(payoutFor(room.betAmount, room.size))} ETH`} />
            <Chip label="Odds" value={`1 in ${room.size}`} />
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.section
            key={showResult ? 'result' : room.phase === 'settled' ? 'spinning' : room.phase}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass rounded-3xl p-5 sm:p-6"
          >
            {showResult ? (
              <Result room={room} winner={winner} isMe={winner.address === me} onPlayAgain={() => setJoining(true)} />
            ) : room.phase === 'waiting' ? (
              <Waiting room={room} seated={mySeat !== null} onJoin={() => setJoining(true)} />
            ) : room.phase === 'refunded' ? (
              <Refunded room={room} onJoin={() => setJoining(true)} />
            ) : (
              <Drawing room={room} stalled={stalled} />
            )}
          </motion.section>
        </AnimatePresence>

        <Seats room={room} me={me} revealed={Boolean(showResult)} />
        <Trail room={room} />
      </div>

      {joining && <JoinDialog open onClose={() => setJoining(false)} size={room.size} betAmount={room.betAmount} />}
    </div>
  )
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <span className="rounded-full bg-white/[0.05] px-3 py-1.5">
      <span className="text-muted">{label}</span> <span className="tabular font-mono">{value}</span>
    </span>
  )
}

function WheelHub({ room, winner }: { room: Room; winner: Player | null }) {
  if (winner) {
    return (
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }}>
        <Avatar characterId={winner.character} size={56} />
      </motion.div>
    )
  }
  if (room.phase === 'refunded') {
    return <span className="text-muted font-mono text-xs uppercase">refunded</span>
  }
  if (room.phase === 'waiting') {
    return (
      <span className="font-display tabular text-2xl font-bold sm:text-3xl">
        {room.playerCount}
        <span className="text-white/35">/{room.size}</span>
      </span>
    )
  }
  return <span className="animate-spin-slow border-t-amber h-8 w-8 rounded-full border-2 border-white/10" />
}

function Waiting({ room, seated, onJoin }: { room: Room; seated: boolean; onJoin: () => void }) {
  const leave = useLeaveRoom()
  const open = room.size - room.playerCount
  return (
    <div>
      <p className="font-display text-xl font-semibold">
        Waiting for {open} more {open === 1 ? 'player' : 'players'}
      </p>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
        <motion.div
          className="bg-brand h-full rounded-full"
          initial={false}
          animate={{ width: `${(room.playerCount / room.size) * 100}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        />
      </div>
      <p className="text-muted mt-4 text-sm leading-relaxed">
        {seated
          ? "You're in. The wheel spins the moment the last seat fills. If nobody else shows up, house players take the open seats after about 20 seconds."
          : 'Grab a seat before it fills. The wheel spins as soon as the room is full.'}
      </p>
      {seated ? (
        <>
          <Button variant="glass" className="mt-5 w-full sm:w-auto" disabled={leave.busy} onClick={() => void leave.execute(room.id)}>
            {leave.status === 'signing'
              ? 'Confirm in wallet'
              : leave.status === 'confirming'
                ? 'Leaving'
                : `Leave and take back ${eth(room.betAmount)} ETH`}
          </Button>
          {leave.error && <p className="mt-3 text-sm text-[#ff8a8a]">{leave.error}</p>}
        </>
      ) : (
        <Button className="mt-5 w-full sm:w-auto" onClick={onJoin}>
          Take a seat for {eth(room.betAmount)} ETH
        </Button>
      )}
    </div>
  )
}

function Drawing({ room, stalled }: { room: Room; stalled: boolean }) {
  const refund = useRefundRoom()

  if (stalled) {
    return (
      <div>
        <p className="font-display text-xl font-semibold">This draw never finished</p>
        <p className="text-muted mt-3 text-sm leading-relaxed">
          The room filled {room.startedAt ? timeAgo(room.startedAt) : 'a while ago'} and Chainlink VRF never sent back a random number.
          After 24 hours anyone can close the room, and every player gets their {eth(room.betAmount)} ETH back.
        </p>
        <Button className="mt-5 w-full sm:w-auto" disabled={refund.busy} onClick={() => void refund.execute(room.id)}>
          {refund.status === 'signing' ? 'Confirm in wallet' : refund.status === 'confirming' ? 'Refunding' : 'Refund every player'}
        </Button>
        {refund.error && <p className="mt-3 text-sm text-[#ff8a8a]">{refund.error}</p>}
        {room.vrfRequestTx && <VrfLink hash={room.vrfRequestTx} />}
      </div>
    )
  }

  const opensAt = refundOpensAt(room)
  return (
    <div>
      <p className="font-display flex items-center gap-3 text-xl font-semibold">
        Drawing a winner
        <span className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="bg-amber h-1.5 w-1.5 rounded-full"
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </span>
      </p>
      <p className="text-muted mt-3 text-sm leading-relaxed">
        {isSlow(room) && opensAt
          ? `This one is taking longer than usual. Chainlink VRF still has to send the random number that picks the winner. If it never does, refunds open ${timeAgo(new Date(opensAt).toISOString())}.`
          : 'The room is full and the pot is locked. Chainlink VRF is generating the random number that picks the winner, usually within a minute.'}
      </p>
      {room.vrfRequestTx && <VrfLink hash={room.vrfRequestTx} />}
    </div>
  )
}

function Refunded({ room, onJoin }: { room: Room; onJoin: () => void }) {
  return (
    <div>
      <p className="font-display text-xl font-semibold">Draw refunded</p>
      <p className="text-muted mt-3 text-sm leading-relaxed">
        Chainlink VRF never answered, so the room was closed {room.completedAt ? timeAgo(room.completedAt) : ''} and all {room.playerCount}{' '}
        players got their {eth(room.betAmount)} ETH back. Nobody won or lost anything.
      </p>
      <Button size="sm" className="mt-5" onClick={onJoin}>
        Play the next one
      </Button>
    </div>
  )
}

function VrfLink({ hash }: { hash: string }) {
  return (
    <a
      href={etherscan.tx(hash)}
      target="_blank"
      rel="noreferrer"
      className="text-cyan mt-4 inline-block text-sm underline-offset-4 hover:underline"
    >
      See the randomness request
    </a>
  )
}

function Result({ room, winner, isMe, onPlayAgain }: { room: Room; winner: Player; isMe: boolean; onPlayAgain: () => void }) {
  return (
    <div className="flex items-center gap-5">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      >
        <Sprite strip={character(winner.character).win} scale={3} fps={9} />
      </motion.div>
      <div className="min-w-0">
        <p className="text-muted text-sm">{isMe ? 'You won this round' : `${winner.isHouse ? 'The house' : 'Winner'}`}</p>
        <p className="font-display truncate text-2xl font-bold">{displayName(winner.nickname, winner.address)}</p>
        <p className="tabular text-mint mt-1 font-mono text-lg">+{eth(room.payout ?? '0')} ETH</p>
        <Button size="sm" className="mt-4" onClick={onPlayAgain}>
          {isMe ? 'Go again' : 'Play the next one'}
        </Button>
      </div>
    </div>
  )
}

function Seats({ room, me, revealed }: { room: Room; me?: string; revealed: boolean }) {
  return (
    <section className="glass overflow-hidden rounded-3xl">
      <h2 className="border-line border-b px-5 py-3.5 text-sm font-medium">Seats</h2>
      <ul className="divide-line divide-y">
        <AnimatePresence initial={false}>
          {room.players.map((player) => (
            <motion.li
              key={player.address}
              layout
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-3 px-5 py-3"
            >
              <Avatar characterId={player.character} size={34} />
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-2 truncate text-sm">
                  <Link to={`/players/${player.address}`} className="truncate font-medium hover:underline">
                    {displayName(player.nickname, player.address)}
                  </Link>
                  {player.address === me && <Tag className="bg-pink/20 text-pink">you</Tag>}
                  {player.isHouse && <Tag className="text-muted bg-white/[0.08]">house</Tag>}
                  {revealed && player.isWinner && <Tag className="bg-mint/15 text-mint">winner</Tag>}
                </p>
                <p className="text-muted text-xs">
                  {character(player.character).name} · {timeAgo(player.joinedAt)}
                </p>
              </div>
              <a
                href={etherscan.tx(player.transactionHash)}
                target="_blank"
                rel="noreferrer"
                className="text-muted font-mono text-xs transition hover:text-white"
              >
                tx
              </a>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  )
}

function Tag({ className, children }: { className: string; children: string }) {
  return <span className={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium uppercase ${className}`}>{children}</span>
}

function Trail({ room }: { room: Room }) {
  const rows: [string, string | null, string | null][] = [
    ['Contract', shortAddress(env.contractAddress), etherscan.address(env.contractAddress)],
    ['VRF request', room.vrfRequestTx ? shortAddress(room.vrfRequestTx) : null, room.vrfRequestTx && etherscan.tx(room.vrfRequestTx)],
    [
      room.phase === 'refunded' ? 'Refund' : 'Payout',
      room.completedTx ? shortAddress(room.completedTx) : null,
      room.completedTx && etherscan.tx(room.completedTx),
    ],
  ]
  return (
    <section className="glass rounded-3xl p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-medium">On-chain trail</h2>
        <Link to="/fairness" className="text-muted text-xs transition hover:text-white">
          How this is fair
        </Link>
      </div>
      <dl className="mt-3 space-y-2 text-sm">
        {rows.map(([label, value, href]) => (
          <div key={label} className="flex justify-between gap-4">
            <dt className="text-muted">{label}</dt>
            <dd className="font-mono">
              {value && href ? (
                <a href={href} target="_blank" rel="noreferrer" className="hover:underline">
                  {value}
                </a>
              ) : (
                <span className="text-white/30">pending</span>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
