import { useState } from 'react'
import { NICKNAME_MAX, useSetNickname } from '../hooks/useSetNickname'
import { Button } from './ui/Button'
import { Dialog } from './ui/Dialog'

interface NicknameDialogProps {
  open: boolean
  onClose: () => void
  current: string | null
}

export function NicknameDialog({ open, onClose, current }: NicknameDialogProps) {
  const [value, setValue] = useState(current ?? '')
  const save = useSetNickname()
  const trimmed = value.trim()

  async function submit(event: React.FormEvent) {
    event.preventDefault()
    if (await save.execute(trimmed)) {
      save.reset()
      onClose()
    }
  }

  return (
    <Dialog open={open} onClose={() => !save.busy && onClose()} title="Your nickname">
      <form onSubmit={submit}>
        <p className="text-muted mb-4 text-sm">Stored on-chain and shown next to your seat in every room you join after this.</p>
        <input
          autoFocus
          value={value}
          onChange={(event) => setValue(event.target.value.slice(0, NICKNAME_MAX))}
          placeholder="SpinDoctor"
          className="border-line focus:border-pink/60 h-12 w-full rounded-2xl border bg-white/[0.04] px-4 text-base transition outline-none placeholder:text-white/25"
        />
        <div className="text-muted mt-2 flex justify-between text-xs">
          <span>{save.error ?? ''}</span>
          <span className="tabular">
            {trimmed.length}/{NICKNAME_MAX}
          </span>
        </div>
        <Button type="submit" size="lg" className="mt-5 w-full" disabled={save.busy || !trimmed || trimmed === current}>
          {save.status === 'signing' ? 'Confirm in your wallet' : save.status === 'confirming' ? 'Saving on-chain' : 'Save nickname'}
        </Button>
      </form>
    </Dialog>
  )
}
