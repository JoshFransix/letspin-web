import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { sepolia } from '@reown/appkit/networks'
import { createAppKit } from '@reown/appkit/react'
import { http } from 'wagmi'
import { env } from './env'

const networks: [typeof sepolia] = [sepolia]

export const wagmiAdapter = new WagmiAdapter({
  projectId: env.reownProjectId,
  networks,
  transports: { [sepolia.id]: http(env.sepoliaRpcUrl) },
})

export const wagmiConfig = wagmiAdapter.wagmiConfig

createAppKit({
  adapters: [wagmiAdapter],
  projectId: env.reownProjectId,
  networks,
  defaultNetwork: sepolia,
  metadata: {
    name: "Let'spin",
    description: 'A multiplayer wheel game settled on-chain.',
    url: window.location.origin,
    icons: [`${window.location.origin}/icon.svg`],
  },
  // Embedded smart accounts would route bets through a bundler; plain EOAs pay the exact bet directly.
  defaultAccountTypes: { eip155: 'eoa' },
  features: {
    email: true,
    socials: ['google', 'x', 'discord', 'github', 'apple'],
    emailShowWallets: true,
    analytics: false,
    swaps: false,
    onramp: false,
    send: false,
    history: false,
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': '#ff4fd8',
    '--w3m-color-mix': '#0a0812',
    '--w3m-color-mix-strength': 25,
    '--w3m-border-radius-master': '4px',
    '--w3m-font-family': '"Geist Variable", ui-sans-serif, system-ui, sans-serif',
    '--w3m-z-index': 60,
  },
})
