import { Button } from '@mantine/core'

import { useOpenChat } from '../hooks/useOpenChat'

const StartChatButton = ({ appointmentId }: { appointmentId: string }) => {
  const { mutate, isPending } = useOpenChat()
  return (
    <Button bg='lime.4' loading={isPending} onClick={() => mutate(appointmentId)}>
      Start chat
    </Button>
  )
}

export default StartChatButton
