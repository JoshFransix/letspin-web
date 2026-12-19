import { env } from './env'

export type RoomPhase = 'waiting' | 'spinning' | 'settled' | 'refunded'

export interface Player {
  address: string
  nickname: string
  character: number
  seat: number
  isWinner: boolean
  isHouse: boolean
  joinedAt: string
  transactionHash: string
}

export interface Room {
  id: string
  size: number
  betAmount: string
  phase: RoomPhase
  playerCount: number
  players: Player[]
  winner: string | null
  payout: string | null
  fee: string | null
  vrfRequestId: string | null
  vrfRequestTx: string | null
  completedTx: string | null
  createdAt: string
  startedAt: string | null
  requestedAt: string | null
  completedAt: string | null
}

export interface LobbySlot {
  size: number
  betAmount: string
  room: Room | null
}

export interface Lobby {
  slots: LobbySlot[]
  spinning: Room[]
}

export interface PlayerStats {
  address: string
  nickname: string | null
  gamesPlayed: number
  gamesWon: number
  wagered: string
  winnings: string
  isHouse: boolean
  lastPlayedAt: string | null
}

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message)
  }
}

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${env.apiUrl}/api/v1${path}`)
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as { message?: string } | null
    throw new ApiError(response.status, body?.message ?? response.statusText)
  }
  return response.json() as Promise<T>
}

export const api = {
  lobby: () => get<Lobby>('/lobby'),
  room: (id: string) => get<Room>(`/rooms/${id}`),
  recent: (limit = 12) => get<Room[]>(`/rooms/recent?limit=${limit}`),
  player: (address: string) => get<{ user: PlayerStats; games: Room[] }>(`/players/${address.toLowerCase()}`),
  leaderboard: (limit = 25) => get<PlayerStats[]>(`/leaderboard?limit=${limit}`),
}

export const queryKeys = {
  lobby: ['lobby'] as const,
  room: (id: string) => ['room', id] as const,
  recent: ['recent'] as const,
  player: (address: string) => ['player', address.toLowerCase()] as const,
  leaderboard: ['leaderboard'] as const,
}
