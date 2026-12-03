import { useEffect, useState, type CSSProperties } from 'react'

const PILL_LABELS = [
  { label: '01 · Full-Stack Systems', meta: 'TypeScript · React · PostgreSQL' },
  { label: '02 · AI & Computer Vision', meta: 'PyTorch · OpenCV · Biometrics' },
  { label: '03 · Quantum Machine Learning', meta: 'QCQ-CNN · PennyLane · NISQ' },
  { label: '04 · NIT Warangal Research', meta: 'VeinFusionNet · +9.54pp Gain' },
  { label: '05 · IIIT Kottayam · B.Tech CSE', meta: 'Systems · Networks · Compilers' },
  { label: '06 · Yashwanth S · Portfolio', meta: 'Entering Atelier' },
]

interface LoaderCurtainProps {
  onComplete?: () => void
}

export default function LoaderCurtain({ onComplete }: LoaderCurtainProps) {
  const [progress, setProgress] = useState(0)
  const [isOut, setIsOut] = useState(false)
  const [done, setDone] = useState(() =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      document.body.classList.add('ready')
      window.dispatchEvent(new CustomEvent('intro:ready'))
      onComplete?.()
      return
    }

    document.documentElement.style.overflow = 'hidden'
    let rafId = 0
    let shown = 0
    let want = 0.55
    let fontsDone = false
    let loadDone = document.readyState === 'complete'
    let outTimer = 0
    let readyTimer = 0
    let unmountTimer = 0
    let finished = false
    const start = performance.now()
    const FILL = 1450

    document.fonts?.ready.then(() => {
      fontsDone = true
    })

    const onLoad = () => {
      loadDone = true
    }
    window.addEventListener('load', onLoad)

    const tick = (now: number) => {
      const elapsed = now - start
      const timeProgress = Math.min(1, elapsed / FILL)

      if (fontsDone && want < 0.85) want = 0.85
      if (loadDone || elapsed > 1250) want = 1

      const target = Math.min(want, timeProgress)
      shown += (target - shown) * 0.18
      if (target >= 0.995 && shown > 0.992) shown = 1

      setProgress(shown)

      if (shown >= 1 && !finished) {
        finished = true
        outTimer = window.setTimeout(() => {
          setIsOut(true)
          readyTimer = window.setTimeout(() => {
            document.body.classList.add('ready')
          }, 260)
          unmountTimer = window.setTimeout(() => {
            document.documentElement.style.overflow = ''
            window.dispatchEvent(new CustomEvent('intro:ready'))
            setDone(true)
            onComplete?.()
          }, 1150)
        }, 480)
        return
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      clearTimeout(outTimer)
      clearTimeout(readyTimer)
      clearTimeout(unmountTimer)
      window.removeEventListener('load', onLoad)
      document.documentElement.style.overflow = ''
    }
  }, [onComplete])

  if (done) return null

  const pctText = String(Math.round(progress * 100)).padStart(3, '0')

  return (
    <div id="loader" className={`ld ${isOut ? 'out' : ''}`} aria-hidden="true">
      <div className="ld__bg" />
      <div className="ld__pills">
        {PILL_LABELS.map((item, k) => {
          const threshold = k / 6 + 0.02
          const on = progress >= threshold
          const dir = k % 2 === 0 ? 1 : -1
          return (
            <div
              key={item.label}
              className={`ld__pill ${on ? 'on' : ''}`}
              style={{ '--k': k, '--dir': dir } as CSSProperties}
            >
              <span>{item.label}</span>
              <span className="font-mono-code text-[11px] opacity-60 hidden sm:inline">
                {item.meta}
              </span>
            </div>
          )
        })}
      </div>
      <div className="ld__hud">
        <div className="ld__row">
          <span className="ld__label">Yashwanth S · Portfolio</span>
          <span id="ldCount" className="ld__count">
            {pctText}
          </span>
        </div>
        <div className="ld__bar">
          <i style={{ '--p': progress } as CSSProperties} />
        </div>
      </div>
    </div>
  )
}
