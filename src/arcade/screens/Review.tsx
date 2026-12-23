import { useState, type CSSProperties } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router'
import { useAccount, useBalance } from 'wagmi'
import { lastCharacter, payoutFor, rememberCharacter } from '../../game/rooms'
import { useLobby } from '../../hooks/queries'
import { useJoinRoom } from '../../hooks/useJoinRoom'
import { eth } from '../../lib/format'
import { sfx } from '../fx'
import { Icon } from '../Icon'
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
  const join = useJoinRoom()

  const slot = lobby?.slots.find((candidate) => candidate.size === size)
  if (lobby && !slot) return <Navigate to="/play" replace />
  if (!slot) return null

  const short = balance !== undefined && balance.value < BigInt(slot.betAmount)
  const pick = (step: number) => {
    sfx.move()
    setFighter((id) => (id + step + ROSTER.length) % ROSTER.length)
  }

  async function giveItToMe() {
    if (!slot) return
    rememberCharacter(fighter)
    const roomId = await join.execute(size, slot.betAmount, fighter)
    if (roomId) {
      sfx.coin()
      navigate(`/rooms/${roomId}`)
    } else if (isConnected) {
      sfx.error()
    }
  }

  return (
    <div className="flex h-full flex-col">
      <ScreenTitle>Review:</ScreenTitle>

      <div className="mt-2 flex-1 space-y-1.5 text-center">
        <Field label="Your bet">{eth(slot.betAmount)} ETH</Field>
        <Field label="Game size">{size} players</Field>
        <p className="text-mint text-[13px] uppercase">Winning chance: {chance(size)}</p>
        <p className="text-amber text-[13px] uppercase">Pot: {eth(BigInt(slot.betAmount) * BigInt(size))} ETH</p>
        <p className="text-mint/60 text-[11px] uppercase">Winner takes {eth(payoutFor(slot.betAmount, size))} ETH after the 10% fee</p>

        <div className="pt-1">
          <p className="text-mint/80 text-[12px] uppercase">Your fighter</p>
          <FighterSprite id={fighter} />
          <div className="mt-1 flex items-center justify-center gap-2">
            <button type="button" aria-label="Previous fighter" onClick={() => pick(-1)} className="text-mint p-1 hover:text-white">
              <Icon name="back" size={18} />
            </button>
            <span
              className="w-28 border-2 bg-black/50 py-1 text-[15px] font-bold uppercase"
              style={{ borderColor: ROSTER[fighter].color, color: ROSTER[fighter].color }}
            >
              {ROSTER[fighter].name}
            </span>
            <button type="button" aria-label="Next fighter" onClick={() => pick(1)} className="text-mint p-1 hover:text-white">
              <Icon name="back" size={18} flip />
            </button>
          </div>
        </div>
      </div>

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
      <Link to="/play" className="text-mint/70 mt-2 self-center text-[13px] uppercase hover:text-white">
        Change size
      </Link>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-mint/80 text-[12px] uppercase">{label}:</p>
      <p className="border-mint mt-0.5 border-2 bg-[#0b3d24]/85 py-1 text-[16px] font-bold text-white uppercase">{children}</p>
    </div>
  )
}

function FighterSprite({ id }: { id: number }) {
  const { idle, color }: Fighter = ROSTER[id]
  const height = 84
  return (
    <div
      key={id}
      className="sprite mx-auto mt-1"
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
