import { Badge, Box, Card, Group, Stack, Text } from '@mantine/core'

import type { Appointment } from '../../types'
import { paths } from '../../../../app/paths'
import ButtonLink from '../../../../components/ui/ButtonLink'
import AppointmentActionButtons from '../shared/AppointmentActionButtons'

import classes from './AppointmentCard.module.css'

type AppointmentCardProps = {
  appointment: Appointment
  variant: 'upcoming' | 'recent'
}

export const AppointmentCard = ({ appointment, variant }: AppointmentCardProps) => {
  const date = new Date(appointment.slot.date)

  return (
    <>
      <Card
        w='100%'
        padding='18'
        withBorder
        lh={1}
        className={`${classes.card} ${classes[variant]}`}
      >
        <Stack>
          <Group justify='space-between'>
            <Stack gap='6'>
              <Text lh={1} fw='700'>
                {appointment.slot.doctor.user.firstName} {appointment.slot.doctor.user.lastName}
              </Text>
              <Text lh={1} c='grayText' size='13.5' mb='2'>
                {appointment.slot.doctor.specialization}
              </Text>
              {appointment.slot.type === 'CHAT' ? (
                <Badge
                  color='violet.6'
                  variant='gradient'
                  gradient={{ from: 'violet.5', to: 'lime.3', deg: 90 }}
                >
                  Chat
                </Badge>
              ) : (
                <Text lh={1} textWrap='wrap'>
                  {appointment.slot.address}
                </Text>
              )}
            </Stack>

            <Box className={`${classes.dateBox} ${classes[`${variant}Box`]}`}>
              <Box className={classes.date}>
                <Text className={classes.day}>{date.getDate()}</Text>
                <Text className={classes.month}>
                  {date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </Text>
              </Box>
              <Text className={classes.time}>
                {date.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </Text>
            </Box>
          </Group>
          {appointment.conducted !== true && <AppointmentActionButtons appointment={appointment} />}
          {appointment.conducted == true && (
            <Group justify='end'>
              <ButtonLink
                variant='default'
                to={paths.APPOINTMENT}
                params={{ appointmentId: appointment.id }}
              >
                Details
              </ButtonLink>
            </Group>
          )}
        </Stack>
      </Card>
      {/* <AlertDialog
        content='Are you sure you want to cancel the visit?'
        open={openAlertDialog}
        handleClose={handleCloseAlertDialog}
        confirmBtnText='Yes'
        closeBtnText='No'
        action={() => cancelAppointment(appointment.id)}
        icon={<CircleAlert />}
      /> */}
    </>
  )
}
