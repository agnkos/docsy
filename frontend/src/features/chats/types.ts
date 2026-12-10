export type ChatSenderRole = 'PATIENT' | 'DOCTOR'

export type ChatMessage = {
  id: string
  senderRole: ChatSenderRole
  content: string
  createdAt: string
}

export type ChatStatus = 'NOT_STARTED' | 'OPEN' | 'CLOSED'

export type AppointmentChat = { isOpen: boolean; openedAt: string | null } | null
