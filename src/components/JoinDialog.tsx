import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAccount, useBalance } from 'wagmi'
import { payoutFor, rememberCharacter, roomLabel, lastCharacter } from '../game/rooms'
import { useJoinRoom } from '../hooks/useJoinRoom'
import { eth } from '../lib/format'
import { CharacterPicker } from './CharacterPicker'
import { FaucetHint } from './FaucetHint'
import { Button } from './ui/Button'
import { Dialog } from './ui/Dialog'

interface JoinDialogProps {
  open: boolean
  onClose: () => void
  size: number
  betAmount: string
  taken?: number[]
}

const STATUS_COPY = {
  signing: 'Confirm the bet in your wallet',
  confirming: 'Waiting for the block',
} as const

export function JoinDialog({ open, onClose, size, betAmount, taken }: JoinDialogProps) {
  const navigate = useNavigate()
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address, query: { enabled: open && isConnected } })
  const [characterId, setCharacterId] = useState(() => lastCharacter() ?? Math.floor(Math.random() * 10))
  const join = useJoinRoom()

  const short = balance !== undefined && balance.value < BigInt(betAmount)

  async function submit() {
    rememberCharacter(characterId)
    const roomId = await join.execute(size, betAmount, characterId)
    if (roomId) {
      onClose()
      join.reset()
      navigate(`/rooms/${roomId}`)
    }
  }

  function close() {
    if (join.busy) return
    join.reset()
    onClose()
  }

  return (
    <Dialog open={open} onClose={close} title={`${roomLabel(size)} · ${size} seats`} wide>
      <p className="text-muted mb-4 text-sm">Pick who spins for you. Two players can pick the same one.</p>
      <CharacterPicker value={characterId} onChange={setCharacterId} taken={taken} />

      <dl className="mt-6 grid grid-cols-3 gap-2 text-center">
        {[
          ['Bet', `${eth(betAmount)} ETH`],
          ['Win', `${eth(payoutFor(betAmount, size))} ETH`],
          ['Odds', `1 in ${size}`],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl bg-white/[0.04] px-2 py-3">
            <dt className="text-muted text-[11px] tracking-wider uppercase">{label}</dt>
            <dd className="tabular mt-1 font-mono text-sm">{value}</dd>
          </div>
        ))}
      </dl>

      {short && (
        <div className="mt-4">
          <FaucetHint />
        </div>
      )}
      {join.error && <p className="mt-4 text-sm text-[#ff7a7a]">{join.error}</p>}

      <Button size="lg" className="mt-6 w-full" onClick={submit} disabled={join.busy || short}>
        {join.busy ? (
          <>
            <span className="animate-spin-slow border-ink/30 border-t-ink h-4 w-4 rounded-full border-2" />
            {STATUS_COPY[join.status as keyof typeof STATUS_COPY]}
          </>
        ) : isConnected ? (
          `Bet ${eth(betAmount)} ETH and take a seat`
        ) : (
          'Connect to play'
        )}
      </Button>
    </Dialog>
  )
}
