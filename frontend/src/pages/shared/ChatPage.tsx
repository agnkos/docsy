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
import { mockMessages } from '../../features/chats/mockMessages'

import classes from './ChatPage.module.css'
import { useState } from 'react'
import type { ChatMessage } from '../../features/chats/types'

const route = getRouteApi('/_auth/chats/$appointmentId')

const ChatPage = () => {
  const { appointmentId } = route.useParams()
  const user = useAuthStore((state) => state.user)
  const { data: appointment, isLoading, isError, error } = useAppointment(appointmentId)
  const [messages, setMessages] = useState<ChatMessage[]>(mockMessages)

  const handleSend = (content: string) => {
    const senderRole = user?.role
    if (senderRole !== 'PATIENT' && senderRole !== 'DOCTOR') return
    setMessages((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        senderRole,
        content,
        createdAt: new Date().toISOString(),
      },
    ])
  }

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
      <ChatInput onSend={handleSend} />
    </Stack>
  )
}

export default ChatPage
