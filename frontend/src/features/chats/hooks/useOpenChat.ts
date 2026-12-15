import { useMutation, useQueryClient } from '@tanstack/react-query'

import { openChat } from '../api'
import { appointmentsKeys } from '../../appointments/queryKeys'

export const useOpenChat = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: openChat,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: appointmentsKeys.appointments }),
  })
}
