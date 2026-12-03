import { Navigate } from 'react-router-dom'
import { DOOR_ROOMS } from '@/data/portfolioData'
import SkillRoomView from '@/components/redesign/SkillRoomView'

interface SkillRoomPageProps {
  roomId: string
}

export default function SkillRoomPage({ roomId }: SkillRoomPageProps) {
  const room = DOOR_ROOMS.find((r) => r.id === roomId)
  if (!room) return <Navigate to="/" replace />
  return <SkillRoomView room={room} />
}
