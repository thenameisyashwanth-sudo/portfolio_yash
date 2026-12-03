import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { RotateCcw } from 'lucide-react'
import { STORY_CHAPTERS } from '@/data/portfolioData'

export default function StoryTimeline() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const chapterRefs = useRef<(HTMLLIElement | null)[]>([])

  const [progress, setProgress] = useState(0)
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const sec = sectionRef.current
    const line = lineRef.current
    if (!sec || !line) return

    const drawClockTunnel = (p: number) => {
      const canvas = canvasRef.current
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const rect = canvas.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.round(rect.width)
      const h = Math.round(rect.height)

      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr)
        canvas.height = Math.round(h * dpr)
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      const isDark = document.documentElement.getAttribute('data-mode') === 'dark'
      const strokeRgb = isDark ? '232, 228, 224' : '26, 24, 24'

      const cx = w * 0.5
      const cy = h * 0.5
      const RINGS = 16
      const GAP = 340
      const FOCAL = 520
      const R = 620
      const TICKS = 60
      const camZ = p * 4 * GAP * 1.6
      const spin = -p * Math.PI * 1.5

      for (let i = 0; i < RINGS; i++) {
        let z = ((i * GAP - camZ) % (RINGS * GAP) + RINGS * GAP) % (RINGS * GAP)
        if (z < 60) z += RINGS * GAP
        const scale = FOCAL / z
        const radius = R * scale
        if (radius < 12 || radius > Math.max(w, h) * 1.4) continue

        const alpha = Math.max(0.03, Math.min(0.24, (1 - z / (RINGS * GAP)) * 0.28))
        ctx.strokeStyle = `rgba(${strokeRgb}, ${alpha.toFixed(3)})`
        ctx.lineWidth = Math.max(0.75, scale * 1.6)

        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.stroke()

        // 60 radial clock ticks around every 2nd ring
        if (i % 2 === 0) {
          for (let t = 0; t < TICKS; t++) {
            const a = (t / TICKS) * Math.PI * 2 + spin
            const major = t % 5 === 0
            const rIn = radius * (major ? 0.92 : 0.96)
            ctx.beginPath()
            ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn)
            ctx.lineTo(cx + Math.cos(a) * radius, cy + Math.sin(a) * radius)
            ctx.stroke()
          }
        }
      }

      // Subtle dust dots
      ctx.fillStyle = `rgba(${strokeRgb}, 0.14)`
      for (let d = 0; d < 42; d++) {
        const ang = d * 2.39996 + spin * 0.35
        const dist = ((d * 73 + camZ * 0.15) % (Math.min(w, h) * 0.45))
        ctx.beginPath()
        ctx.arc(cx + Math.cos(ang) * dist, cy + Math.sin(ang) * dist, 1.2, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const update = () => {
      const mid = window.innerHeight * 0.5
      const lr = line.getBoundingClientRect()
      const total = Math.max(1, lr.height)
      const raw = (mid - lr.top) / total
      const p = Math.max(0, Math.min(1, raw))

      setProgress(p)
      sec.style.setProperty('--p', p.toFixed(4))

      let current = 0
      chapterRefs.current.forEach((ch, idx) => {
        if (!ch) return
        const cr = ch.getBoundingClientRect()
        if (cr.top < mid + 60) {
          current = idx
        }
      })

      setActiveIdx(current)
      drawClockTunnel(p)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const mo = new MutationObserver(() => update())
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mode'] })

    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      mo.disconnect()
    }
  }, [])

  const activeChapter = STORY_CHAPTERS[activeIdx] ?? STORY_CHAPTERS[0]
  const yearDigits = activeChapter.year.padStart(4, '0').split('')
  const counterLabel = `${String(activeIdx + 1).padStart(2, '0')} / ${String(
    STORY_CHAPTERS.length
  ).padStart(2, '0')}`

  return (
    <section
      ref={sectionRef}
      id="about"
      className={`story ${activeChapter.isNow ? 'is-now' : ''}`}
    >
      {/* Ambient Chapter Glows */}
      <div className="story__amb" aria-hidden="true">
        {STORY_CHAPTERS.map((ch, idx) => (
          <i
            key={ch.id}
            style={{
              background: ch.ambient,
              left: idx % 2 === 0 ? '-10%' : '45%',
              top: `${10 + idx * 14}%`,
              opacity: activeIdx === idx ? 1 : 0,
            }}
          />
        ))}
      </div>

      <div className="shell">
        <div className="story__head">
          <p className="eyebrow m-0">My story</p>
          <h2 className="story__h">Let&apos;s go back in time.</h2>
        </div>

        <div className="story__stage">
          {/* Left Sticky Clock + Year Odometer */}
          <div className="story__clock">
            <canvas ref={canvasRef} className="story__bg hidden md:block" aria-hidden="true" />

            <div className="story__clock-ui">
              <div className="story__yr" aria-label={`Year ${activeChapter.year}`}>
                {yearDigits.map((digit, idx) => (
                  <span key={idx} className="dg">
                    <span
                      className="dg__c"
                      style={{ '--d': Number(digit) } as CSSProperties}
                    >
                      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                        <span key={n}>{n}</span>
                      ))}
                    </span>
                  </span>
                ))}
              </div>

              <p className="story__when">{activeChapter.when}</p>

              <div className="story__meter">
                <RotateCcw className="story__rw" aria-hidden="true" />
                <span className="story__cnt">{counterLabel}</span>
                <span className="story__bar">
                  <b style={{ '--p': progress } as CSSProperties} />
                </span>
              </div>
            </div>
          </div>

          {/* Right Scrolling Timeline Spine & Chapters */}
          <div ref={lineRef} className="story__line">
            <div className="story__rail" aria-hidden="true">
              <div
                className="story__rail-fill"
                style={{ '--p': progress } as CSSProperties}
              />
            </div>

            <ol className="story__list">
              {STORY_CHAPTERS.map((ch, idx) => {
                const isLit = idx <= activeIdx
                return (
                  <li
                    key={ch.id}
                    ref={(el) => {
                      chapterRefs.current[idx] = el
                    }}
                    className={`ch ${isLit ? 'on' : ''} ${ch.isNow ? 'is-now' : ''}`}
                  >
                    <span className="ch__node" aria-hidden="true" />
                    <p className="ch__date">{ch.when}</p>
                    <h3 className="ch__t">{ch.title}</h3>
                    <p className="ch__org">{ch.org}</p>
                    <ul className="ch__b">
                      {ch.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
