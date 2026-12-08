import { getRouteApi } from '@tanstack/react-router'
import { Text } from '@mantine/core'

import ChatHeader from '../../features/chats/components/ChatHeader'
import ChatInput from '../../features/chats/components/ChatInput'
import ChatMessages from '../../features/chats/components/ChatMessages'
import { useAppointment } from '../../features/appointments/hooks/useAppointment'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { paths } from '../../app/paths'
import { useAuthStore } from '../../stores/authStore'
import { palette } from '../../styles/colors'
import { getApiErrorMessage } from '../../api/getApiErrorMesage'

const route = getRouteApi('/_auth/chats/$appointmentId')

const ChatPage = () => {
  const { appointmentId } = route.useParams()
  const user = useAuthStore((state) => state.user)
  const { data: appointment, isLoading, isError, error } = useAppointment(appointmentId)

  if (isLoading) return <LoadingSpinner />
  if (isError || !appointment) return <Text c={palette.alert}>{getApiErrorMessage(error)}</Text>

  return (
    <>
      <ChatHeader
        patientName={`${appointment.patient.user.firstName} ${appointment.patient.user.lastName}`}
        date={appointment.slot.date}
        backTo={user?.role === 'DOCTOR' ? paths.DOCTOR_CHATS : paths.PATIENT_CHATS}
      />
      <ChatMessages />
      <ChatInput />
    </>
  )
}

export default ChatPage
