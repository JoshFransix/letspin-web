import { useAppKit } from '@reown/appkit/react'
import { useNavigate } from 'react-router'
import { useAccount } from 'wagmi'
import { useMyNickname } from '../hooks/queries'
import { displayName } from '../lib/format'
import { Icon, type IconName } from './Icon'
import { sound, useMuted } from './sound'

export function UpMenu() {
  const navigate = useNavigate()
  const { address } = useAccount()
  const { open } = useAppKit()
  const nickname = useMyNickname()
  const muted = useMuted()

  const shortcuts: { icon: IconName; label: string; run: () => void }[] = [
    { icon: 'help', label: 'FAQ', run: () => navigate('/fairness') },
    { icon: 'history', label: 'My games', run: () => (address ? navigate(`/players/${address.toLowerCase()}`) : void open()) },
    { icon: 'stats', label: 'Leaderboard', run: () => navigate('/leaderboard') },
    { icon: muted ? 'mute' : 'sound', label: muted ? 'Sound off' : 'Sound on', run: sound.toggle },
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
