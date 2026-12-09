import type { WebSocket } from 'ws'

export type ChatServerEvent =
  | { type: 'ready'; isOpen: boolean }
  | { type: 'chat.opened' }
  | {
      type: 'chat.message'
      message: { id: string; senderRole: 'PATIENT' | 'DOCTOR'; content: string; createdAt: string }
    }
  | { type: 'error'; message: string }

const rooms = new Map<string, Set<WebSocket>>()

export const chatHub = {
  join(appointmentId: string, socket: WebSocket) {
    const room = rooms.get(appointmentId) ?? new Set()
    room.add(socket)
    rooms.set(appointmentId, room)
  },
  leave(appointmentId: string, socket: WebSocket) {
    const room = rooms.get(appointmentId)
    room?.delete(socket)
    if (room?.size === 0) rooms.delete(appointmentId)
  },
  broadcast(appointmentId: string, event: ChatServerEvent) {
    const payload = JSON.stringify(event)
    rooms.get(appointmentId)?.forEach((socket) => {
      if (socket.readyState === socket.OPEN) socket.send(payload)
    })
  },
}
