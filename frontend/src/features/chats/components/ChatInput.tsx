import { useState, type KeyboardEvent } from 'react'
import { ActionIcon, Group, Textarea } from '@mantine/core'
import { SendHorizontal } from 'lucide-react'

import { palette } from '../../../styles/colors'

import classes from './ChatInput.module.css'

type ChatInputProps = {
  onSend: (content: string) => void
  isChatOpen: boolean
}

const ChatInput = ({ onSend, isChatOpen }: ChatInputProps) => {
  const [value, setValue] = useState('')
  const trimmed = value.trim()

  const send = () => {
    if (!trimmed) return
    onSend(trimmed)
    setValue('')
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key !== 'Enter' || event.shiftKey || event.nativeEvent.isComposing) return
    event.preventDefault()
    send()
  }

  return (
    <Group gap='8' wrap='nowrap' align='flex-end'>
      <Textarea
        flex={1}
        aria-label='Message'
        placeholder='Type a message...'
        autosize
        minRows={1}
        maxRows={5}
        radius={6}
        classNames={{ input: classes.input }}
        value={value}
        onChange={(event) => setValue(event.currentTarget.value)}
        onKeyDown={handleKeyDown}
      />
      <ActionIcon
        size={36}
        radius={14}
        color={palette.violet}
        aria-label='Send message'
        disabled={!trimmed || !isChatOpen}
        onClick={send}
      >
        <SendHorizontal size={18} />
      </ActionIcon>
    </Group>
  )
}

export default ChatInput
