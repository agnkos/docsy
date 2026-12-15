import { useCallback, useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import { useAuthStore } from '../../../stores/authStore'
import type { ChatMessage, ChatStatus } from '../types'
import { appointmentsKeys } from '../../appointments/queryKeys'
import { chatsKeys } from '../queryKeys'

type ServerEvent =
  | { type: 'ready'; status: ChatStatus }
  | { type: 'chat.opened' }
  | { type: 'chat.closed' }
  | { type: 'chat.message'; message: ChatMessage }
  | { type: 'error'; message: string }

export const useChatSocket = (appointmentId: string) => {
  const queryClient = useQueryClient()
  const socketRef = useRef<WebSocket | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [status, setStatus] = useState<ChatStatus>('NOT_STARTED')

  useEffect(() => {
    const socket = new WebSocket(`${import.meta.env.VITE_WS_URL}/ws/chats/${appointmentId}`)
    socketRef.current = socket

    socket.onopen = () => {
      const token = useAuthStore.getState().accessToken
      socket.send(JSON.stringify({ type: 'auth', token }))
    }

    const messagesKey = chatsKeys.messages(appointmentId)

    socket.onmessage = (e) => {
      const event = JSON.parse(e.data) as ServerEvent
      if (event.type === 'ready') {
        setIsReady(true)
        setStatus(event.status)
        // Messages sent before joining the hub were not broadcast to this socket
        queryClient.invalidateQueries({ queryKey: messagesKey })
      } else if (event.type === 'chat.opened' || event.type === 'chat.closed') {
        setStatus(event.type === 'chat.opened' ? 'OPEN' : 'CLOSED')
        queryClient.invalidateQueries({ queryKey: appointmentsKeys.appointments })
        queryClient.invalidateQueries({ queryKey: appointmentsKeys.appointment(appointmentId) })
      } else if (event.type === 'chat.message') {
        // setMessages((prev) => [...prev, event.message])
        queryClient.setQueryData<ChatMessage[]>(messagesKey, (old = []) =>
          old.some((message) => message.id === event.message.id) ? old : [...old, event.message],
        )
        // An in-flight fetch would overwrite this message when it resolves
        if (queryClient.isFetching({ queryKey: messagesKey }) > 0) {
          queryClient.invalidateQueries({ queryKey: messagesKey })
        }
      }
    }

    socket.onclose = () => setIsReady(false)

    return () => socket.close()
  }, [appointmentId, queryClient])

  const sendMessage = useCallback((content: string) => {
    socketRef.current?.send(JSON.stringify({ type: 'message', content }))
  }, [])

  return { isReady, status, sendMessage }
}
