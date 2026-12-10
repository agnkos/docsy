import { getRouteApi } from '@tanstack/react-router'
import { Stack, Text } from '@mantine/core'

import ChatHeader from '../../features/chats/components/ChatHeader'
import ChatInput from '../../features/chats/components/ChatInput'
import ChatMessages from '../../features/chats/components/ChatMessages'
import { useAppointment } from '../../features/appointments/hooks/useAppointment'
import { LoadingSpinner } from '../../components/ui/LoadingSpinner'
import { paths } from '../../app/paths'
import { useAuthStore } from '../../stores/authStore'
import { palette } from '../../styles/colors'
import { getApiErrorMessage } from '../../api/getApiErrorMesage'
import { useChatSocket } from '../../features/chats/hooks/useChatSocket'
import { useChatMessages } from '../../features/chats/hooks/useChatMessages'

import classes from './ChatPage.module.css'

const route = getRouteApi('/_auth/chats/$appointmentId')

const ChatPage = () => {
  const { appointmentId } = route.useParams()
  const user = useAuthStore((state) => state.user)
  const { data: appointment, isLoading, isError, error } = useAppointment(appointmentId)
  const { isReady, isChatOpen, sendMessage } = useChatSocket(appointmentId)
  const { data: messages = [] } = useChatMessages(appointmentId)

  if (isLoading) return <LoadingSpinner />
  if (isError || !appointment) return <Text c={palette.alert}>{getApiErrorMessage(error)}</Text>

  return (
    <Stack className={classes.root} gap='16'>
      <ChatHeader
        patientName={`${appointment.patient.user.firstName} ${appointment.patient.user.lastName}`}
        date={appointment.slot.date}
        backTo={user?.role === 'DOCTOR' ? paths.DOCTOR_CHATS : paths.PATIENT_CHATS}
      />
      <ChatMessages messages={messages} currentRole={user?.role} />
      {!isReady && <Text size='sm'>Connecting…</Text>}
      {isReady && !isChatOpen && <Text size='sm'>Waiting for the doctor to start the chat…</Text>}
      <ChatInput onSend={sendMessage} />
    </Stack>
  )
}

export default ChatPage
