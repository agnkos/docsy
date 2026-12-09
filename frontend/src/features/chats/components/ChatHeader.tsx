import { Button, Card, Group, Text } from '@mantine/core'
import { Link } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'

import { palette } from '../../../styles/colors'
import { formatDateWithHour } from '../../../utils/helpers'
import { paths } from '../../../app/paths'

type ChatHeaderProps = {
  patientName: string
  date: string
  backTo: typeof paths.DOCTOR_CHATS | typeof paths.PATIENT_CHATS
}

const ChatHeader = ({ patientName, date, backTo }: ChatHeaderProps) => {
  return (
    <>
      <Button
        component={Link}
        to={backTo}
        variant='subtle'
        color='gray'
        c={palette.ink}
        px='xs'
        w='fit-content'
        mr='auto'
        mb='12'
        leftSection={<ArrowLeft size={20} />}
      >
        Back to chats
      </Button>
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
