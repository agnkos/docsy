import * as bcrypt from 'bcrypt'
import { prisma } from '../src/db/prisma'

const ADDRESS = '123 Health St, Springfield'
const SLOT_HOURS_UTC = [9, 10, 11, 13, 14]
const TODAY = '2026-11-13'
const CHAT_HOURS_UTC = [15, 16]

const weekdays = (from: string, to: string) => {
  const days: string[] = []
  for (
    let d = new Date(`${from}T00:00:00Z`);
    d <= new Date(`${to}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + 1)
  ) {
    if (d.getUTCDay() !== 0 && d.getUTCDay() !== 6) days.push(d.toISOString().slice(0, 10))
  }
  return days
}

const SLOT_DAYS = weekdays('2026-09-14', '2026-11-27')

const slotDate = (day: string, hour: number) =>
  new Date(`${day}T${String(hour).padStart(2, '0')}:00:00.000Z`)

// Appointments seeded only for dr.smith: [day, hour, state]
const smithAppointments: [string, number, 'conducted' | 'booked' | 'cancelled'][] = [
  ['2026-10-19', 9, 'conducted'],
  ['2026-10-19', 10, 'conducted'],
  ['2026-10-20', 11, 'conducted'],
  ['2026-10-21', 9, 'cancelled'],
  ['2026-10-21', 13, 'conducted'],
  ['2026-10-22', 10, 'conducted'],
  ['2026-10-23', 9, 'conducted'],
  ['2026-10-23', 14, 'booked'],
  ['2026-10-26', 9, 'booked'],
  ['2026-10-26', 10, 'booked'],
  ['2026-10-27', 11, 'booked'],
  ['2026-10-27', 13, 'cancelled'],
  ['2026-10-28', 9, 'booked'],
  ['2026-10-29', 14, 'booked'],
  ['2026-10-30', 10, 'booked'],
  ['2026-11-02', 9, 'booked'],
  ['2026-11-03', 11, 'booked'],
]

type ChatState = 'conducted' | 'booked' | 'open' | 'cancelled'

// Chat appointments seeded only for dr.smith: [day, hour, state]
// booked = chat not started yet, open = chat started and in progress
const smithChatAppointments: [string, number, ChatState][] = [
  ['2026-11-10', 15, 'conducted'],
  ['2026-11-11', 16, 'conducted'],
  ['2026-11-16', 15, 'booked'],
  ['2026-11-17', 16, 'open'],
  ['2026-11-18', 15, 'cancelled'],
  ['2026-11-19', 16, 'booked'],
]

const MINUTE_MS = 60 * 1000

const chatConversation = [
  { from: 'PATIENT', content: 'Hello doctor, thank you for seeing me.' },
  { from: 'DOCTOR', content: 'Hello! What can I help you with today?' },
  { from: 'PATIENT', content: 'I have had a mild headache for a few days.' },
  { from: 'DOCTOR', content: 'I see. Does it get worse in the evening?' },
] as const

SLOT_DAYS.forEach((day, d) => {
  SLOT_HOURS_UTC.forEach((hour, h) => {
    if ((d + h) % 5 === 1 || (d + h) % 5 === 3) return
    const past = day < TODAY
    const cancelled = past ? (d + h) % 7 === 0 : (d + h) % 6 === 0
    smithAppointments.push([day, hour, cancelled ? 'cancelled' : past ? 'conducted' : 'booked'])
  })
})

async function main() {
  const userHash = await bcrypt.hash('password123', 12)

  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      firstName: 'Admin',
      lastName: 'Docsy',
      passwordHash: await bcrypt.hash('admin123', 12),
      role: 'ADMIN',
    },
  })

  const patientsData = [
    { email: 'user@example.com', firstName: 'John', lastName: 'Doe' },
    { email: 'anna.kowalska@example.com', firstName: 'Anna', lastName: 'Kowalska' },
    { email: 'tom.wilson@example.com', firstName: 'Tom', lastName: 'Wilson' },
    { email: 'maria.garcia@example.com', firstName: 'Maria', lastName: 'Garcia' },
    { email: 'peter.novak@example.com', firstName: 'Peter', lastName: 'Novak' },
    { email: 'sara.miller@example.com', firstName: 'Sara', lastName: 'Miller' },
    { email: 'luke.evans@example.com', firstName: 'Luke', lastName: 'Evans' },
  ]

  const patients = []
  for (const p of patientsData) {
    const patientUser = await prisma.user.upsert({
      where: { email: p.email },
      update: {},
      create: { ...p, passwordHash: userHash },
    })
    patients.push(
      await prisma.patient.upsert({
        where: { userId: patientUser.id },
        update: {},
        create: { userId: patientUser.id },
      }),
    )
  }

  const doctorsData = [
    {
      email: 'dr.smith@example.com',
      firstName: 'Alice',
      lastName: 'Smith',
      specialization: 'Cardiology',
    },
    {
      email: 'dr.jones@example.com',
      firstName: 'Bob',
      lastName: 'Jones',
      specialization: 'Dermatology',
    },
    {
      email: 'dr.nowak@example.com',
      firstName: 'Carla',
      lastName: 'Nowak',
      specialization: 'Neurology',
    },
    {
      email: 'dr.lee@example.com',
      firstName: 'David',
      lastName: 'Lee',
      specialization: 'Pediatrics',
    },
    {
      email: 'dr.brown@example.com',
      firstName: 'Emma',
      lastName: 'Brown',
      specialization: 'Orthopedics',
    },
  ]

  for (const d of doctorsData) {
    const doctorUser = await prisma.user.upsert({
      where: { email: d.email },
      update: {},
      create: {
        email: d.email,
        firstName: d.firstName,
        lastName: d.lastName,
        passwordHash: userHash,
        role: 'DOCTOR',
      },
    })

    const doctor = await prisma.doctor.upsert({
      where: { userId: doctorUser.id },
      update: {},
      create: {
        userId: doctorUser.id,
        specialization: d.specialization,
      },
    })

    const existing = await prisma.slot.findMany({
      where: { doctorId: doctor.id },
      select: { date: true },
    })
    const existingTimes = new Set(existing.map((s) => s.date.getTime()))
    const slotsToSeed = [
      ...SLOT_DAYS.flatMap((day) =>
        SLOT_HOURS_UTC.map((hour) => ({
          date: slotDate(day, hour),
          type: 'IN_PERSON' as const,
          address: ADDRESS,
        })),
      ),
      ...SLOT_DAYS.flatMap((day) =>
        CHAT_HOURS_UTC.map((hour) => ({
          date: slotDate(day, hour),
          type: 'CHAT' as const,
          address: null,
        })),
      ),
    ]
    const newSlots = slotsToSeed
      .filter(({ date }) => !existingTimes.has(date.getTime()))
      .map((slot) => ({ doctorId: doctor.id, ...slot }))
    if (newSlots.length > 0) {
      await prisma.slot.createMany({ data: newSlots })
    }

    if (d.email !== 'dr.smith@example.com') continue

    for (const [i, [day, hour, state]] of smithAppointments.entries()) {
      const slot = await prisma.slot.findFirst({
        where: { doctorId: doctor.id, date: slotDate(day, hour) },
      })
      if (!slot) continue

      const hasAppointment = await prisma.appointment.count({ where: { slotId: slot.id } })
      if (hasAppointment > 0) continue

      await prisma.appointment.create({
        data: {
          slotId: slot.id,
          patientId: patients[i % patients.length].id,
          conducted: state === 'conducted',
          cancelled: state === 'cancelled',
        },
      })
      await prisma.slot.update({
        where: { id: slot.id },
        data: { booked: state !== 'cancelled' },
      })
    }
    for (const [i, [day, hour, state]] of smithChatAppointments.entries()) {
      const slot = await prisma.slot.findFirst({
        where: { doctorId: doctor.id, date: slotDate(day, hour), type: 'CHAT' },
      })
      if (!slot) continue

      const hasAppointment = await prisma.appointment.count({ where: { slotId: slot.id } })
      if (hasAppointment > 0) continue

      const patient = patients[i % patients.length]
      const hasConversation = state === 'conducted' || state === 'open'
      const startedAt = slot.date

      await prisma.appointment.create({
        data: {
          slotId: slot.id,
          patientId: patient.id,
          conducted: state === 'conducted',
          cancelled: state === 'cancelled',
          chat: {
            create: {
              isOpen: state === 'open',
              openedAt: hasConversation ? startedAt : null,
              closedAt:
                state === 'conducted' ? new Date(startedAt.getTime() + 30 * MINUTE_MS) : null,
              messages: {
                create: hasConversation
                  ? chatConversation.map(({ from, content }, n) => ({
                      senderId: from === 'DOCTOR' ? doctorUser.id : patient.userId,
                      senderRole: from,
                      content,
                      createdAt: new Date(startedAt.getTime() + (n + 1) * MINUTE_MS),
                    }))
                  : [],
              },
            },
          },
        },
      })
      await prisma.slot.update({
        where: { id: slot.id },
        data: { booked: state !== 'cancelled' },
      })
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
