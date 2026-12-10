import { useMutation, useQueryClient } from '@tanstack/react-query'

import { closeChat } from '../api'
import { appointmentsKeys } from '../../appointments/queryKeys'

export const useCloseChat = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: closeChat,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: appointmentsKeys.appointments }),
  })
}
