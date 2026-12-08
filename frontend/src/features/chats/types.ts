export type ChatSenderRole = 'PATIENT' | 'DOCTOR'

export type ChatMessage = {
  id: string
  senderRole: ChatSenderRole
  content: string
  createdAt: string
}
