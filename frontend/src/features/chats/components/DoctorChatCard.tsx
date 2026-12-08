import { Card, Group, Text } from '@mantine/core'

import { palette } from '../../../styles/colors'
import { formatDateWithHour } from '../../../utils/helpers'
import ButtonLink from '../../../components/ui/ButtonLink'
import { paths } from '../../../app/paths'

type DoctorsChatCardProps = {
  patientName: string
  date: string
  appointmentId: string
}

const DoctorChatCard = ({ patientName, date, appointmentId }: DoctorsChatCardProps) => {
  return (
    <Card w='100%' padding='18' radius={14} withBorder bd='1px solid gray.2'>
      <Group justify='space-between' wrap='nowrap'>
        <div>
          <Text fw='600'>{patientName}</Text>
          <Text c={palette.grayText} size='xs' mt={4}>
            {formatDateWithHour(date)}
          </Text>
        </div>
        <ButtonLink to={paths.CHAT} params={{ appointmentId }} bg='lime.4'>
          Start chat
        </ButtonLink>
      </Group>
    </Card>
  )
}

export default DoctorChatCard
