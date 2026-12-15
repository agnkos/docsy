import { Stack, Text } from '@mantine/core'

import { LoadingSpinner } from '../../../components/ui/LoadingSpinner'
import { useAppointments } from '../../appointments/hooks/useAppointments'
import { getApiErrorMessage } from '../../../api/getApiErrorMesage'
import { palette } from '../../../styles/colors'
import PatientChatCard from './PatientChatCard'

const PatientChatList = () => {
  const { isPending, isError, data: appointments, error } = useAppointments()
  const chats = appointments?.filter((appointment) => appointment.slot.type === 'CHAT')

  if (isPending) {
    return <LoadingSpinner />
  }

  if (isError) {
    return <Text c={palette.alert}>{getApiErrorMessage(error)}</Text>
  }

  return (
    <Stack gap='12' w='100%' maw={600} mx='auto'>
      {chats?.map((chat) => (
        <PatientChatCard appointment={chat} key={chat.id} />
      ))}
    </Stack>
  )
}

export default PatientChatList
