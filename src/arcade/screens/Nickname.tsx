import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAccount } from 'wagmi'
import { useMyNickname } from '../../hooks/queries'
import { NICKNAME_MAX, useSetNickname } from '../../hooks/useSetNickname'
import { PixelButton, ScreenTitle } from '../ui'

export function Nickname() {
  const current = useMyNickname()
  return <NicknameForm key={current ?? ''} current={current} />
}

function NicknameForm({ current }: { current: string | null }) {
  const navigate = useNavigate()
  const { isConnected } = useAccount()
  const [value, setValue] = useState(current ?? '')
  const save = useSetNickname()
  const trimmed = value.trim()

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (await save.execute(trimmed)) navigate(-1)
  }

  return (
    <form onSubmit={submit} className="flex h-full flex-col">
      <ScreenTitle>Set nickname</ScreenTitle>
      <p className="text-mint/70 mt-2 text-center text-[12px] leading-snug uppercase">
        Saved on-chain. Shown on your podium in every room.
      </p>
      <div className="flex flex-1 flex-col justify-center">
        <input
          autoFocus
          value={value}
          onChange={(event) => setValue(event.target.value.slice(0, NICKNAME_MAX))}
          placeholder="SPINDOCTOR"
          className="font-pixel border-mint placeholder:text-mint/25 focus:bg-mint/10 h-12 w-full border-2 bg-black/60 px-3 text-center text-[18px] text-white uppercase outline-none"
        />
        <p className="text-mint/60 mt-1 flex justify-between text-[12px]">
          <span className="text-pink">{save.error ?? ''}</span>
          <span>
            {trimmed.length}/{NICKNAME_MAX}
          </span>
        </p>
      </div>
      <PixelButton
        type="submit"
        tone="solid"
        size="lg"
        className="w-full"
        disabled={save.busy || (isConnected && (!trimmed || trimmed === current))}
      >
        {save.status === 'signing'
          ? 'Confirm in wallet'
          : save.status === 'confirming'
            ? 'Saving'
            : isConnected
              ? 'Save'
              : 'Connect wallet'}
      </PixelButton>
    </form>
  )
}
