import { useCallback, useEffect, useRef, useState } from 'react'

import { useAuthStore } from '../../../stores/authStore'
import type { ChatMessage } from '../types'

type ServerEvent =
  | { type: 'ready'; isOpen: boolean }
  | { type: 'chat.opened' }
  | { type: 'chat.message'; message: ChatMessage }
  | { type: 'error'; message: string }

export const useChatSocket = (appointmentId: string) => {
  const socketRef = useRef<WebSocket | null>(null)
  const [isReady, setIsReady] = useState(false)
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])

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
        setIsChatOpen(event.isOpen)
      } else if (event.type === 'chat.opened') {
        setIsChatOpen(true)
      } else if (event.type === 'chat.message') {
        setMessages((prev) => [...prev, event.message])
      }
    }

    socket.onclose = () => setIsReady(false)

    return () => socket.close()
  }, [appointmentId])

  const sendMessage = useCallback((content: string) => {
    socketRef.current?.send(JSON.stringify({ type: 'message', content }))
  }, [])

  return { isReady, isChatOpen, messages, sendMessage }
}
