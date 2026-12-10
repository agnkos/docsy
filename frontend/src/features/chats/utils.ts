import type { AppointmentChat, ChatStatus } from './types'

export const getChatStatus = (chat: AppointmentChat): ChatStatus => {
  if (chat?.isOpen) return 'OPEN'
  return chat?.openedAt ? 'CLOSED' : 'NOT_STARTED'
}
