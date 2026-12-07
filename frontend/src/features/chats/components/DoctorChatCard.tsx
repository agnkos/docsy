import { Button, Card, Group, Text } from '@mantine/core'

import { palette } from '../../../styles/colors'
import { formatDateWithHour } from '../../../utils/helpers'

type DoctorsChatCardProps = {
  patientName: string
  date: string
}

const DoctorChatCard = ({ patientName, date }: DoctorsChatCardProps) => {
  return (
    <Card w='100%' padding='18' radius={14} withBorder bd='1px solid gray.2'>
      <Group justify='space-between' wrap='nowrap'>
        <div>
          <Text fw='600'>{patientName}</Text>
          <Text c={palette.grayText} size='xs' mt={4}>
            {formatDateWithHour(date)}
          </Text>
        </div>
        <Button bg='lime.4'>Start chat</Button>
      </Group>
    </Card>
  )
}

export default DoctorChatCard
