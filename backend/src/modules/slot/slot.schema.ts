import { z } from 'zod'
import { SlotType } from '../../../generated/prisma/enums'

export const slotsQuerySchema = z.object({
  specialization: z.string().min(1).optional(),
  type: z.enum(SlotType).optional(),
})

export type SlotsQuery = z.infer<typeof slotsQuerySchema>

export const hasAddressMatchingType = ({
  type,
  address,
}: {
  type: SlotType
  address: string | null
}) => (type === SlotType.CHAT ? address === null : address !== null)

export const slotResponseSchema = z
  .object({
    id: z.uuid(),
    date: z.date(),
    type: z.enum(SlotType),
    address: z.string().nullable(),
    booked: z.boolean(),
    doctor: z.object({
      id: z.uuid(),
      specialization: z.string(),
      user: z.object({
        firstName: z.string(),
        lastName: z.string(),
      }),
    }),
  })
  .refine(hasAddressMatchingType, {
    message: 'Address is required for in-person slots and must be empty for chat slots',
    path: ['address'],
  })

export type SlotResponse = z.infer<typeof slotResponseSchema>

export const slotsResponseSchema = z.array(slotResponseSchema)

export type SlotsResponse = z.infer<typeof slotsResponseSchema>

export const slotIdParamsSchema = z.object({ id: z.uuid() })

export type SlotIdParams = z.infer<typeof slotIdParamsSchema>

export const updateSlotBodySchema = z.object({
  booked: z.boolean(),
})

export type UpdateSlotBody = z.infer<typeof updateSlotBodySchema>
