import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { DOOR_ROOMS } from '@/data/portfolioData'
import HeaderNav from '@/components/redesign/HeaderNav'
import SkillRoomView from '@/components/redesign/SkillRoomView'
import ContactWizardModal from '@/components/redesign/ContactWizardModal'

interface SkillRoomPageProps {
  roomId: string
}

export default function SkillRoomPage({ roomId }: SkillRoomPageProps) {
  const navigate = useNavigate()
  const [contactOpen, setContactOpen] = useState(false)
  const room = DOOR_ROOMS.find((r) => r.id === roomId)

  if (!room) return <Navigate to="/" replace />

  return (
    <div className="min-h-screen">
      <HeaderNav
        forceStuck
        activeDoorId={room.id}
        onSelectDoor={(id) => {
          const target = DOOR_ROOMS.find((d) => d.id === id)
          if (target) navigate(target.slug)
        }}
        onOpenContact={() => setContactOpen(true)}
        onGoHome={() => navigate('/')}
        onGoStory={() => navigate('/#about')}
      />
      <SkillRoomView
        room={room}
        onOpenContact={() => setContactOpen(true)}
        onGoHome={() => navigate('/')}
        onGoStory={() => navigate('/#about')}
      />
      <ContactWizardModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  )
}
