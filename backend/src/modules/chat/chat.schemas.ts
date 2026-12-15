import { z } from 'zod'

export const chatParamsSchema = z.object({ appointmentId: z.uuid() })

export type ChatParams = z.infer<typeof chatParamsSchema>

export const clientEventSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('auth'), token: z.string() }),
  z.object({ type: z.literal('message'), content: z.string().trim().min(1).max(2000) }),
])

export const chatMessageSchema = z.object({
  id: z.string(),
  senderRole: z.enum(['PATIENT', 'DOCTOR']),
  content: z.string(),
  createdAt: z.date(),
})

export const chatResponseSchema = z.array(chatMessageSchema)
