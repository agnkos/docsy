import { useEffect, useRef } from 'react'
import { Text } from '@mantine/core'

import { palette } from '../../../styles/colors'
import { formatDateWithHour } from '../../../utils/helpers'
import type { UserRole } from '../../auth/types'
import type { ChatMessage } from '../types'

import classes from './ChatMessages.module.css'

type BubbleColors = {
  bg: string
  text: string
}

type ChatMessagesProps = {
  messages: ChatMessage[]
  currentRole?: UserRole
  ownColors?: BubbleColors
  otherColors?: BubbleColors
}

const DEFAULT_OWN_COLORS: BubbleColors = { bg: palette.violet, text: 'white' }
const DEFAULT_OTHER_COLORS: BubbleColors = { bg: palette.limeLight, text: palette.limeText }

const ChatMessages = ({
  messages,
  currentRole,
  ownColors = DEFAULT_OWN_COLORS,
  otherColors = DEFAULT_OTHER_COLORS,
}: ChatMessagesProps) => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.scrollTop = container.scrollHeight
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className={classes.container}>
        <Text c={palette.grayText} ta='center' m='auto'>
          No messages yet
        </Text>
      </div>
    )
  }

  return (
    <div ref={containerRef} className={classes.container}>
      {messages.map((message) => {
        const isOwn = message.senderRole === currentRole
        const colors = isOwn ? ownColors : otherColors

        return (
          <div key={message.id} className={`${classes.row} ${isOwn ? classes.rowOwn : ''}`}>
            <div
              className={`${classes.bubble} ${isOwn ? classes.bubbleOwn : classes.bubbleOther}`}
              style={{ backgroundColor: colors.bg, color: colors.text }}
            >
              <Text size='sm' c='inherit'>
                {message.content}
              </Text>
              <Text size='xs' ta='right' c='inherit' opacity={0.7}>
                {formatDateWithHour(message.createdAt)}
              </Text>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default ChatMessages
