import { motion } from 'motion/react'
import { useEffect, useState, type CSSProperties } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useAccount, useBalance } from 'wagmi'
import { lastCharacter, payoutFor, rememberCharacter } from '../../game/rooms'
import { useLobby } from '../../hooks/queries'
import { useJoinRoom } from '../../hooks/useJoinRoom'
import { eth } from '../../lib/format'
import { ARENA_ART, preload } from '../../scene/art'
import { sfx } from '../fx'
import { Icon } from '../Icon'
import { useKeys } from '../keys'
import { ROSTER, type Fighter } from '../roster'
import { PixelButton, ScreenTitle } from '../ui'
import { chance } from './format'

const STATUS = { signing: 'Confirm in wallet', confirming: 'Taking your seat' } as const

export function Review() {
  const navigate = useNavigate()
  const size = Number(useParams().size)
  const { data: lobby } = useLobby()
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address, query: { enabled: isConnected } })
  const [fighter, setFighter] = useState(() => lastCharacter() ?? Math.floor(Math.random() * ROSTER.length))
  const [direction, setDirection] = useState(1)
  const join = useJoinRoom()

  useEffect(() => preload([...ARENA_ART, ROSTER[fighter].win.src, ROSTER[fighter].avatar]), [fighter])

  const slot = lobby?.slots.find((candidate) => candidate.size === size)
  const short = slot !== undefined && balance !== undefined && balance.value < BigInt(slot.betAmount)

  const pick = (step: number) => {
    sfx.move()
    setDirection(step)
    setFighter((id) => (id + step + ROSTER.length) % ROSTER.length)
  }

  async function giveItToMe() {
    if (!slot || join.busy || short) return
    rememberCharacter(fighter)
    const roomId = await join.execute(size, slot.betAmount, fighter)
    if (roomId) {
      sfx.coin()
      navigate(`/rooms/${roomId}`)
    } else if (isConnected) {
      sfx.error()
    }
  }

  useKeys({ ArrowLeft: () => pick(-1), ArrowRight: () => pick(1), Enter: () => void giveItToMe() })

  if (lobby && !slot) return <Navigate to="/play" replace />
  if (!slot) return null

  const color = ROSTER[fighter].color

  return (
    <div className="flex h-full flex-col">
      <ScreenTitle>Review:</ScreenTitle>

      <div className="screen-scroll -mx-1 mt-2 min-h-0 flex-1 px-1 text-center">
        <div className="grid grid-cols-2 gap-2">
          <Field label="Your bet">{eth(slot.betAmount)} ETH</Field>
          <Field label="Game size">{size} players</Field>
        </div>

        <dl className="mt-2 space-y-0.5 border-y border-white/10 py-1.5 text-[12px] uppercase">
          <Row label="Winning chance" className="text-mint">
            {chance(size)}
          </Row>
          <Row label="Pot" className="text-amber">
            {eth(BigInt(slot.betAmount) * BigInt(size))} ETH
          </Row>
          <Row label="Winner takes (after fee)" className="text-white">
            {eth(payoutFor(slot.betAmount, size))} ETH
          </Row>
        </dl>

        <p className="text-mint/80 mt-2 text-[12px] uppercase">Your fighter</p>
        <div className="flex items-center justify-center gap-3">
          <button type="button" aria-label="Previous fighter" onClick={() => pick(-1)} className="text-mint p-2 hover:text-white">
            <Icon name="back" size={20} />
          </button>
          <motion.div
            drag="x"
            dragSnapToOrigin
            dragElastic={0.4}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, { offset, velocity }) => {
              if (Math.abs(offset.x) > 36 || Math.abs(velocity.x) > 400) pick(offset.x < 0 ? 1 : -1)
            }}
            className="flex w-32 cursor-grab touch-pan-y flex-col items-center active:cursor-grabbing"
          >
            <motion.div
              key={fighter}
              initial={{ x: direction * 28, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            >
              <FighterSprite id={fighter} />
            </motion.div>
            <span className="mt-1 w-full border-2 bg-black/50 py-0.5 text-[14px] font-bold uppercase" style={{ borderColor: color, color }}>
              {ROSTER[fighter].name}
            </span>
          </motion.div>
          <button type="button" aria-label="Next fighter" onClick={() => pick(1)} className="text-mint p-2 hover:text-white">
            <Icon name="back" size={20} flip />
          </button>
        </div>
      </div>

      <div className="shrink-0 pt-2">
        {short && (
          <p className="text-amber mb-1 text-center text-[12px] leading-snug uppercase">
            Not enough Sepolia ETH.{' '}
            <a
              href="https://cloud.google.com/application/web3/faucet/ethereum/sepolia"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              Get some free
            </a>
          </p>
        )}
        {join.error && <p className="text-pink mb-1 text-center text-[12px] leading-snug">{join.error}</p>}

        <PixelButton tone="solid" size="lg" className="w-full" disabled={join.busy || short} onClick={() => void giveItToMe()}>
          {join.busy ? STATUS[join.status as keyof typeof STATUS] : isConnected ? 'Give it to me' : 'Connect wallet'}
        </PixelButton>
        <Link to="/play" className="text-mint/70 mt-1.5 block text-center text-[12px] uppercase hover:text-white">
          Change size
        </Link>
      </div>
    </div>
  )
}

function Row({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return (
    <div className="flex justify-between px-1">
      <dt className="text-mint/70">{label}</dt>
      <dd className={className}>{children}</dd>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-mint/80 text-[12px] uppercase">{label}:</p>
      <p className="border-mint mt-0.5 border-2 bg-[#0b3d24]/85 py-1 text-[14px] font-bold text-white uppercase">{children}</p>
    </div>
  )
}

function FighterSprite({ id }: { id: number }) {
  const { idle, color }: Fighter = ROSTER[id]
  const height = 64
  return (
    <div
      className="sprite pointer-events-none"
      style={
        {
          width: (idle.frameW / idle.frameH) * height,
          height,
          backgroundImage: `url(${idle.src})`,
          imageRendering: 'auto',
          filter: `drop-shadow(0 0 6px ${color}88)`,
          '--frames': 2,
          '--duration': '1.1s',
        } as CSSProperties
      }
    />
  )
}
