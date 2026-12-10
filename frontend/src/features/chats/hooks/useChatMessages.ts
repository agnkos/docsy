import { useQuery } from '@tanstack/react-query'

import { getMessagesByChatId } from '../api'
import { chatsKeys } from '../queryKeys'

export const useChatMessages = (appointmentId: string) => {
  return useQuery({
    queryKey: chatsKeys.messages(appointmentId),
    queryFn: () => getMessagesByChatId(appointmentId),
    enabled: !!appointmentId,
  })
}
