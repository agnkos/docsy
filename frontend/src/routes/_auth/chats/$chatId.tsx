import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth/chats/$chatId')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/_auth/chats/$chatId"!</div>
}
