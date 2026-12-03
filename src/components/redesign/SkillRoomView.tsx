import { ArrowLeft, ArrowUpRight, Download, Github } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { DOOR_ROOMS, type DoorProject, type DoorRoom } from '@/data/portfolioData'
import { downloadResearchReport } from '@/lib/researchReport'
import { downloadInternshipCertificate } from '@/lib/internshipCertificate'
import { downloadResume } from '@/lib/resume'
import FooterSection from './FooterSection'

interface SkillRoomViewProps {
  room: DoorRoom
  embedded?: boolean
  onBack?: () => void
  onOpenContact?: () => void
  onSelectDoor?: (doorId: string) => void
  onSeeWork?: () => void
  onGoHome?: () => void
  onGoStory?: () => void
  onScrollTop?: () => void
}

function handleDownload(type: DoorProject['downloadType']) {
  if (type === 'report') downloadResearchReport()
  else if (type === 'certificate') downloadInternshipCertificate()
  else if (type === 'resume') downloadResume()
}

function getDownloadLabel(type: DoorProject['downloadType']) {
  if (type === 'report') return 'Download Research Report'
  if (type === 'certificate') return 'Download NIT Certificate'
  return 'Download Resume'
}

export default function SkillRoomView({
  room,
  embedded = false,
  onBack,
  onOpenContact,
  onSelectDoor,
  onSeeWork,
  onGoHome,
  onGoStory,
  onScrollTop,
}: SkillRoomViewProps) {
  const navigate = useNavigate()

  const handleSelectDoor = (doorId: string) => {
    if (onSelectDoor) {
      onSelectDoor(doorId)
      return
    }
    const target = DOOR_ROOMS.find((d) => d.id === doorId)
    if (target) navigate(target.slug)
  }

  return (
    <div>
      <div className="room-page">
        <div className="shell">
          {!embedded && (
            <div className="mb-8">
              <Link to="/" className="pill pill--outline">
                <ArrowLeft className="w-4 h-4" />
                Back to the doors
              </Link>
            </div>
          )}

          <header className="room-intro mb-12 md:mb-16">
            <p className="font-mono-code text-xs uppercase tracking-[0.14em] opacity-65 m-0 mb-3">
              {room.tagline}
            </p>
            <h1>{room.introTitle}</h1>
            <p className="text-lg opacity-75 max-w-[54ch] leading-relaxed m-0">
              {room.introSummary}
            </p>
          </header>

          <section className="room-stack" aria-label={`${room.title} projects`}>
            {room.projects.map((proj) => (
              <article key={proj.title} className="room-card">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className={proj.image ? 'lg:col-span-7' : 'lg:col-span-12'}>
                    <p className="font-mono-code text-xs uppercase tracking-[0.12em] opacity-65 m-0 mb-2">
                      {proj.eyebrow}
                    </p>
                    <h2>{proj.title}</h2>
                    <p className="text-base font-medium opacity-80 m-0 mb-4">{proj.subtitle}</p>
                    <p className="text-[15px] leading-relaxed opacity-75 m-0 mb-4 max-w-[60ch]">
                      {proj.description}
                    </p>

                    {proj.highlights.length > 0 && (
                      <ul className="m-0 mb-5 pl-5 space-y-1.5 text-sm opacity-80">
                        {proj.highlights.map((hl) => (
                          <li key={hl}>{hl}</li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap gap-2 mb-6">
                      {proj.tags.map((tag) => (
                        <span key={tag} className="room-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {proj.live && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill pill--dark pill--arrow"
                        >
                          Visit live site
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill pill--outline"
                        >
                          <Github className="w-4 h-4" />
                          GitHub
                        </a>
                      )}
                      {proj.internalRoute && (
                        <Link to={proj.internalRoute} className="pill pill--dark pill--arrow">
                          Open full research page
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      )}
                      {proj.downloadType && (
                        <button
                          type="button"
                          onClick={() => handleDownload(proj.downloadType)}
                          className="pill pill--outline"
                        >
                          <Download className="w-4 h-4" />
                          {getDownloadLabel(proj.downloadType)}
                        </button>
                      )}
                    </div>
                  </div>

                  {proj.image && (
                    <div className="lg:col-span-5">
                      <div
                        className={`rounded-2xl overflow-hidden border border-current/10 bg-black/20 ${
                          proj.imageAspect ?? 'aspect-[4/3]'
                        }`}
                      >
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className={`w-full h-full ${proj.imageClass ?? 'object-cover'}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>

      <FooterSection
        onOpenContact={onOpenContact ?? (() => navigate('/'))}
        onSelectDoor={handleSelectDoor}
        onSeeWork={onSeeWork ?? onBack ?? (() => navigate('/#works'))}
        onGoHome={onGoHome ?? (() => navigate('/'))}
        onGoStory={onGoStory ?? (() => navigate('/#about'))}
        onScrollTop={onScrollTop}
      />

      {embedded && onBack && (
        <button type="button" onClick={onBack} className="wallv__back">
          <ArrowLeft className="w-4 h-4" />
          Back to the doors
        </button>
      )}
    </div>
  )
}
