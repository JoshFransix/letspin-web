import { getAddress } from 'viem'

function read(key: keyof ImportMetaEnv, fallback?: string): string {
  const value = import.meta.env[key]?.trim() || fallback
  if (!value) throw new Error(`${key} is not set`)
  return value
}

export const env = {
  apiUrl: read('VITE_API_URL', 'https://letspin-api.joshfransix.work').replace(/\/$/, ''),
  reownProjectId: read('VITE_REOWN_PROJECT_ID'),
  contractAddress: getAddress(read('VITE_CONTRACT_ADDRESS', '0x228bc9248243F120Da97083f08DB8b7A62bf16c4')),
  sepoliaRpcUrl: import.meta.env.VITE_SEPOLIA_RPC_URL?.trim() || undefined,
}
