import { Stack, Text } from '@mantine/core'

import { LoadingSpinner } from '../../../components/ui/LoadingSpinner'
import { useDoctorAppointments } from '../../appointments/hooks/useDoctorAppointments'
import DoctorChatCard from './DoctorChatCard'
import { palette } from '../../../styles/colors'
import { getApiErrorMessage } from '../../../api/getApiErrorMesage'
import { getChatStatus } from '../utils'

const DoctorChatsList = () => {
  const {
    data: chats,
    isPending,
    isError,
    error,
  } = useDoctorAppointments({
    type: 'CHAT',
    sortOrder: 'asc',
    limit: 100,
  })

  if (isPending) return <LoadingSpinner />
  if (isError) return <Text c={palette.alert}>{getApiErrorMessage(error)}</Text>
  if (chats.length === 0) return <Text>No chats yet.</Text>

  return (
    <Stack gap='12' w='100%' maw={600} mx='auto'>
      {chats.map((appointment) => (
        <DoctorChatCard
          key={appointment.id}
          patientName={`${appointment.patient.user.firstName} ${appointment.patient.user.lastName}`}
          date={appointment.slot.date}
          appointmentId={appointment.id}
          status={getChatStatus(appointment.chat)}
        />
      ))}
    </Stack>
  )
}

export default DoctorChatsList
