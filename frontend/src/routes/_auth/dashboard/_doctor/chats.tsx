import { createFileRoute } from '@tanstack/react-router'
import ChatsPage from '../../../../pages/doctor/ChatsPage'

export const Route = createFileRoute('/_auth/dashboard/_doctor/chats')({
  component: ChatsPage,
})
