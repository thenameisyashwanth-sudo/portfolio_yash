import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import LoaderCurtain from '@/components/redesign/LoaderCurtain'
import PullCord from '@/components/redesign/PullCord'
import HeaderNav from '@/components/redesign/HeaderNav'
import HeroSection from '@/components/redesign/HeroSection'
import DoorsCorridor, { type DoorsCorridorHandle } from '@/components/redesign/DoorsCorridor'
import StoryTimeline from '@/components/redesign/StoryTimeline'
import FooterSection from '@/components/redesign/FooterSection'
import ScrollToTopRing from '@/components/redesign/ScrollToTopRing'
import ContactWizardModal from '@/components/redesign/ContactWizardModal'
import AbilityCardModal from '@/components/redesign/AbilityCardModal'

function readInitialDarkMode() {
  if (typeof document === 'undefined') return false
  return document.documentElement.getAttribute('data-mode') === 'dark'
}

export default function Home() {
  const [isDark, setIsDark] = useState(readInitialDarkMode)
  const [doorZooming, setDoorZooming] = useState(false)
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [abilityOpen, setAbilityOpen] = useState(false)

  const doorsRef = useRef<DoorsCorridorHandle>(null)
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      lerp: 0.1,
    })
    lenisRef.current = lenis

    const onReady = () => lenis.resize()
    window.addEventListener('intro:ready', onReady)

    return () => {
      window.removeEventListener('intro:ready', onReady)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (doorZooming || activeRoomId !== null || contactOpen || abilityOpen) {
      lenis.stop()
    } else {
      lenis.start()
      lenis.resize()
    }
  }, [doorZooming, activeRoomId, contactOpen, abilityOpen])

  const toggleThemeMode = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev
      if (next) {
        document.documentElement.setAttribute('data-mode', 'dark')
        document.documentElement.classList.add('dark')
        localStorage.setItem('yashwanth-theme-mode', 'dark')
      } else {
        document.documentElement.removeAttribute('data-mode')
        document.documentElement.classList.remove('dark')
        localStorage.setItem('yashwanth-theme-mode', 'light')
      }
      return next
    })
  }, [])

  const scrollToWorks = useCallback(() => {
    const target = document.querySelector('#works')
    if (lenisRef.current && target) {
      lenisRef.current.scrollTo(target as HTMLElement)
    } else {
      target?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  const handleSelectDoor = useCallback((doorId: string) => {
    doorsRef.current?.openDoorById(doorId)
  }, [])

  return (
    <div className="min-h-screen relative">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <LoaderCurtain />

      <HeaderNav
        hidden={doorZooming}
        forceStuck={activeRoomId !== null}
        activeDoorId={activeRoomId}
        onSelectDoor={handleSelectDoor}
        onOpenContact={() => setContactOpen(true)}
        onGoHome={() => doorsRef.current?.exitTo('home')}
        onGoStory={() => doorsRef.current?.exitTo('story')}
      />

      <PullCord
        isDark={isDark}
        onToggleMode={toggleThemeMode}
        hidden={doorZooming || activeRoomId !== null}
      />

      <main id="main">
        <HeroSection
          onOpenContact={() => setContactOpen(true)}
          onOpenAbilityCard={() => setAbilityOpen(true)}
          onSeeWork={scrollToWorks}
        />

        <DoorsCorridor
          ref={doorsRef}
          onDoorZoomChange={setDoorZooming}
          onActiveRoomChange={setActiveRoomId}
          onOpenContact={() => setContactOpen(true)}
        />

        <StoryTimeline />
      </main>

      <FooterSection
        onOpenContact={() => setContactOpen(true)}
        onSelectDoor={handleSelectDoor}
        onSeeWork={scrollToWorks}
      />

      <ScrollToTopRing />

      <ContactWizardModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />

      <AbilityCardModal
        open={abilityOpen}
        onClose={() => setAbilityOpen(false)}
      />
    </div>
  )
}
