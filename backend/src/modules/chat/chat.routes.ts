import type { FastifyInstance } from 'fastify'
import { z } from 'zod'

import { authenticate } from '../../middleware/authenticate'
import { requireRole } from '../../middleware/requireRole' // ⚠️ check path
import { chatHub } from './chat.hub'
import { createMessage, getParticipantRole, isChatOpen, openChat } from './chat.service'

const clientEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('auth'), token: z.string() }),
  z.object({ type: z.literal('message'), content: z.string().trim().min(1).max(2000) }),
])

export default async function chatRoutes(fastify: FastifyInstance) {
  fastify.post(
    '/chats/:appointmentId/open',
    { onRequest: authenticate, preHandler: requireRole('DOCTOR') },
    async (request, reply) => {
      const { appointmentId } = request.params as { appointmentId: string }
      await openChat(appointmentId, request.currentUser.id)
      chatHub.broadcast(appointmentId, { type: 'chat.opened' })
      return reply.status(204).send()
    },
  )

  fastify.get('/ws/chats/:appointmentId', { websocket: true }, (socket, request) => {
    const { appointmentId } = request.params as { appointmentId: string }
    let session: { userId: string; role: 'DOCTOR' | 'PATIENT' } | null = null

    const authTimeout = setTimeout(() => {
      if (!session) socket.close(4401, 'Auth timeout')
    }, 5000)

    socket.on('message', async (raw) => {
      const parsed = clientEventSchema.safeParse(safeJson(raw.toString()))
      if (!parsed.success) return

      const event = parsed.data

      if (event.type === 'auth') {
        if (session) return
        try {
          const { sub } = fastify.jwt.verify<{ sub: string }>(event.token)
          const role = await getParticipantRole(appointmentId, sub)
          if (!role) return socket.close(4403, 'Forbidden')
          session = { userId: sub, role }
        } catch {
          return socket.close(4401, 'Unauthorized')
        }
        chatHub.join(appointmentId, socket)
        socket.send(JSON.stringify({ type: 'ready', isOpen: await isChatOpen(appointmentId) }))
        return
      }

      if (!session) return socket.close(4401, 'Unauthorized')

      const message = await createMessage(
        appointmentId,
        session.userId,
        session.role,
        event.content,
      )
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
  })
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text)
  } catch {
    return null
  }
}
