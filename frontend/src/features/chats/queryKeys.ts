export const chatsKeys = {
  messages: (appointmentId: string) => ['chat', appointmentId] as const,
}
