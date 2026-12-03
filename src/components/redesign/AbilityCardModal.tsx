import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Download, X } from 'lucide-react'
import { CORE_TECHNOLOGIES, RELEVANT_COURSEWORK } from '@/data/portfolioData'
import { downloadResume } from '@/lib/resume'

interface AbilityCardModalProps {
  open: boolean
  onClose: () => void
}

const CARD_STATS = [
  { label: 'Python & PyTorch', score: 90, dots: 9 },
  { label: 'Full-Stack Systems', score: 88, dots: 9 },
  { label: 'Deep Learning & CV', score: 86, dots: 9 },
  { label: 'Quantum ML', score: 84, dots: 8 },
]

function CornerFiligree({ className }: { className: string }) {
  const gradId = useId()
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 37V14C3 7.9 7.9 3 14 3H37"
        stroke={`url(#${gradId})`}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 29V15C8 11.1 11.1 8 15 8H29"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="8" cy="8" r="2.6" fill="#f7e29c" stroke="#8b651d" strokeWidth="0.9" />
      <path
        d="M14 3C14 7 11 10 7 10M3 14C7 14 10 11 10 7"
        stroke="#f7e29c"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fff0b8" />
          <stop offset="50%" stopColor="#d4a644" />
          <stop offset="100%" stopColor="#855e18" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function AbilityCardModal({ open, onClose }: AbilityCardModalProps) {
  const emberCanvasRef = useRef<HTMLCanvasElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const holoSheenRef = useRef<HTMLDivElement>(null)
  const backSheenRef = useRef<HTMLDivElement>(null)

  const [flipped, setFlipped] = useState(false)
  const [draggingUI, setDraggingUI] = useState(false)

  // Continuous 3D physics refs (hover tilt + drag rotation + double-click flip)
  const physicsRef = useRef({
    yaw: 0,
    pitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    baseYaw: 0,
    hoverYaw: 0,
    hoverPitch: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    velYaw: 0,
    velPitch: 0,
  })

  const handleClose = useCallback(() => {
    setFlipped(false)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!open) {
      physicsRef.current = {
        yaw: 0,
        pitch: 0,
        targetYaw: 0,
        targetPitch: 0,
        baseYaw: 0,
        hoverYaw: 0,
        hoverPitch: 0,
        dragging: false,
        lastX: 0,
        lastY: 0,
        velYaw: 0,
        velPitch: 0,
      }
      return
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
      if (e.key.toLowerCase() === 'f') {
        setFlipped((prev) => {
          const next = !prev
          physicsRef.current.baseYaw = next ? 180 : 0
          return next
        })
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, handleClose])

  // Floating golden bokeh embers background canvas
  useEffect(() => {
    if (!open) return
    const canvas = emberCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let rafId = 0
    let w = window.innerWidth
    let h = window.innerHeight

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 58 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1.2 + Math.random() * 4.2,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.18 + Math.random() * 0.45),
      alpha: 0.2 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    }))

    const loop = (now: number) => {
      ctx.clearRect(0, 0, w, h)
      const t = now * 0.001

      for (const p of particles) {
        p.x += p.vx + Math.sin(t * 0.8 + p.phase) * 0.16
        p.y += p.vy
        if (p.y < -15) {
          p.y = h + 15
          p.x = Math.random() * w
        }
        if (p.x < -15) p.x = w + 15
        if (p.x > w + 15) p.x = -15

        const pulse = 0.65 + 0.35 * Math.sin(t * 2.1 + p.phase)
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.6)
        grad.addColorStop(0, `rgba(255, 224, 155, ${(p.alpha * pulse).toFixed(3)})`)
        grad.addColorStop(0.45, `rgba(218, 138, 52, ${(p.alpha * 0.55 * pulse).toFixed(3)})`)
        grad.addColorStop(1, 'rgba(218, 138, 52, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 2.6, 0, Math.PI * 2)
        ctx.fill()
      }

      rafId = requestAnimationFrame(loop)
    }

    rafId = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [open])

  // Smooth 3D card orientation & holographic sheen loop
  useEffect(() => {
    if (!open) return
    let rafId = 0

    const tick = () => {
      const p = physicsRef.current
      if (!p.dragging) {
        const goalYaw = p.baseYaw + p.hoverYaw
        const goalPitch = p.hoverPitch
        p.yaw += (goalYaw - p.yaw) * 0.12
        p.pitch += (goalPitch - p.pitch) * 0.12
      } else {
        p.yaw += (p.targetYaw - p.yaw) * 0.35
        p.pitch += (p.targetPitch - p.pitch) * 0.35
      }

      const card = cardRef.current
      if (card) {
        card.style.transform = `rotateX(${p.pitch.toFixed(2)}deg) rotateY(${p.yaw.toFixed(2)}deg)`
      }

      const sheenX = 50 + Math.sin((p.yaw * Math.PI) / 180) * 65
      const sheenY = 50 - Math.sin((p.pitch * Math.PI) / 180) * 45

      if (holoSheenRef.current) {
        holoSheenRef.current.style.backgroundPosition = `${sheenX.toFixed(1)}% ${sheenY.toFixed(1)}%`
      }
      if (backSheenRef.current) {
        backSheenRef.current.style.backgroundPosition = `${(100 - sheenX).toFixed(1)}% ${sheenY.toFixed(1)}%`
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [open])

  if (!open) return null

  const handleFlip = () => {
    setFlipped((prev) => {
      const next = !prev
      physicsRef.current.baseYaw = next ? 180 : 0
      return next
    })
  }

  return (
    <div
      id="holo"
      className="holo select-none overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Yashwanth S Ability Card"
      style={{
        background:
          'radial-gradient(65% 58% at 50% 48%, rgba(166, 98, 36, 0.18) 0%, rgba(16, 11, 8, 0.94) 55%, #050404 100%)',
      }}
      onClick={handleClose}
      onPointerMove={(e) => {
        const p = physicsRef.current
        if (p.dragging) {
          const dx = e.clientX - p.lastX
          const dy = e.clientY - p.lastY
          p.lastX = e.clientX
          p.lastY = e.clientY
          p.targetYaw += dx * 0.55
          p.targetPitch = Math.max(-42, Math.min(42, p.targetPitch - dy * 0.45))
          return
        }

        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        p.hoverYaw = nx * 24
        p.hoverPitch = -ny * 18
      }}
      onPointerUp={() => {
        const p = physicsRef.current
        if (!p.dragging) return
        p.dragging = false
        setDraggingUI(false)
        // Snap cleanly to whichever face is facing the viewer
        const normalized = (((p.yaw % 360) + 360) % 360)
        const showBack = normalized > 90 && normalized < 270
        setFlipped(showBack)
        p.baseYaw = showBack ? 180 : 0
      }}
    >
      {/* Floating golden bokeh embers */}
      <canvas
        ref={emberCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      />

      {/* Top HUD */}
      <div
        className="absolute top-0 inset-x-0 px-6 sm:px-10 py-6 flex items-start justify-between z-20 pointer-events-none"
      >
        <div className="pointer-events-auto">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#E8E4E0]">
              YASHWANTH S
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: '#d49a45', boxShadow: '0 0 8px #d49a45' }}
            />
          </div>
          <p className="text-xs sm:text-sm italic text-neutral-400 m-0 mt-0.5 font-serif">
            Ability card
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            handleClose()
          }}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-xs sm:text-sm font-medium text-white cursor-pointer hover:bg-white/20 transition-colors"
          aria-label="Close ability card"
        >
          <X className="w-3.5 h-3.5" />
          Close
        </button>
      </div>

      {/* 3D Collector Trading Card Stage */}
      <div
        className="relative z-10 w-[min(23.5rem,88vw,calc((100dvh-9.5rem)*63/92))]"
        style={{ perspective: '1300px' }}
        onClick={(e) => e.stopPropagation()}
        onDoubleClick={(e) => {
          e.stopPropagation()
          handleFlip()
        }}
        onPointerDown={(e) => {
          const target = e.target as HTMLElement
          if (target.closest('button, a')) return
          const p = physicsRef.current
          p.dragging = true
          p.targetYaw = p.yaw
          p.targetPitch = p.pitch
          p.lastX = e.clientX
          p.lastY = e.clientY
          setDraggingUI(true)
        }}
      >
        <div
          ref={cardRef}
          className={`relative w-full aspect-[63/92] ${
            draggingUI ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
        >
          {/* Physical Gold Edge Thickness Layers */}
          {[-2, -4, -6].map((z) => (
            <div
              key={z}
              aria-hidden="true"
              className="absolute inset-0 rounded-[1.25rem] pointer-events-none"
              style={{
                transform: `translateZ(${z}px)`,
                background: 'linear-gradient(145deg, #8e6920, #d8b253, #5c4110)',
                boxShadow: z === -6 ? '0 36px 80px -15px rgba(0,0,0,0.9)' : undefined,
              }}
            />
          ))}

          {/* ==================== FRONT FACE ==================== */}
          <div
            className="absolute inset-0 rounded-[1.25rem] p-[10px] overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              background:
                'linear-gradient(135deg, #fbe49d 0%, #c89a38 26%, #fff3c4 50%, #996f1d 74%, #eed079 100%)',
              boxShadow:
                'inset 0 1px 2px rgba(255,255,255,0.75), inset 0 -2px 4px rgba(80,52,10,0.6), 0 0 42px -12px rgba(236,184,90,0.35)',
            }}
          >
            {/* Inner Dusty-Rose Foil Card Body */}
            <div
              className="relative w-full h-full rounded-[0.85rem] p-3.5 flex flex-col justify-between overflow-hidden"
              style={{
                background:
                  'linear-gradient(170deg, #cbb0b4 0%, #b5959a 52%, #9a797e 100%)',
                boxShadow:
                  'inset 0 0 0 2px #8a6420, inset 0 0 18px rgba(45, 25, 28, 0.25)',
              }}
            >
              {/* Subtle Paper/Foil Texture */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-20 mix-blend-overlay"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(45deg, rgba(255,255,255,0.2) 0 1px, transparent 1px 4px)',
                }}
              />

              {/* Ornate Corner Filigrees */}
              <CornerFiligree className="absolute top-1 left-1 w-7 h-7 pointer-events-none z-10" />
              <CornerFiligree className="absolute top-1 right-1 w-7 h-7 -scale-x-100 pointer-events-none z-10" />
              <CornerFiligree className="absolute bottom-1 left-1 w-7 h-7 -scale-y-100 pointer-events-none z-10" />
              <CornerFiligree className="absolute bottom-1 right-1 w-7 h-7 -scale-x-100 -scale-y-100 pointer-events-none z-10" />

              {/* Top Name Ribbon */}
              <div
                className="relative z-10 mx-2 mt-0.5 py-1.5 px-4 rounded-full text-center"
                style={{
                  background: 'linear-gradient(180deg, #fbf7f0 0%, #eee4d6 100%)',
                  border: '1.5px solid #b58932',
                  boxShadow:
                    'inset 0 1px 0 #fff, 0 3px 8px rgba(40, 22, 12, 0.22)',
                }}
              >
                <span className="text-[1.1rem] font-bold tracking-tight text-[#231a18]">
                  Yashwanth S
                </span>
              </div>

              {/* Portrait Window with Dynamic Holographic Rainbow Foil */}
              <div
                className="relative z-10 mx-2 my-2 flex-1 min-h-0 rounded-lg overflow-hidden"
                style={{
                  border: '2.5px solid #c5983a',
                  boxShadow:
                    'inset 0 0 0 1px rgba(255,245,200,0.55), 0 6px 14px rgba(30,18,16,0.32)',
                }}
              >
                <img
                  src="/profile.jpeg"
                  alt="Yashwanth S"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
                {/* Sweeping Holographic Rainbow Foil */}
                <div
                  ref={holoSheenRef}
                  aria-hidden="true"
                  className="absolute inset-0 pointer-events-none mix-blend-screen opacity-75"
                  style={{
                    backgroundImage:
                      'linear-gradient(118deg, transparent 15%, rgba(255,88,152,0.38) 30%, rgba(255,228,110,0.36) 42%, rgba(92,245,212,0.34) 54%, rgba(110,165,255,0.36) 66%, transparent 82%)',
                    backgroundSize: '220% 220%',
                    backgroundPosition: '50% 50%',
                  }}
                />
              </div>

              {/* Center Decorative Divider Strip */}
              <div
                className="relative z-10 mx-3 mb-2 py-1 px-3 rounded-full flex items-center justify-center gap-2"
                style={{
                  background: 'linear-gradient(180deg, #faf5ec 0%, #ebdfd0 100%)',
                  border: '1.2px solid #b88c35',
                  boxShadow: '0 2px 5px rgba(40, 22, 12, 0.16)',
                }}
              >
                <span className="text-[10px] font-mono-code font-semibold tracking-[0.14em] uppercase text-[#5c433e]">
                  IIIT KOTTAYAM · CSE
                </span>
              </div>

              {/* Stats Box */}
              <div
                className="relative z-10 mx-2 rounded-xl px-3.5 py-2.5"
                style={{
                  background: 'linear-gradient(180deg, #faf5ee 0%, #efe5d8 100%)',
                  border: '1.5px solid #b88c35',
                  boxShadow:
                    'inset 0 1px 0 #fff, 0 4px 10px rgba(35, 20, 14, 0.2)',
                }}
              >
                <div className="space-y-1.5">
                  {CARD_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex items-center justify-between gap-2 text-[11.5px] leading-tight text-[#241b19]"
                    >
                      <span className="font-semibold truncate">{stat.label}</span>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className="tracking-[1.5px] text-[10px] text-[#3a2c29]"
                          aria-hidden="true"
                        >
                          {'•'.repeat(stat.dots)}
                          <span className="opacity-30">{'◦'.repeat(10 - stat.dots)}</span>
                        </span>
                        <span className="font-bold tabular-nums w-5 text-right text-[12px]">
                          {stat.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom 3-Badge Metadata Strip */}
              <div className="relative z-10 mx-2 mt-2 grid grid-cols-3 gap-1.5">
                {[
                  { k: 'based', v: 'India' },
                  { k: 'works', v: 'Remotely' },
                  { k: 'replies', v: '< 5 hours' },
                ].map((meta) => (
                  <div
                    key={meta.k}
                    className="rounded-full py-1 px-2 text-center truncate"
                    style={{
                      background: 'linear-gradient(180deg, #faf5ed 0%, #ebe0d2 100%)',
                      border: '1px solid #b88c35',
                    }}
                  >
                    <span className="text-[9px] text-[#7a645f] mr-1">{meta.k}</span>
                    <span className="text-[10px] font-bold text-[#231a18]">{meta.v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ==================== BACK FACE ==================== */}
          <div
            className="absolute inset-0 rounded-[1.25rem] p-[10px] overflow-hidden"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              background:
                'linear-gradient(135deg, #fbe49d 0%, #c89a38 26%, #fff3c4 50%, #996f1d 74%, #eed079 100%)',
              boxShadow:
                'inset 0 1px 2px rgba(255,255,255,0.75), 0 0 42px -12px rgba(236,184,90,0.35)',
            }}
          >
            <div
              className="relative w-full h-full rounded-[0.85rem] p-4 flex flex-col justify-between overflow-hidden"
              style={{
                background:
                  'linear-gradient(170deg, #3c2e31 0%, #241b1d 55%, #191314 100%)',
                boxShadow: 'inset 0 0 0 2px #8a6420',
                color: '#F4EDE6',
              }}
            >
              <div
                ref={backSheenRef}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none opacity-35"
                style={{
                  backgroundImage:
                    'linear-gradient(120deg, transparent 20%, rgba(255,220,145,0.22) 45%, rgba(150,210,255,0.16) 55%, transparent 80%)',
                  backgroundSize: '220% 220%',
                }}
              />

              <CornerFiligree className="absolute top-1 left-1 w-7 h-7 pointer-events-none z-10" />
              <CornerFiligree className="absolute top-1 right-1 w-7 h-7 -scale-x-100 pointer-events-none z-10" />
              <CornerFiligree className="absolute bottom-1 left-1 w-7 h-7 -scale-y-100 pointer-events-none z-10" />
              <CornerFiligree className="absolute bottom-1 right-1 w-7 h-7 -scale-x-100 -scale-y-100 pointer-events-none z-10" />

              <div className="relative z-10 pt-2">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.16em] text-amber-200/80 m-0 mb-1.5">
                  CREDENTIALS &amp; STACK
                </p>
                <h3 className="text-base font-bold text-[#fbf4ea] m-0 mb-2">
                  NIT Warangal · QuForge · SnackFlow
                </h3>
                <div className="flex flex-wrap gap-1 mb-3.5">
                  {CORE_TECHNOLOGIES.slice(0, 12).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2 py-0.5 rounded-full border border-amber-300/25 bg-white/5 text-amber-50/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <p className="font-mono-code text-[10px] uppercase tracking-[0.16em] text-amber-200/80 m-0 mb-1.5">
                  RELATED COURSEWORK
                </p>
                <div className="flex flex-wrap gap-1">
                  {RELEVANT_COURSEWORK.slice(0, 9).map((course) => (
                    <span
                      key={course}
                      className="text-[10px] px-2 py-0.5 rounded-full border border-white/15 text-neutral-300"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 pt-3 border-t border-amber-200/20 flex items-center justify-between gap-2">
                <span className="text-[10.5px] text-amber-100/75">
                  {flipped ? 'Double-click to flip front' : 'B.Tech CSE · 2024–2028'}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    downloadResume()
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold cursor-pointer border-0"
                  style={{
                    background: 'linear-gradient(135deg, #fbe49d, #cfa13e)',
                    color: '#21170b',
                  }}
                >
                  <Download className="w-3 h-3" />
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Hint */}
      <p className="relative z-20 mt-6 mb-0 font-mono-code text-[10.5px] sm:text-xs tracking-[0.22em] uppercase text-neutral-300/80 text-center">
        HOVER TO TILT · DRAG TO ROTATE · DOUBLE-CLICK TO FLIP
      </p>
    </div>
  )
}
