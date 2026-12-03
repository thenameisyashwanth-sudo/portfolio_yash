import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, Download, Sparkles } from 'lucide-react'
import { HERO_FLIP_ROLES } from '@/data/portfolioData'
import { downloadResume } from '@/lib/resume'

interface HeroSectionProps {
  onOpenContact: () => void
  onOpenAbilityCard: () => void
  onSeeWork: () => void
}

export default function HeroSection({
  onOpenContact,
  onOpenAbilityCard,
  onSeeWork,
}: HeroSectionProps) {
  const calRef = useRef<HTMLSpanElement>(null)
  const figRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [roleIdx, setRoleIdx] = useState(0)

  // Desk-calendar 3D flip animation on hero role every 1700ms
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let timeoutId = 0
    let intervalId = 0

    const triggerFlip = () => {
      const el = calRef.current
      if (!el) return

      timeoutId = window.setTimeout(() => {
        setRoleIdx((prev) => (prev + 1) % HERO_FLIP_ROLES.length)
      }, 420)

      el.animate(
        [
          { transform: 'rotateX(0deg)' },
          { transform: 'rotateX(352deg)', offset: 0.85 },
          { transform: 'rotateX(360deg)' },
        ],
        {
          duration: 1250,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        }
      )
    }

    intervalId = window.setInterval(triggerFlip, 2950)
    return () => {
      clearInterval(intervalId)
      clearTimeout(timeoutId)
    }
  }, [])

  // Desktop liquidReveal color-painting trail on portrait canvas
  useEffect(() => {
    const canHover = window.matchMedia('(min-width: 1024px) and (hover: hover)').matches
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canHover || prefersReduced) return

    const fig = figRef.current
    const img = imgRef.current
    const canvas = canvasRef.current
    if (!fig || !img || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const mask = document.createElement('canvas')
    const mCtx = mask.getContext('2d')
    const bwC = document.createElement('canvas')
    const bwCtx = bwC.getContext('2d')
    const colC = document.createElement('canvas')
    const colCtx = colC.getContext('2d')
    const tmp = document.createElement('canvas')
    const tCtx = tmp.getContext('2d')
    if (!mCtx || !bwCtx || !colCtx || !tCtx) return

    let w = 0
    let h = 0
    let dpr = 1
    let active = false
    let idleFrames = 0
    let lastX = 0
    let lastY = 0
    let hasLast = false
    let rafId = 0
    let loaded = false

    const sourceImg = new Image()
    sourceImg.src = '/profile.jpeg'

    const drawCovered = (targetCtx: CanvasRenderingContext2D, grayscale: boolean) => {
      if (!loaded || w === 0 || h === 0) return
      const iw = sourceImg.naturalWidth || 1
      const ih = sourceImg.naturalHeight || 1
      const scale = Math.max(w / iw, h / ih)
      const dw = iw * scale
      const dh = ih * scale
      const dx = (w - dw) * 0.5
      const dy = (h - dh) * 0.2

      targetCtx.save()
      targetCtx.clearRect(0, 0, w, h)
      targetCtx.filter = grayscale ? 'grayscale(100%) contrast(1.04)' : 'saturate(1.12) contrast(1.03)'
      targetCtx.drawImage(sourceImg, dx, dy, dw, dh)
      targetCtx.restore()
    }

    const resize = () => {
      const r = fig.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = Math.max(1, Math.round(r.width))
      h = Math.max(1, Math.round(r.height))

      ;[canvas, mask, bwC, colC, tmp].forEach((c) => {
        c.width = Math.round(w * dpr)
        c.height = Math.round(h * dpr)
      })
      ;[ctx, mCtx, bwCtx, colCtx, tCtx].forEach((c) => {
        c.setTransform(dpr, 0, 0, dpr, 0, 0)
      })

      drawCovered(bwCtx, true)
      drawCovered(colCtx, false)
    }

    sourceImg.onload = () => {
      loaded = true
      resize()
    }
    if (sourceImg.complete && sourceImg.naturalWidth > 0) {
      loaded = true
      resize()
    }

    const stamp = (x: number, y: number, radius = 92) => {
      const g = mCtx.createRadialGradient(x, y, 0, x, y, radius)
      g.addColorStop(0, 'rgba(255, 255, 255, 1)')
      g.addColorStop(0.55, 'rgba(255, 255, 255, 0.82)')
      g.addColorStop(1, 'rgba(255, 255, 255, 0)')
      mCtx.fillStyle = g
      mCtx.beginPath()
      mCtx.arc(x, y, radius, 0, Math.PI * 2)
      mCtx.fill()
    }

    const renderLoop = () => {
      idleFrames++
      const decay = idleFrames > 25 ? Math.min(0.18, 0.016 + (idleFrames - 25) * 0.0025) : 0.016

      mCtx.save()
      mCtx.globalCompositeOperation = 'destination-out'
      mCtx.fillStyle = `rgba(0, 0, 0, ${decay})`
      mCtx.fillRect(0, 0, w, h)
      mCtx.restore()

      // Composite BW * (1 - mask) + Colour * mask
      ctx.clearRect(0, 0, w, h)

      tCtx.save()
      tCtx.globalCompositeOperation = 'source-over'
      tCtx.clearRect(0, 0, w, h)
      tCtx.drawImage(bwC, 0, 0, w, h)
      tCtx.globalCompositeOperation = 'destination-out'
      tCtx.drawImage(mask, 0, 0, w, h)
      tCtx.restore()
      ctx.drawImage(tmp, 0, 0, w, h)

      tCtx.save()
      tCtx.globalCompositeOperation = 'source-over'
      tCtx.clearRect(0, 0, w, h)
      tCtx.drawImage(colC, 0, 0, w, h)
      tCtx.globalCompositeOperation = 'destination-in'
      tCtx.drawImage(mask, 0, 0, w, h)
      tCtx.restore()

      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(tmp, 0, 0, w, h)
      ctx.restore()

      if (idleFrames > 120) {
        active = false
        hasLast = false
        img.style.opacity = '1'
        ctx.clearRect(0, 0, w, h)
        mCtx.clearRect(0, 0, w, h)
        rafId = 0
        return
      }

      rafId = requestAnimationFrame(renderLoop)
    }

    const onPointerMove = (e: PointerEvent) => {
      if (!loaded) return
      const r = fig.getBoundingClientRect()
      const pad = 143
      if (
        e.clientX < r.left - pad ||
        e.clientX > r.right + pad ||
        e.clientY < r.top - pad ||
        e.clientY > r.bottom + pad
      ) {
        hasLast = false
        return
      }

      const x = e.clientX - r.left
      const y = e.clientY - r.top
      idleFrames = 0

      if (!hasLast) {
        stamp(x, y)
      } else {
        const dist = Math.hypot(x - lastX, y - lastY)
        const steps = Math.min(60, Math.max(1, Math.ceil(dist / 26)))
        for (let s = 1; s <= steps; s++) {
          const p = s / steps
          stamp(lastX + (x - lastX) * p, lastY + (y - lastY) * p)
        }
      }
      lastX = x
      lastY = y
      hasLast = true

      if (!active) {
        active = true
        rafId = requestAnimationFrame(() => {
          renderLoop()
          img.style.opacity = '0'
        })
      }
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', resize)
      img.style.opacity = '1'
    }
  }, [])

  return (
    <section id="home" className="hero">
      <div className="shell hero__grid">
        {/* Left: Editorial Headline & Actions */}
        <div>
          <p className="eyebrow rv" style={{ '--d': '150ms' } as CSSProperties}>
            B.Tech CSE · IIIT Kottayam · NIT Warangal Research Intern
          </p>

          <h1 className="h1 rv" style={{ '--d': '200ms' } as CSSProperties}>
            Hi, I&apos;m Yashwanth.
            <br />
            I&apos;m a{' '}
            <span className="cal-flip-wrap">
              <span ref={calRef} id="cal" className="cal-flip">
                {HERO_FLIP_ROLES[roleIdx]}
              </span>
            </span>
            .
          </h1>

          <p className="hero__sub rv" style={{ '--d': '350ms' } as CSSProperties}>
            Engineering end-to-end transactional ERPs, hybrid quantum-classical neural networks,
            and computer vision research systems from Tamil Nadu, India.
          </p>

          <div className="ctas rv" style={{ '--d': '550ms' } as CSSProperties}>
            <button
              type="button"
              className="pill pill--dark pill--arrow"
              onClick={onOpenContact}
            >
              Hire me
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button type="button" className="pill pill--outline" onClick={onSeeWork}>
              See my work
            </button>

            <button type="button" className="pill pill--outline" onClick={downloadResume}>
              <Download className="w-4 h-4" />
              Download CV
            </button>
          </div>
        </div>

        {/* Right: Portrait Stage + Liquid Color Reveal + Ability Card Trigger */}
        <div className="hero__stage">
          <div
            ref={figRef}
            id="fig"
            className="fig"
            onClick={onOpenAbilityCard}
          >
            <img ref={imgRef} id="figBase" src="/profile.jpeg" alt="Yashwanth S" />
            <canvas ref={canvasRef} id="figCanvas" className="fig__canvas" aria-hidden="true" />
            <button
              type="button"
              id="holoOpen"
              className="fig__card"
              aria-haspopup="dialog"
              aria-controls="holo"
              onClick={(e) => {
                e.stopPropagation()
                onOpenAbilityCard()
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              My ability card
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Meta Bar */}
      <div className="shell hero__bar rv" style={{ '--d': '850ms' } as CSSProperties}>
        <span>AVAILABLE FOR WORK &amp; INTERNSHIPS</span>
        <span>TAMIL NADU, INDIA · REMOTE-FIRST</span>
        <button
          type="button"
          onClick={onSeeWork}
          className="inline-flex items-center gap-1.5 bg-transparent border-0 text-inherit font-inherit text-xs font-medium uppercase tracking-wider cursor-pointer p-0"
        >
          SCROLL TO EXPLORE
          <ArrowDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </section>
  )
}
