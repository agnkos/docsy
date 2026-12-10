import type { FastifyReply, FastifyRequest } from 'fastify'
import type { WebSocket } from 'ws'

import { chatHub } from './chat.hub'
import { clientEventSchema, type ChatParams } from './chat.schemas'
import {
  chatService,
  closeChat,
  createMessage,
  getChatStatus,
  getParticipantRole,
  openChat,
} from './chat.service'

const AUTH_TIMEOUT_MS = 5000

const openChatHandler = async (
  request: FastifyRequest<{ Params: ChatParams }>,
  reply: FastifyReply,
) => {
  const { appointmentId } = request.params
  await openChat(appointmentId, request.currentUser.id)
  chatHub.broadcast(appointmentId, { type: 'chat.opened' })
  reply.code(204).send()
}

const closeChatHandler = async (
  request: FastifyRequest<{ Params: ChatParams }>,
  reply: FastifyReply,
) => {
  const { appointmentId } = request.params
  const wasClosed = await closeChat(appointmentId, request.currentUser.id)
  if (wasClosed) chatHub.broadcast(appointmentId, { type: 'chat.closed' })
  reply.code(204).send()
}

const chatSocketHandler = (socket: WebSocket, request: FastifyRequest<{ Params: ChatParams }>) => {
  const { appointmentId } = request.params
  let session: { userId: string; role: 'DOCTOR' | 'PATIENT' } | null = null

  const authTimeout = setTimeout(() => {
    if (!session) socket.close(4401, 'Auth timeout')
  }, AUTH_TIMEOUT_MS)

  socket.on('message', async (raw) => {
    const parsed = clientEventSchema.safeParse(safeJson(raw.toString()))
    if (!parsed.success) return

    const event = parsed.data

    if (event.type === 'auth') {
      if (session) return
      try {
        const { sub } = request.server.jwt.verify<{ sub: string }>(event.token)
        const role = await getParticipantRole(appointmentId, sub)
        if (!role) return socket.close(4403, 'Forbidden')
        session = { userId: sub, role }
      } catch {
        return socket.close(4401, 'Unauthorized')
      }
      chatHub.join(appointmentId, socket)
      socket.send(JSON.stringify({ type: 'ready', status: await getChatStatus(appointmentId) }))
      return
    }

    if (!session) return socket.close(4401, 'Unauthorized')

    const message = await createMessage(appointmentId, session.userId, session.role, event.content)
    if (!message) {
      socket.send(JSON.stringify({ type: 'error', message: 'Chat is not open yet' }))
      return
    }
    chatHub.broadcast(appointmentId, {
      type: 'chat.message',
      message: {
        id: message.id,
        senderRole: message.senderRole,
        content: message.content,
        createdAt: message.createdAt.toISOString(),
      },
    })
  })

  socket.on('close', () => {
    clearTimeout(authTimeout)
    chatHub.leave(appointmentId, socket)
  })
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}

const getMessagesByChatId = async (
  request: FastifyRequest<{ Params: ChatParams }>,
  reply: FastifyReply,
) => {
  const result = await chatService.getMessagesByChatId(
    request.params.appointmentId,
    request.currentUser.id,
  )
  reply.code(200).send(result)
}

export const chatController = {
  openChat: openChatHandler,
  closeChat: closeChatHandler,
  chatSocket: chatSocketHandler,
  getMessagesByChatId,
}
