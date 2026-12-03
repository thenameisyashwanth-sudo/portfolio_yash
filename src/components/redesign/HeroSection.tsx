import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, Download } from 'lucide-react'
import { HERO_FLIP_ROLES } from '@/data/portfolioData'
import { downloadResume } from '@/lib/resume'

interface HeroSectionProps {
  onOpenContact: () => void
  onOpenAbilityCard: () => void
  onSeeWork: () => void
}

const RING_COUNT = 8

export default function HeroSection({
  onOpenContact,
  onOpenAbilityCard,
  onSeeWork,
}: HeroSectionProps) {
  const calRef = useRef<HTMLSpanElement>(null)
  const leafRef = useRef<HTMLSpanElement>(null)
  const shadeRef = useRef<HTMLSpanElement>(null)
  const measureCurrRef = useRef<HTMLSpanElement>(null)
  const measureNextRef = useRef<HTMLSpanElement>(null)
  const figRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const [roleIdx, setRoleIdx] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [calWidthPx, setCalWidthPx] = useState<string>('11.5em')

  const nextIdx = (roleIdx + 1) % HERO_FLIP_ROLES.length

  // Measure calendar width cleanly after fonts load, role changes, or resize
  useEffect(() => {
    const updateWidth = () => {
      const currW = measureCurrRef.current?.getBoundingClientRect().width ?? 0
      const nextW = measureNextRef.current?.getBoundingClientRect().width ?? 0
      const targetW = flipping ? Math.max(currW, nextW) : currW
      if (targetW > 0) {
        setCalWidthPx(`${Math.ceil(targetW + 14)}px`)
      }
    }

    updateWidth()
    document.fonts?.ready.then(updateWidth)
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [roleIdx, flipping])

  // Real 3D spiral desk-calendar leaf flip animation every 1700ms hold + 1250ms flip
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let holdTimer = 0
    let stopped = false

    const scheduleFlip = () => {
      holdTimer = window.setTimeout(() => {
        if (stopped) return
        const leaf = leafRef.current
        const shade = shadeRef.current
        if (!leaf) return

        setFlipping(true)

        const anim = leaf.animate(
          [
            { transform: 'translateZ(0.004em) rotateX(0deg)' },
            { transform: 'translateZ(0.004em) rotateX(352deg)' },
          ],
          {
            duration: 1250,
            easing: 'cubic-bezier(0.5, 0.05, 0.2, 1)',
            fill: 'forwards',
          }
        )

        shade?.animate(
          [{ opacity: 0 }, { opacity: 0.75, offset: 0.45 }, { opacity: 0 }],
          { duration: 1250, easing: 'ease-in-out' }
        )

        anim.onfinish = () => {
          if (stopped) return
          anim.cancel()
          setFlipping(false)
          setRoleIdx((prev) => (prev + 1) % HERO_FLIP_ROLES.length)
          scheduleFlip()
        }
      }, 1700)
    }

    scheduleFlip()
    return () => {
      stopped = true
      clearTimeout(holdTimer)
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

  const renderHoles = () => (
    <span className="cal__holes" aria-hidden="true">
      {Array.from({ length: RING_COUNT }).map((_, i) => (
        <i key={i} />
      ))}
    </span>
  )

  const pageLabel = `${String(roleIdx + 1).padStart(2, '0')} / ${String(
    HERO_FLIP_ROLES.length
  ).padStart(2, '0')}`
  const nextPageLabel = `${String(nextIdx + 1).padStart(2, '0')} / ${String(
    HERO_FLIP_ROLES.length
  ).padStart(2, '0')}`

  return (
    <section id="home" className="hero">
      <div className="shell hero__grid">
        {/* Left: Editorial Headline, 3D Desk Flip Calendar & Personal Bio */}
        <div>
          <p className="eyebrow rv" style={{ '--d': '200ms' } as CSSProperties}>
            Full-Stack &amp; Machine Learning Engineer
          </p>

          <h1 className="h1">
            <span className="sr-only">
              Hi, I&apos;m Yashwanth. I am a full-stack developer and machine learning engineer.
            </span>
            <span aria-hidden="true">
              <span className="line">
                <span style={{ '--d': '250ms' } as CSSProperties}>Hi, I&apos;m Yashwanth.</span>
              </span>
              <span className="line">
                <span className="soft" style={{ '--d': '370ms' } as CSSProperties}>
                  I am a
                </span>
              </span>
              <span className="cal-line">
                <span
                  ref={calRef}
                  id="cal"
                  className="cal rv"
                  style={{ '--d': '520ms', '--cal-w': calWidthPx } as CSSProperties}
                >
                  <span className="cal__body" style={{ '--cal-w': calWidthPx } as CSSProperties}>
                    <span className="cal__stand" />
                    <span className="cal__stack">
                      <span className="cal__back">{renderHoles()}</span>
                      <span className="cal__page">
                        {renderHoles()}
                        <span className="cal__word">{HERO_FLIP_ROLES[nextIdx]}</span>
                        <span className="cal__no">{nextPageLabel}</span>
                      </span>
                      <span ref={leafRef} className="cal__leaf">
                        <span className="cal__face">
                          {renderHoles()}
                          <span className="cal__word">{HERO_FLIP_ROLES[roleIdx]}</span>
                          <span className="cal__no">{pageLabel}</span>
                          <span ref={shadeRef} className="cal__shade" />
                        </span>
                        <span className="cal__rear">{renderHoles()}</span>
                      </span>
                    </span>
                    <span className="cal__rings">
                      {Array.from({ length: RING_COUNT }).map((_, i) => (
                        <i key={i} />
                      ))}
                    </span>
                  </span>
                  <span ref={measureCurrRef} className="cal__measure">
                    {HERO_FLIP_ROLES[roleIdx]}
                  </span>
                  <span ref={measureNextRef} className="cal__measure">
                    {HERO_FLIP_ROLES[nextIdx]}
                  </span>
                </span>
              </span>
            </span>
          </h1>

          <p className="hero__sub rv" style={{ '--d': '620ms' } as CSSProperties}>
            B.Tech student at IIIT Kottayam. Building scalable web applications with React and
            full-stack technologies, alongside machine learning research. Passionate about clean
            code and continuous learning.
          </p>

          <div className="ctas rv" style={{ '--d': '750ms' } as CSSProperties}>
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

        {/* Right: Portrait Stage + Liquid Color Reveal + Exact Ability Card Pill */}
        <div className="hero__stage">
          <div ref={figRef} id="fig" className="fig" onClick={onOpenAbilityCard}>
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
              My ability card
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Meta Bar */}
      <div className="shell hero__bar rv" style={{ '--d': '850ms' } as CSSProperties}>
        <span>AVAILABLE FOR WORK</span>
        <span>BASED IN INDIA · OPEN WORLDWIDE (ON-SITE &amp; REMOTE)</span>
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
