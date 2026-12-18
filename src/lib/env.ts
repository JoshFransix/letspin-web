import { getAddress } from 'viem'

function read(key: keyof ImportMetaEnv, fallback?: string): string {
  const value = import.meta.env[key]?.trim() || fallback
  if (!value) throw new Error(`${key} is not set`)
  return value
}

export const env = {
  apiUrl: read('VITE_API_URL', 'https://letspin-api.joshfransix.work').replace(/\/$/, ''),
  reownProjectId: read('VITE_REOWN_PROJECT_ID'),
  contractAddress: getAddress(read('VITE_CONTRACT_ADDRESS', '0x80b75957a030Ff3DCA54Cb2E974508dcBF166469')),
  sepoliaRpcUrl: import.meta.env.VITE_SEPOLIA_RPC_URL?.trim() || undefined,
}
