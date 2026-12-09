import { apiClient } from '../../api/client'

export const openChat = (appointmentId: string) => apiClient.post(`/chats/${appointmentId}/open`)
