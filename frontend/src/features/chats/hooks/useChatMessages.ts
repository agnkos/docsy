import { useQuery } from '@tanstack/react-query'
import { getMessagesByChatId } from '../api'

export const useChatMessages = (id: string) => {
  return useQuery({
    queryKey: ['chat', id],
    queryFn: () => getMessagesByChatId(id),
    enabled: !!id,
  })
}
