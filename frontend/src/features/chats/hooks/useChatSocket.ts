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

    socket.onmessage = (e) => {
      const event = JSON.parse(e.data) as ServerEvent
      if (event.type === 'ready') {
        setIsReady(true)
        setStatus(event.status)
      } else if (event.type === 'chat.opened' || event.type === 'chat.closed') {
        setStatus(event.type === 'chat.opened' ? 'OPEN' : 'CLOSED')
        queryClient.invalidateQueries({ queryKey: appointmentsKeys.appointments })
        queryClient.invalidateQueries({ queryKey: appointmentsKeys.appointment(appointmentId) })
      } else if (event.type === 'chat.message') {
        // setMessages((prev) => [...prev, event.message])
        queryClient.setQueryData<ChatMessage[]>(chatsKeys.messages(appointmentId), (old = []) =>
          old.some((message) => message.id === event.message.id) ? old : [...old, event.message],
        )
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
