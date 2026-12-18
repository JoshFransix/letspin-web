import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { useEffect } from 'react'
import { useAccount } from 'wagmi'
import { api, ApiError, queryKeys } from '../lib/api'
import { live } from '../lib/live'

export function useLobby() {
  useEffect(() => live.watchLobby(), [])
  return useQuery({ queryKey: queryKeys.lobby, queryFn: api.lobby, refetchInterval: 60_000 })
}

export function useRoom(id: string) {
  useEffect(() => live.watchRoom(id), [id])
  return useQuery({
    queryKey: queryKeys.room(id),
    queryFn: () => api.room(id),
    // A fresh bet can land before the indexer has seen it, so keep asking until the room shows up.
    retry: (count, error) => error instanceof ApiError && error.status === 404 && count < 40,
    retryDelay: 3000,
  })
}

export function useRecent() {
  return useQuery({ queryKey: queryKeys.recent, queryFn: () => api.recent(12) })
}

export function useLeaderboard() {
  return useQuery({ queryKey: queryKeys.leaderboard, queryFn: () => api.leaderboard(50), placeholderData: keepPreviousData })
}

export function usePlayer(address: string | undefined) {
  return useQuery({
    queryKey: queryKeys.player(address ?? ''),
    queryFn: () => api.player(address!),
    enabled: Boolean(address),
    retry: (count, error) => !(error instanceof ApiError && error.status === 404) && count < 2,
  })
}

export function useMyNickname(): string | null {
  const { address } = useAccount()
  const { data } = usePlayer(address)
  return data?.user.nickname ?? null
}
