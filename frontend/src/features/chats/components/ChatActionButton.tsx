import { Button } from '@mantine/core'
import { useNavigate } from '@tanstack/react-router'

import ButtonLink from '../../../components/ui/ButtonLink'
import { paths } from '../../../app/paths'
import { useAuthStore } from '../../../stores/authStore'
import { useOpenChat } from '../hooks/useOpenChat'
import type { ChatStatus } from '../types'

const labels: Record<ChatStatus, string> = {
  NOT_STARTED: 'Open chat',
  OPEN: 'Join chat',
  CLOSED: 'Show chat',
}

type ChatActionButtonProps = { appointmentId: string; status: ChatStatus }

const ChatActionButton = ({ appointmentId, status }: ChatActionButtonProps) => {
  const role = useAuthStore((state) => state.user?.role)
  const navigate = useNavigate()
  const { mutate, isPending } = useOpenChat()

  if (status === 'NOT_STARTED' && role === 'DOCTOR') {
    return (
      <Button
        loading={isPending}
        onClick={() =>
          mutate(appointmentId, {
            onSuccess: () => navigate({ to: paths.CHAT, params: { appointmentId } }),
          })
        }
      >
        {labels[status]}
      </Button>
    )
  }

  return (
    <ButtonLink to={paths.CHAT} params={{ appointmentId }}>
      {labels[status]}
    </ButtonLink>
  )
}

export default ChatActionButton
