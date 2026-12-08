import { createFileRoute } from '@tanstack/react-router'
import ChatPage from '../../../pages/shared/ChatPage'

export const Route = createFileRoute('/_auth/chats/$appointmentId')({
  component: ChatPage,
})
