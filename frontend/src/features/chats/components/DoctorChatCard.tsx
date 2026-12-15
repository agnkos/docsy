import { Card, Group, Text } from '@mantine/core'

import { palette } from '../../../styles/colors'
import { formatDateWithHour } from '../../../utils/helpers'
import ChatActionButton from './ChatActionButton'
import type { ChatStatus } from '../types'

type DoctorsChatCardProps = {
  patientName: string
  date: string
  appointmentId: string
  status: ChatStatus
}

const DoctorChatCard = ({ patientName, date, appointmentId, status }: DoctorsChatCardProps) => {
  return (
    <Card w='100%' padding='18' radius={14} withBorder bd='1px solid gray.2'>
      <Group justify='space-between' wrap='nowrap'>
        <div>
          <Text fw='600'>{patientName}</Text>
          <Text c={palette.grayText} size='xs' mt={4}>
            {formatDateWithHour(date)}
          </Text>
        </div>
        <ChatActionButton appointmentId={appointmentId} status={status} />
      </Group>
    </Card>
  )
}

export default DoctorChatCard
