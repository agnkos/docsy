import { Box, Card, Flex, Group, Text } from '@mantine/core'
import { Pencil } from 'lucide-react'

import type { DoctorAppointment } from '../../types'
import { palette } from '../../../../styles/colors'
import { paths } from '../../../../app/paths'
import ButtonLink from '../../../../components/ui/ButtonLink'
import ChatActionButton from '../../../chats/components/ChatActionButton'
import { getChatStatus } from '../../../chats/utils'

import classes from './DoctorAppointmentCard.module.css'

type DoctorAppointmentCardProps = {
  appointment: DoctorAppointment
  variant: 'upcoming' | 'recent'
}

const DoctorAppointmentCard = ({ appointment, variant }: DoctorAppointmentCardProps) => {
  return (
    <Card
      w='100%'
      padding='18'
      withBorder
      lh={1}
      orientation='horizontal'
      className={`${classes.card} ${classes[variant]}`}
    >
      <Card.Section className={`${classes[`${variant}Box`]}`} px='8'>
        <Flex align='center' justify='center' w='100%' h='100%'>
          <Text fw='600'>
            {new Date(appointment.slot.date).toLocaleTimeString('en-US', {
              hour: 'numeric',
              minute: '2-digit',
            })}
          </Text>
        </Flex>
      </Card.Section>
      <Card.Section inheritPadding px='18' flex={1}>
        <Group justify='space-between' className={classes.cardContent}>
          <Box>
            <Group gap='2'>
              <Text fw='600'>
                {appointment.patient.user.firstName} {appointment.patient.user.lastName}
              </Text>
            </Group>
            <Text c={palette.grayText} size='xs'>
              {appointment.slot.address}
            </Text>
          </Box>
          <Group className={classes.editButton} gap='8'>
            <ButtonLink
              leftSection={<Pencil size={16} />}
              variant='light'
              to={paths.APPOINTMENT}
              params={{ appointmentId: appointment.id }}
            >
              Edit
            </ButtonLink>
            {appointment.slot.type === 'CHAT' && (
              <ChatActionButton
                appointmentId={appointment.id}
                status={getChatStatus(appointment.chat)}
              />
            )}
          </Group>
        </Group>
      </Card.Section>
    </Card>
  )
}

export default DoctorAppointmentCard
