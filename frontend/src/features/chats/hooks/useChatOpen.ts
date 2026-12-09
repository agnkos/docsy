import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'

import { openChat } from '../api'
import { paths } from '../../../app/paths'

export const useOpenChat = () => {
  const navigate = useNavigate()
  return useMutation({
    mutationFn: openChat,
    onSuccess: (_, appointmentId) => navigate({ to: paths.CHAT, params: { appointmentId } }),
  })
}
