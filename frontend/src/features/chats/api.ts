import { apiClient } from '../../api/client'
import type { ChatMessage } from './types'

export const openChat = (appointmentId: string) => apiClient.post(`/chats/${appointmentId}/open`)

export const closeChat = (appointmentId: string) => apiClient.post(`/chats/${appointmentId}/close`)

export const getMessagesByChatId = (appointmentId: string) =>
  apiClient.get<ChatMessage[]>(`/chats/${appointmentId}`).then((r) => r.data)
