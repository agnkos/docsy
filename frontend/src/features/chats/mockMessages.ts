import type { ChatMessage } from './types'

export const mockMessages: ChatMessage[] = [
  {
    id: '1',
    senderRole: 'PATIENT',
    content: 'Hello doctor, I have had a headache for the last three days.',
    createdAt: '2026-12-08T09:00:00.000Z',
  },
  {
    id: '2',
    senderRole: 'DOCTOR',
    content: 'Hello! Sorry to hear that. Does it get worse at any time of the day?',
    createdAt: '2026-12-08T09:02:00.000Z',
  },
  {
    id: '3',
    senderRole: 'PATIENT',
    content: 'Mostly in the evening, after working on the computer.',
    createdAt: '2026-12-08T09:03:00.000Z',
  },
  {
    id: '4',
    senderRole: 'DOCTOR',
    content:
      'That sounds like a tension headache. Try taking regular breaks, drink more water and make sure your screen is not too bright. Are you taking any medication at the moment?',
    createdAt: '2026-12-08T09:06:00.000Z',
  },
  {
    id: '5',
    senderRole: 'PATIENT',
    content: 'Only ibuprofen, it helps a little.',
    createdAt: '2026-12-08T09:07:00.000Z',
  },
  {
    id: '6',
    senderRole: 'DOCTOR',
    content: 'Okay, that is fine for now. If it lasts longer than a week, book an in-person visit.',
    createdAt: '2026-12-08T09:09:00.000Z',
  },
  {
    id: '7',
    senderRole: 'PATIENT',
    content: 'Thank you, I will do that!',
    createdAt: '2026-12-08T09:10:00.000Z',
  },
]
