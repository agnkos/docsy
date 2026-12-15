import { createFileRoute } from '@tanstack/react-router'
import ChatsPage from '../../../pages/patient/ChatsPage'

export const Route = createFileRoute('/_auth/_patient/chats')({
  component: ChatsPage,
})
