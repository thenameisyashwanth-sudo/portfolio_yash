import { useEffect, useState } from 'react'
import { Download, RotateCw, X } from 'lucide-react'
import {
  ABILITY_STATS,
  CORE_TECHNOLOGIES,
  RELEVANT_COURSEWORK,
} from '@/data/portfolioData'
import { downloadResume } from '@/lib/resume'

interface AbilityCardModalProps {
  open: boolean
  onClose: () => void
}

export default function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const [flipped, setFlipped] = useState(false)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 })

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key.toLowerCase() === 'f') setFlipped((prev) => !prev)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      id="holo"
      className="holo"
      role="dialog"
      aria-modal="true"
      aria-label="Yashwanth S Ability Card"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md flex items-center justify-between mb-4 text-xs uppercase tracking-widest text-neutral-400"
        onClick={(e) => e.stopPropagation()}
      >
        <span>Double-click or press F to flip</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFlipped((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 bg-white/5 text-white text-xs cursor-pointer hover:bg-white/15"
          >
            <RotateCw className="w-3.5 h-3.5" />
            Flip
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-white/20 bg-white/5 text-white grid place-items-center cursor-pointer hover:bg-white/15"
            aria-label="Close ability card"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div
        className="w-full max-w-md"
        style={{ perspective: '1200px' }}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={() => setFlipped((prev) => !prev)}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const px = (e.clientX - rect.left) / rect.width
          const py = (e.clientY - rect.top) / rect.height
          setTilt({
            rx: (0.5 - py) * 16,
            ry: (px - 0.5) * 18,
            mx: Math.round(px * 100),
            my: Math.round(py * 100),
          })
        }}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 })}
      >
        <div
          className="relative w-full transition-transform duration-500"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry + (flipped ? 180 : 0)}deg)`,
            minHeight: '31rem',
          }}
        >
          {/* Front Face */}
          <div
            className="absolute inset-0 rounded-[1.75rem] border border-white/20 p-6 flex flex-col justify-between overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              background: `radial-gradient(circle at ${tilt.mx}% ${tilt.my}%, rgba(255, 220, 174, 0.22), transparent 48%), linear-gradient(155deg, #252121 0%, #141212 65%, #0c0b0b 100%)`,
              boxShadow: '0 32px 72px -18px rgba(0, 0, 0, 0.85)',
            }}
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src="/profile.jpeg"
                  alt="Yashwanth S"
                  className="w-14 h-14 rounded-2xl object-cover border border-white/20"
                />
                <div>
                  <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-amber-200/80 m-0">
                    EDITION 2026 · IIITK
                  </p>
                  <h3 className="text-xl font-bold text-[#E8E4E0] m-0">Yashwanth S</h3>
                  <p className="text-xs text-neutral-400 m-0">
                    Full-Stack · AI &amp; Quantum ML
                  </p>
                </div>
              </div>
              <span className="font-mono-code text-xs px-2.5 py-1 rounded-full border border-white/15 bg-white/5 text-neutral-200">
                LVL 90
              </span>
            </div>

            <div className="space-y-3.5 my-5">
              {ABILITY_STATS.map((stat) => (
                <div key={stat.name}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-neutral-200 font-medium">{stat.name}</span>
                    <span className="font-mono-code text-amber-200/90">{stat.score}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${stat.score}%`,
                        background: 'linear-gradient(90deg, #C4B0B0, #ffdcae)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
              <span>NIT Warangal Research · QuForge · SnackFlow</span>
              <span className="font-mono-code text-neutral-300">TN · IN</span>
            </div>
          </div>

          {/* Back Face */}
          <div
            className="absolute inset-0 rounded-[1.75rem] border border-white/20 p-6 flex flex-col justify-between overflow-y-auto"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background: 'linear-gradient(155deg, #1d1a1a 0%, #100f0f 100%)',
              boxShadow: '0 32px 72px -18px rgba(0, 0, 0, 0.85)',
            }}
          >
            <div>
              <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-amber-200/80 m-0 mb-2">
                TECHNICAL STACK
              </p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {CORE_TECHNOLOGIES.slice(0, 14).map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-white/15 bg-white/5 text-neutral-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <p className="font-mono-code text-[11px] uppercase tracking-[0.14em] text-amber-200/80 m-0 mb-2">
                RELATED COURSEWORK
              </p>
              <div className="flex flex-wrap gap-1.5">
                {RELEVANT_COURSEWORK.slice(0, 10).map((course) => (
                  <span
                    key={course}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-neutral-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-neutral-400">B.Tech CSE · 2024–2028</span>
              <button
                type="button"
                onClick={downloadResume}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#E8E4E0] text-[#1A1818] text-xs font-semibold cursor-pointer border-0"
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
