import { useAppKit } from '@reown/appkit/react'
import { useLocation, useNavigate } from 'react-router'
import { useAccount } from 'wagmi'
import { env } from '../lib/env'
import { etherscan } from '../lib/format'
import { sfx } from './fx'
import { GAMES } from './games'
import type { IconName } from './Icon'
import { usePanels } from './panel'

export interface NavItem {
  key: string
  icon: IconName
  label: string
  code?: string
  locked?: boolean
  active?: boolean
  run: () => void
}

const SOCIALS = [
  { key: 'github', icon: 'github', label: 'GitHub', href: 'https://github.com/joshfransix' },
  { key: 'x', icon: 'x', label: 'X', href: 'https://x.com/joshfransix' },
  { key: 'linkedin', icon: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/joshfransix' },
  { key: 'site', icon: 'globe', label: 'joshfransix.work', href: 'https://joshfransix.work' },
] as const

const socials: NavItem[] = SOCIALS.map(({ href, ...item }) => ({ ...item, run: () => window.open(href, '_blank', 'noopener') }))

export function useNav(): { games: NavItem[]; links: NavItem[]; socials: NavItem[] } {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const { address } = useAccount()
  const { open } = useAppKit()
  const { openPanel } = usePanels()
  const selected = new URLSearchParams(search).get('game') ?? 'letspin'
  const mine = address && `/players/${address.toLowerCase()}`

  const games = GAMES.map<NavItem>((game) => ({
    key: game.slug,
    icon: game.locked ? 'lock' : 'games',
    code: game.code,
    label: game.title,
    locked: game.locked,
    active: pathname === '/' && selected === game.slug,
    run: () => {
      sfx.move()
      navigate(game.slug === 'letspin' ? '/' : `/?game=${game.slug}`)
    },
  }))

  const links: NavItem[] = [
    {
      key: 'wallet',
      icon: 'wallet',
      label: address ? 'Wallet' : 'Connect wallet',
      run: () => void open(address ? { view: 'Account' } : undefined),
    },
    {
      key: 'chain',
      icon: 'chain',
      label: 'Contract',
      run: () => window.open(etherscan.address(env.contractAddress), '_blank', 'noopener'),
    },
    { key: 'nickname', icon: 'nickname', label: 'Set nickname', active: pathname === '/nickname', run: () => openPanel('/nickname') },
    { key: 'history', icon: 'history', label: 'My games', active: pathname === mine, run: () => (mine ? openPanel(mine) : void open()) },
    { key: 'faq', icon: 'faq', label: 'FAQ', active: pathname === '/faq', run: () => openPanel('/faq') },
    {
      key: 'leaderboard',
      icon: 'leaderboard',
      label: 'Leaderboard',
      active: pathname === '/leaderboard',
      run: () => openPanel('/leaderboard'),
    },
  ]

  return { games, links, socials }
}
