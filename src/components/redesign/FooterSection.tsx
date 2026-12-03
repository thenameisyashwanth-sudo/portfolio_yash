import { useEffect, useState } from 'react'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { CONTACT_META, DOOR_ROOMS } from '@/data/portfolioData'
import { downloadResume } from '@/lib/resume'

interface FooterSectionProps {
  onOpenContact: () => void
  onSelectDoor: (doorId: string) => void
  onSeeWork: () => void
  onGoHome?: () => void
  onGoStory?: () => void
  onScrollTop?: () => void
}

function getIndiaTime() {
  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  })
    .format(new Date())
    .replace(/\s+/g, '')
    .toLowerCase()
}

export default function FooterSection({
  onOpenContact,
  onSelectDoor,
  onSeeWork,
  onGoHome,
  onGoStory,
  onScrollTop,
}: FooterSectionProps) {
  const [localTime, setLocalTime] = useState(getIndiaTime)

  useEffect(() => {
    const id = window.setInterval(() => setLocalTime(getIndiaTime()), 15000)
    return () => clearInterval(id)
  }, [])

  const currentYear = new Date().getFullYear()

  const handleScrollTop = () => {
    if (onScrollTop) onScrollTop()
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="contact-footer" className="sf">
      <div className="shell">
        <p className="sf__eye">AVAILABLE FOR NEW WORK</p>
        <h2 className="sf__h">Need something built? Let&apos;s make it happen.</h2>
        <p className="sf__p">
          Open to full-stack engineering, AI &amp; computer vision research, quantum ML
          collaborations, and software internships. Tell me what you need and I&apos;ll get back
          to you within a day.
        </p>

        <div className="ctas">
          <button
            type="button"
            onClick={onOpenContact}
            className="pill pill--arrow"
            style={{ background: '#E8E4E0', color: '#1A1818' }}
          >
            Hire me
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onSeeWork}
            className="pill"
            style={{
              background: 'transparent',
              color: '#E8E4E0',
              borderColor: 'rgba(232, 228, 224, 0.25)',
            }}
          >
            See my work
          </button>
        </div>

        <div className="sf__cols">
          <div>
            <p className="sf__col-h">Work</p>
            <ul className="sf__links">
              {DOOR_ROOMS.map((room) => (
                <li key={room.id}>
                  <button type="button" onClick={() => onSelectDoor(room.id)}>
                    {room.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="sf__col-h">Navigate</p>
            <ul className="sf__links">
              <li>
                <button
                  type="button"
                  onClick={() => (onGoHome ? onGoHome() : handleScrollTop())}
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onGoStory
                      ? onGoStory()
                      : document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  My story
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenContact}>
                  Contact
                </button>
              </li>
              <li>
                <button type="button" onClick={downloadResume}>
                  Download CV
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="sf__col-h">Status &amp; Links</p>
            <ul className="sf__links">
              <li>Available for work</li>
              <li>Tamil Nadu, India · Open Worldwide (On-Site &amp; Remote)</li>
              <li>Local time: {localTime}</li>
              <li>
                <a href={CONTACT_META.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={CONTACT_META.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={CONTACT_META.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="sf__bot">
          <span>© {currentYear} Yashwanth S. Built at IIIT Kottayam.</span>
          <button
            type="button"
            onClick={handleScrollTop}
            className="inline-flex items-center gap-1.5 bg-transparent border-0 text-inherit cursor-pointer p-0 hover:text-white"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
