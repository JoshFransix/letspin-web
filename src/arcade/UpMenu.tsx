import { useAppKit } from '@reown/appkit/react'
import { useAccount } from 'wagmi'
import { useMyNickname } from '../hooks/queries'
import { useCredits } from '../hooks/useRoomActions'
import { displayName, eth } from '../lib/format'
import { sfx } from './fx'
import { Icon, type IconName } from './Icon'
import { usePanels } from './panel'
import { sound, useMuted } from './sound'
import { Blink } from './ui'

export function UpMenu() {
  const { address } = useAccount()
  const { open } = useAppKit()
  const { openPanel } = usePanels()
  const nickname = useMyNickname()
  const { data: owed } = useCredits()
  const muted = useMuted()

  const shortcuts: { icon: IconName; label: string; run: () => void }[] = [
    { icon: 'help', label: 'FAQ', run: () => openPanel('/faq') },
    { icon: 'history', label: 'My games', run: () => (address ? openPanel(`/players/${address.toLowerCase()}`) : void open()) },
    { icon: 'stats', label: 'Leaderboard', run: () => openPanel('/leaderboard') },
    {
      icon: muted ? 'mute' : 'sound',
      label: muted ? 'Sound off' : 'Sound on',
      run: () => {
        sound.toggle()
        sfx.click()
      },
    },
  ]

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => void open(address ? { view: 'Account' } : undefined)}
        className="border-mint/80 text-mint hover:bg-mint/15 block w-full truncate border-2 bg-black/50 px-2 py-0.5 text-center text-[14px] font-bold uppercase transition-colors"
      >
        {address ? displayName(nickname, address) : 'Connect wallet'}
      </button>
      {owed !== undefined && owed > 0n && (
        <button
          type="button"
          onClick={() => openPanel('/claim')}
          className="border-amber text-amber hover:bg-amber/15 block w-full border-2 bg-black/50 px-2 py-0.5 text-center text-[13px] font-bold uppercase"
        >
          <Blink>Claim {eth(owed)} ETH</Blink>
        </button>
      )}
      <div className="flex justify-around">
        {shortcuts.map((shortcut) => (
          <button
            key={shortcut.label}
            type="button"
            title={shortcut.label}
            aria-label={shortcut.label}
            onClick={shortcut.run}
            className="text-mint p-1 transition-transform hover:scale-110 hover:text-white active:scale-95"
          >
            <Icon name={shortcut.icon} size={24} />
          </button>
        ))}
      </div>
    </div>
  )
}
