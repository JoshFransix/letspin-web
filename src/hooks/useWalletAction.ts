import { useAppKit } from '@reown/appkit/react'
import { useCallback, useState } from 'react'
import { sepolia } from 'viem/chains'
import { useAccount, useSwitchChain } from 'wagmi'
import { describeTxError } from '../lib/contract'

export type ActionStatus = 'idle' | 'signing' | 'confirming' | 'done' | 'error'

export function useWalletAction<Args extends unknown[], Result>(
  run: (setStatus: (status: ActionStatus) => void, ...args: Args) => Promise<Result>,
) {
  const { isConnected, chainId } = useAccount()
  const { switchChainAsync } = useSwitchChain()
  const { open } = useAppKit()
  const [status, setStatus] = useState<ActionStatus>('idle')
  const [error, setError] = useState<string | null>(null)

  const execute = useCallback(
    async (...args: Args): Promise<Result | undefined> => {
      if (!isConnected) {
        void open()
        return undefined
      }
      setError(null)
      try {
        if (chainId !== sepolia.id) await switchChainAsync({ chainId: sepolia.id })
        setStatus('signing')
        const result = await run(setStatus, ...args)
        setStatus('done')
        return result
      } catch (err) {
        setError(describeTxError(err))
        setStatus('error')
        return undefined
      }
    },
    [isConnected, chainId, switchChainAsync, open, run],
  )

  const reset = useCallback(() => {
    setStatus('idle')
    setError(null)
  }, [])

  return { execute, status, error, reset, busy: status === 'signing' || status === 'confirming' }
}
