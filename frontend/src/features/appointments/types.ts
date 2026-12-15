import type { AppointmentChat } from '../chats/types'

export type SlotType = 'IN_PERSON' | 'CHAT'

export type AvailableSlot = {
  id: string
  date: string
  address: string
  booked: boolean
  doctor: {
    id: string
    specialization: string
    user: {
      firstName: string
      lastName: string
    }
  }
  type: SlotType
}

export type CreateAppointmentBody = {
  slotId: string
}

export type Appointment = {
  id: string
  conducted: boolean
  cancelled: boolean
  description: string | null
  recommendations: string | null
  slot: {
    id: string
    date: string
    address: string
    doctor: {
      id: string
      specialization: string
      user: {
        firstName: string
        lastName: string
      }
    }
    type: SlotType
  }
  chat: AppointmentChat
}

export type DoctorAppointment = {
  id: string
  conducted: boolean
  cancelled: boolean
  description?: string | null
  recommendations?: string | null
  slot: {
    id: string
    date: string
    address: string
    type: SlotType
  }
  patient: {
    id: string
    user: {
      firstName: string
      lastName: string
    }
  }
  chat: AppointmentChat
}

export type DoctorAppointmentsParams = {
  conducted?: boolean
  sortOrder: 'asc' | 'desc'
  limit?: number
  type?: SlotType
}

export type AppointmentDetail = Appointment & {
  patient: DoctorAppointment['patient']
}

export type AppointmentsPage = {
  items: AppointmentDetail[]
  total: number
}

export type AppointmentSortBy =
  'date' | 'patientFirstName' | 'patientLastName' | 'doctorFirstName' | 'doctorLastName'

export type AppointmentsListParams = {
  patient?: string
  doctor?: string
  conducted?: boolean
  cancelled?: boolean
  sortBy: AppointmentSortBy
  sortOrder: 'asc' | 'desc'
  dateFrom?: string
  dateTo?: string
}

export type UpdateAppointmentBody = {
  conducted: boolean
  description: string
  recommendations: string
}
