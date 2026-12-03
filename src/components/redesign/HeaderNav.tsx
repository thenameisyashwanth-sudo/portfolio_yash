import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { DOOR_ROOMS } from '@/data/portfolioData'

interface HeaderNavProps {
  hidden?: boolean
  forceStuck?: boolean
  activeDoorId?: string | null
  onSelectDoor: (doorId: string) => void
  onOpenContact: () => void
  onGoHome?: () => void
  onGoStory?: () => void
}

function formatIndiaTime(now: Date) {
  const time = new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  })
    .format(now)
    .replace(/\s+/g, '')
    .toLowerCase()

  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).format(now)

  return { time, date }
}

export default function HeaderNav({
  hidden = false,
  forceStuck = false,
  activeDoorId = null,
  onSelectDoor,
  onOpenContact,
  onGoHome,
  onGoStory,
}: HeaderNavProps) {
  const [stuck, setStuck] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [clock, setClock] = useState(() => formatIndiaTime(new Date()))

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatIndiaTime(new Date())), 15000)
    return () => clearInterval(id)
  }, [])

  const handleHome = () => {
    setMobileOpen(false)
    if (onGoHome) {
      onGoHome()
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleStory = () => {
    setMobileOpen(false)
    if (onGoStory) {
      onGoStory()
      return
    }
    const el = document.querySelector('#about')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`hdr rv ${stuck || forceStuck ? 'stuck' : ''} ${hidden ? 'away' : ''}`}>
        <div className="shell hdr__inner">
          <nav aria-label="Primary" className="flex items-center gap-4">
            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-current/20 bg-transparent text-inherit cursor-pointer"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            <ul className="nav">
              <li>
                <button
                  type="button"
                  className={`nav__btn ${!activeDoorId ? 'active' : ''}`}
                  onClick={handleHome}
                >
                  Home
                </button>
              </li>
              {DOOR_ROOMS.filter((d) => !d.secret).map((door) => (
                <li key={door.id}>
                  <button
                    type="button"
                    className={`nav__btn ${activeDoorId === door.id ? 'active' : ''}`}
                    onClick={() => onSelectDoor(door.id)}
                  >
                    {door.navLabel}
                  </button>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  className={`nav__btn ${activeDoorId === 'research-lab' ? 'active' : ''}`}
                  onClick={() => onSelectDoor('research-lab')}
                >
                  Credentials
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="nav__btn"
                  onClick={handleStory}
                >
                  My story
                </button>
              </li>
              <li>
                <button type="button" className="nav__btn" onClick={onOpenContact}>
                  Contact
                </button>
              </li>
            </ul>
          </nav>

          <div className="chip clock" aria-label="Local time in India">
            <span className="chip__lbl hidden sm:inline">Local time</span>
            <span className="chip__val">{clock.time}</span>
            <span className="chip__lbl hidden md:inline">· {clock.date}</span>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-[114] flex flex-col justify-between p-6"
          style={{ background: 'var(--background)', color: 'var(--foreground)' }}
        >
          <div className="flex items-center justify-between">
            <span className="font-semibold text-base">Yashwanth S</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="w-10 h-10 rounded-full border border-current/20 grid place-items-center bg-transparent text-inherit cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <ul className="list-none m-0 p-0 flex flex-col gap-4">
            <li>
              <button
                type="button"
                className="text-2xl font-semibold bg-transparent border-0 text-inherit cursor-pointer text-left"
                onClick={handleHome}
              >
                Home
              </button>
            </li>
            {DOOR_ROOMS.map((door) => (
              <li key={door.id}>
                <button
                  type="button"
                  className="text-2xl font-semibold bg-transparent border-0 text-inherit cursor-pointer text-left"
                  onClick={() => {
                    setMobileOpen(false)
                    onSelectDoor(door.id)
                  }}
                >
                  {door.navLabel}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="text-2xl font-semibold bg-transparent border-0 text-inherit cursor-pointer text-left"
                onClick={handleStory}
              >
                My story
              </button>
            </li>
            <li>
              <button
                type="button"
                className="text-2xl font-semibold bg-transparent border-0 text-inherit cursor-pointer text-left"
                onClick={() => {
                  setMobileOpen(false)
                  onOpenContact()
                }}
              >
                Contact
              </button>
            </li>
          </ul>

          <div className="text-xs opacity-65">
            {clock.time} · {clock.date} (IST)
          </div>
        </div>
      )}
    </>
  )
}
