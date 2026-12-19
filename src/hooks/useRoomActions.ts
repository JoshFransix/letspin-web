import { useCallback } from 'react'
import type { Hash } from 'viem'
import { useAccount, usePublicClient, useReadContract, useWriteContract } from 'wagmi'
import { letspin } from '../lib/contract'
import { useWalletAction, type ActionStatus } from './useWalletAction'

function useConfirm() {
  const client = usePublicClient()
  return useCallback(
    async (setStatus: (status: ActionStatus) => void, hash: Hash) => {
      setStatus('confirming')
      const receipt = await client!.waitForTransactionReceipt({ hash })
      if (receipt.status !== 'success') throw new Error('The transaction reverted.')
    },
    [client],
  )
}

export function useLeaveRoom() {
  const { writeContractAsync } = useWriteContract()
  const confirm = useConfirm()
  const run = useCallback(
    async (setStatus: (status: ActionStatus) => void, roomId: string) =>
      confirm(setStatus, await writeContractAsync({ ...letspin, functionName: 'leave', args: [BigInt(roomId)] })),
    [confirm, writeContractAsync],
  )
  return useWalletAction(run)
}

export function useRefundRoom() {
  const { writeContractAsync } = useWriteContract()
  const confirm = useConfirm()
  const run = useCallback(
    async (setStatus: (status: ActionStatus) => void, roomId: string) =>
      confirm(setStatus, await writeContractAsync({ ...letspin, functionName: 'refund', args: [BigInt(roomId)] })),
    [confirm, writeContractAsync],
  )
  return useWalletAction(run)
}

export function useCredits() {
  const { address } = useAccount()
  return useReadContract({
    ...letspin,
    functionName: 'credits',
    args: address ? [address] : undefined,
    query: { enabled: Boolean(address), refetchInterval: 30_000 },
  })
}

export function useClaim(onClaimed: () => void) {
  const { writeContractAsync } = useWriteContract()
  const confirm = useConfirm()
  const run = useCallback(
    async (setStatus: (status: ActionStatus) => void) => {
      await confirm(setStatus, await writeContractAsync({ ...letspin, functionName: 'claim' }))
      onClaimed()
    },
    [confirm, writeContractAsync, onClaimed],
  )
  return useWalletAction(run)
}
