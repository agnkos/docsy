import { FastifyPluginAsyncZod } from 'fastify-type-provider-zod'
import { z } from 'zod'

import { Role } from '../../../generated/prisma/enums'
import { authenticate } from '../../middleware/authenticate'
import { requireRole } from '../../middleware/requireRole'
import { chatController } from './chat.controller'
import { chatParamsSchema, chatResponseSchema } from './chat.schemas'

export const chatRoutes: FastifyPluginAsyncZod = async (fastify) => {
  fastify.post(
    '/chats/:appointmentId/open',
    {
      onRequest: authenticate,
      preHandler: requireRole(Role.DOCTOR),
      schema: {
        params: chatParamsSchema,
        response: { 204: z.null() },
      },
    },
    chatController.openChat,
  )

  fastify.post(
    '/chats/:appointmentId/close',
    {
      onRequest: authenticate,
      preHandler: requireRole(Role.DOCTOR),
      schema: {
        params: chatParamsSchema,
        response: { 204: z.null() },
      },
    },
    chatController.closeChat,
  )

  fastify.get(
    '/ws/chats/:appointmentId',
    { websocket: true, schema: { params: chatParamsSchema } },
    chatController.chatSocket,
  )

  fastify.get(
    '/chats/:appointmentId',
    {
      onRequest: authenticate,
      preHandler: requireRole(Role.DOCTOR, Role.PATIENT),
      schema: {
        params: chatParamsSchema,
        response: { 200: chatResponseSchema },
      },
    },
    chatController.getMessagesByChatId,
  )
}
