import type { QueryClient } from '@tanstack/react-query'
import { io, type Socket } from 'socket.io-client'
import { queryKeys, type Lobby, type Room } from './api'
import { env } from './env'

type Watch = readonly ['lobby:watch'] | readonly ['room:watch', string]

let socket: Socket | undefined
const watches = new Set<Watch>()
const statusListeners = new Set<() => void>()

function connection(): Socket {
  if (socket) return socket
  socket = io(`${env.apiUrl}/live`, { transports: ['websocket'] })
  // Server-side rooms are per connection, so every reconnect has to re-join them.
  socket.on('connect', () => {
    for (const [event, arg] of watches) socket!.emit(event, arg)
    statusListeners.forEach((notify) => notify())
  })
  socket.on('disconnect', () => statusListeners.forEach((notify) => notify()))
  return socket
}

function watch(entry: Watch): () => void {
  const live = connection()
  watches.add(entry)
  if (live.connected) live.emit(entry[0], entry[1])
  return () => {
    watches.delete(entry)
    if (entry[0] === 'room:watch' && live.connected) live.emit('room:unwatch', entry[1])
  }
}

export const live = {
  watchLobby: () => watch(['lobby:watch'] as const),
  watchRoom: (id: string) => watch(['room:watch', id] as const),
  isConnected: () => socket?.connected ?? false,
  onStatus(listener: () => void) {
    connection()
    statusListeners.add(listener)
    return () => void statusListeners.delete(listener)
  },
}

export function syncRoomsInto(client: QueryClient): () => void {
  const live = connection()

  const onRoom = (room: Room) => {
    client.setQueryData(queryKeys.room(room.id), room)
    client.setQueryData<Lobby>(queryKeys.lobby, (lobby) => lobby && mergeIntoLobby(lobby, room))
    if (room.phase === 'settled' || room.phase === 'refunded') {
      void client.invalidateQueries({ queryKey: queryKeys.recent })
      void client.invalidateQueries({ queryKey: queryKeys.leaderboard })
      for (const player of room.players) {
        void client.invalidateQueries({ queryKey: queryKeys.player(player.address) })
      }
    }
  }

  live.on('room', onRoom)
  return () => void live.off('room', onRoom)
}

export function mergeIntoLobby(lobby: Lobby, room: Room): Lobby {
  const slots = lobby.slots.map((slot) => {
    if (slot.size !== room.size) return slot
    if (room.phase === 'waiting') return { ...slot, room }
    return slot.room?.id === room.id ? { ...slot, room: null } : slot
  })
  const others = lobby.spinning.filter((candidate) => candidate.id !== room.id)
  const spinning = room.phase === 'spinning' ? [room, ...others] : others
  return { slots, spinning }
}
