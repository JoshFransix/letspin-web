import { useCallback } from 'react'
import { parseEventLogs } from 'viem'
import { usePublicClient, useWriteContract } from 'wagmi'
import { spinTheWheel } from '../lib/contract'
import { useWalletAction, type ActionStatus } from './useWalletAction'

export function useJoinRoom() {
  const client = usePublicClient()
  const { writeContractAsync } = useWriteContract()

  const run = useCallback(
    async (setStatus: (status: ActionStatus) => void, size: number, betAmount: string, characterId: number) => {
      const hash = await writeContractAsync({
        ...spinTheWheel,
        functionName: 'placeBet',
        args: [size, characterId],
        value: BigInt(betAmount),
      })
      setStatus('confirming')
      const receipt = await client!.waitForTransactionReceipt({ hash })
      if (receipt.status !== 'success') throw new Error('The bet transaction reverted.')
      const [joined] = parseEventLogs({ abi: spinTheWheel.abi, eventName: 'PlayerJoined', logs: receipt.logs })
      return joined.args.roomId.toString()
    },
    [client, writeContractAsync],
  )

  return useWalletAction(run)
}
