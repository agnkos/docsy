import { Button, Card, Group, Text } from '@mantine/core'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { palette } from '../../../styles/colors'
import { formatDateWithHour } from '../../../utils/helpers'
import { paths } from '../../../app/paths'
import { useCloseChat } from '../hooks/useCloseChat'
import { useOpenChat } from '../hooks/useOpenChat'
import type { ChatStatus } from '../types'
import { useAuthStore } from '../../../stores/authStore'

type ChatHeaderProps = {
  patientName: string
  date: string
  backTo: typeof paths.DOCTOR_CHATS | typeof paths.PATIENT_CHATS
  appointmentId: string
  status: ChatStatus
}

const ChatHeader = ({ patientName, date, backTo, appointmentId, status }: ChatHeaderProps) => {
  const role = useAuthStore((state) => state.user?.role)
  const { mutate: close, isPending: isClosing } = useCloseChat()
  const { mutate: reopen, isPending: isReopening } = useOpenChat()

  return (
    <>
      <Group justify='space-between'>
        <Button
          component={Link}
          to={backTo}
          variant='subtle'
          color='gray'
          c={palette.ink}
          px='xs'
          w='fit-content'
          mr='auto'
          leftSection={<ArrowLeft size={20} />}
        >
          Back to chats
        </Button>
        {role === 'DOCTOR' && status === 'OPEN' && (
          <Button
            variant='light'
            color='red'
            loading={isClosing}
            onClick={() => close(appointmentId)}
          >
            Close chat
          </Button>
        )}
        {role === 'DOCTOR' && status === 'CLOSED' && (
          <Button variant='light' loading={isReopening} onClick={() => reopen(appointmentId)}>
            Reopen chat
          </Button>
        )}
      </Group>
      <Card w='100%' px='18' py='8' radius={6} withBorder bd='1px solid gray.2'>
        <Group justify='space-between' wrap='nowrap' flex={1} miw={0}>
          <Group gap='4'>
            <Text>Chat with:</Text>
            <Text fw='600' truncate>
              {patientName}
            </Text>
          </Group>
          <Text c={palette.grayText} size='xs'>
            {formatDateWithHour(date)}
          </Text>
        </Group>
      </Card>
    </>
  )
}

export default ChatHeader
