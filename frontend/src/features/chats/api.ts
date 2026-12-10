import { apiClient } from '../../api/client'

export const openChat = (appointmentId: string) => apiClient.post(`/chats/${appointmentId}/open`)

export const getMessagesByChatId = (appointmentId: string) =>
  apiClient.get(`/chats/${appointmentId}`).then((r) => r.data)
