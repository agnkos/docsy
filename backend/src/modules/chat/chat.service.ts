import { prisma } from '../../db/prisma'
import { ForbiddenError, NotFoundError } from '../../errors/http-error'

export type ParticipantRole = 'DOCTOR' | 'PATIENT'
export type ChatStatus = 'NOT_STARTED' | 'OPEN' | 'CLOSED'

export async function getParticipantRole(appointmentId: string, userId: string) {
  const appointment = await prisma.appointment.findUnique({
    where: { id: appointmentId },
    select: {
      cancelled: true,
      patient: { select: { userId: true } },
      slot: { select: { type: true, doctor: { select: { userId: true } } } },
    },
  })
  if (!appointment || appointment.cancelled || appointment.slot.type !== 'CHAT') return null
  if (appointment.slot.doctor.userId === userId) return 'DOCTOR' as const
  if (appointment.patient.userId === userId) return 'PATIENT' as const
  return null
}

export async function openChat(appointmentId: string, doctorUserId: string) {
  const role = await getParticipantRole(appointmentId, doctorUserId)
  if (role === null) throw new NotFoundError('Appointment not found')
  if (role !== 'DOCTOR') throw new ForbiddenError('Only the doctor can start the chat')

  return prisma.chat.upsert({
    where: { appointmentId },
    create: { appointmentId, isOpen: true, openedAt: new Date() },
    update: { isOpen: true, openedAt: new Date(), closedAt: null },
  })
}

export async function isChatOpen(appointmentId: string) {
  const chat = await prisma.chat.findUnique({ where: { appointmentId }, select: { isOpen: true } })
  return chat?.isOpen ?? false
}

export async function closeChat(appointmentId: string, doctorUserId: string) {
  const role = await getParticipantRole(appointmentId, doctorUserId)
  if (role === null) throw new NotFoundError('Appointment not found')
  if (role !== 'DOCTOR') throw new ForbiddenError('Only the doctor can close the chat')

  const { count } = await prisma.chat.updateMany({
    where: { appointmentId, isOpen: true },
    data: { isOpen: false, closedAt: new Date() },
  })
  return count > 0
}

export async function getChatStatus(appointmentId: string): Promise<ChatStatus> {
  const chat = await prisma.chat.findUnique({
    where: { appointmentId },
    select: { isOpen: true, openedAt: true },
  })
  if (chat?.isOpen) return 'OPEN'
  return chat?.openedAt ? 'CLOSED' : 'NOT_STARTED'
}

export async function createMessage(
  appointmentId: string,
  senderId: string,
  senderRole: ParticipantRole,
  content: string,
) {
  const chat = await prisma.chat.findUnique({ where: { appointmentId } })
  if (!chat?.isOpen) return null
  return prisma.chatMessage.create({
    data: { chatId: chat.id, senderId, senderRole, content },
  })
}

const getMessagesByChatId = async (appointmentId: string, userId: string) => {
  const role = await getParticipantRole(appointmentId, userId)
  if (role === null) throw new NotFoundError('Appointment not found')

  const chat = await prisma.chat.findUnique({
    where: { appointmentId },
    select: { id: true },
  })
  if (!chat) return []

  return prisma.chatMessage.findMany({
    where: { chatId: chat.id },
    orderBy: { createdAt: 'asc' },
  })
}

export const chatService = {
  getMessagesByChatId,
}
