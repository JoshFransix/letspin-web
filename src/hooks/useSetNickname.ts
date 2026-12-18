import { useQueryClient } from '@tanstack/react-query'
import { useCallback } from 'react'
import { useAccount, usePublicClient, useWriteContract } from 'wagmi'
import { queryKeys } from '../lib/api'
import { spinTheWheel } from '../lib/contract'
import { useWalletAction, type ActionStatus } from './useWalletAction'

export const NICKNAME_MAX = 20

export function useSetNickname() {
  const client = usePublicClient()
  const queryClient = useQueryClient()
  const { address } = useAccount()
  const { writeContractAsync } = useWriteContract()

  const run = useCallback(
    async (setStatus: (status: ActionStatus) => void, nickname: string) => {
      const hash = await writeContractAsync({ ...spinTheWheel, functionName: 'setMyNickName', args: [nickname] })
      setStatus('confirming')
      await client!.waitForTransactionReceipt({ hash })
      if (address) void queryClient.invalidateQueries({ queryKey: queryKeys.player(address) })
      return nickname
    },
    [client, queryClient, address, writeContractAsync],
  )

  return useWalletAction(run)
}
