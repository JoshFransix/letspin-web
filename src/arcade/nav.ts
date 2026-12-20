import { useAppKit } from '@reown/appkit/react'
import { useLocation, useNavigate } from 'react-router'
import { useAccount } from 'wagmi'
import { env } from '../lib/env'
import { etherscan } from '../lib/format'
import { GAMES } from './games'
import type { IconName } from './Icon'

export interface NavItem {
  key: string
  icon: IconName
  label: string
  code?: string
  locked?: boolean
  active?: boolean
  run: () => void
}

export function useNav(): { games: NavItem[]; links: NavItem[] } {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const { address } = useAccount()
  const { open } = useAppKit()
  const selected = new URLSearchParams(search).get('game') ?? 'letspin'

  const games = GAMES.map<NavItem>((game) => ({
    key: game.slug,
    icon: game.locked ? 'lock' : 'games',
    code: game.code,
    label: game.title,
    locked: game.locked,
    active: pathname === '/' && selected === game.slug,
    run: () => navigate(game.slug === 'letspin' ? '/' : `/?game=${game.slug}`),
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
    { key: 'nickname', icon: 'nickname', label: 'Set nickname', active: pathname === '/nickname', run: () => navigate('/nickname') },
    {
      key: 'history',
      icon: 'history',
      label: 'My games',
      run: () => (address ? navigate(`/players/${address.toLowerCase()}`) : void open()),
    },
    { key: 'faq', icon: 'faq', label: 'FAQ', run: () => navigate('/fairness') },
    { key: 'leaderboard', icon: 'leaderboard', label: 'Leaderboard', run: () => navigate('/leaderboard') },
  ]

  return { games, links }
}
