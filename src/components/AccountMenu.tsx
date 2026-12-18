import { useAppKit } from '@reown/appkit/react'
import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { useAccount, useBalance, useDisconnect } from 'wagmi'
import { useMyNickname } from '../hooks/queries'
import { displayName, eth } from '../lib/format'
import { NicknameDialog } from './NicknameDialog'
import { Button } from './ui/Button'

function Identicon({ address }: { address: string }) {
  const hue = parseInt(address.slice(2, 8), 16) % 360
  return (
    <span
      className="h-7 w-7 shrink-0 rounded-full"
      style={{ background: `conic-gradient(from 90deg, hsl(${hue} 90% 62%), hsl(${(hue + 120) % 360} 90% 60%), hsl(${hue} 90% 62%))` }}
    />
  )
}

export function AccountMenu() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({ address })
  const { disconnect } = useDisconnect()
  const { open } = useAppKit()
  const nickname = useMyNickname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [editingName, setEditingName] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [menuOpen])

  if (!isConnected || !address) {
    return (
      <Button size="sm" onClick={() => open()}>
        Connect
      </Button>
    )
  }

  const item =
    'flex w-full items-center rounded-xl px-3 py-2.5 text-left text-sm text-white/85 transition hover:bg-white/[0.06] hover:text-white'

  return (
    <div ref={root} className="relative">
      <button
        onClick={() => setMenuOpen((value) => !value)}
        className="glass flex h-10 items-center gap-2.5 rounded-full pr-4 pl-1.5 text-sm transition hover:bg-white/10"
        aria-expanded={menuOpen}
      >
        <Identicon address={address} />
        <span className="max-w-[9rem] truncate font-medium">{displayName(nickname, address)}</span>
        {balance && <span className="tabular text-muted hidden font-mono text-xs sm:inline">{eth(balance.value, 3)}</span>}
      </button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="glass bg-ink-raised/90 absolute right-0 z-40 mt-2 w-56 origin-top-right rounded-2xl p-1.5"
          >
            <Link to={`/players/${address.toLowerCase()}`} className={item} onClick={() => setMenuOpen(false)}>
              Your games
            </Link>
            <button
              className={item}
              onClick={() => {
                setMenuOpen(false)
                setEditingName(true)
              }}
            >
              {nickname ? 'Change nickname' : 'Set a nickname'}
            </button>
            <button
              className={item}
              onClick={() => {
                setMenuOpen(false)
                void open({ view: 'Account' })
              }}
            >
              Wallet
            </button>
            <div className="bg-line my-1 h-px" />
            <button className={`${item} text-[#ff8a8a]`} onClick={() => disconnect()}>
              Disconnect
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {editingName && <NicknameDialog open onClose={() => setEditingName(false)} current={nickname} />}
    </div>
  )
}
