import { Card, Group, Text } from '@mantine/core'

import { formatDateWithHour } from '../../../utils/helpers'
import ChatActionButton from './ChatActionButton'
import { palette } from '../../../styles/colors'
import { getChatStatus } from '../utils'
import type { Appointment } from '../../appointments/types'

type PatientChatCardProps = { appointment: Appointment }

const PatientChatCard = ({ appointment }: PatientChatCardProps) => {
  const { specialization, user } = appointment.slot.doctor
  const { firstName, lastName } = user

  return (
    <Card w='100%' padding='18' radius={14} withBorder bd='1px solid gray.2'>
      <Group justify='space-between' wrap='nowrap'>
        <div>
          <Text fw='600'>{`${specialization} consultation: ${firstName} ${lastName}`}</Text>
          <Text c={palette.grayText} size='xs' mt={4}>
            {formatDateWithHour(appointment.slot.date)}
          </Text>
        </div>
        <ChatActionButton appointmentId={appointment.id} status={getChatStatus(appointment.chat)} />
      </Group>
    </Card>
  )
}

export default PatientChatCard
