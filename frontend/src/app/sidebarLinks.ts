import {
  CalendarPlus,
  ClipboardClock,
  ClipboardList,
  MessageSquareText,
  Users,
  type LucideIcon,
} from 'lucide-react'

import { paths, type AppPath } from './paths'

export interface SidebarLink {
  label: string
  to: AppPath
  icon: LucideIcon
}

export const staffNav: Record<'DOCTOR' | 'ADMIN', SidebarLink[]> = {
  DOCTOR: [
    { label: 'Dashboard', to: paths.DASHBOARD, icon: ClipboardList },
    { label: 'Appointments', to: paths.APPOINTMENTS, icon: ClipboardClock },
    { label: 'Schedule', to: paths.SCHEDULE, icon: CalendarPlus },
    { label: 'Chats', to: paths.DOCTOR_CHATS, icon: MessageSquareText },
  ],
  ADMIN: [
    { label: 'Dashboard', to: paths.DASHBOARD, icon: ClipboardList },
    { label: 'Appointments', to: paths.APPOINTMENTS, icon: ClipboardClock },
    { label: 'Doctors', to: paths.DOCTORS, icon: Users },
  ],
}
