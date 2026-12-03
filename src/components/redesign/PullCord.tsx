import { useEffect, useRef } from 'react'

interface PullCordProps {
  isDark: boolean
  onToggleMode: () => void
  hidden?: boolean
}

interface Pt {
  x: number
  y: number
  px: number
  py: number
}

export default function PullCord({ isDark, onToggleMode, hidden = false }: PullCordProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hitRef = useRef<HTMLButtonElement>(null)
  const toggleRef = useRef(onToggleMode)
  const darkRef = useRef(isDark)

  useEffect(() => {
    toggleRef.current = onToggleMode
    darkRef.current = isDark
  }, [onToggleMode, isDark])

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    const hit = hitRef.current
    if (!wrap || !canvas || !hit) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const N = 26
    const STEP = 1 / 120
    const G = 4600
    const ITER = 16
    let vw = window.innerWidth
    let vh = window.innerHeight
    let isMobile = vw < 768
    let EXT_MAX = vw >= 1024 ? 72 : vw >= 768 ? 62 : 54
    let HIDDEN = EXT_MAX + 18
    let L = isMobile ? 74 : Math.max(190, Math.min(270, vh * 0.3))
    let seg = (L + HIDDEN) / N
    let thick = isMobile ? 3.0 : 3.7

    let cvW = Math.min(340, vw)
    let cvH = L + EXT_MAX + 170
    let anchorX = cvW - 40
    let anchorY = -HIDDEN

    let ext = 0
    let extV = 0
    let targetExt = 0
    let dropped = document.body.classList.contains('ready')
    let live = dropped
    let armed = true
    let dragging = false
    let dragPointerId = -1
    let lastClientX = 0
    let lastClientY = 0
    let ptrVX = 0
    let ptrVY = 0
    let sleepFrames = 0
    let asleep = false
    let t = 0
    let rafId = 0

    const pts: Pt[] = []

    const initPoints = () => {
      pts.length = 0
      const startY = dropped ? anchorY : -HIDDEN - L
      for (let i = 0; i <= N; i++) {
        const x = anchorX
        const y = startY + i * seg * (dropped ? 1 : 0.98)
        pts.push({ x, y, px: x, py: y })
      }
    }

    const computeAnchor = () => {
      vw = window.innerWidth
      vh = window.innerHeight
      isMobile = vw < 768
      EXT_MAX = vw >= 1024 ? 72 : vw >= 768 ? 62 : 54
      HIDDEN = EXT_MAX + 18
      L = isMobile ? 74 : Math.max(190, Math.min(270, vh * 0.3))
      seg = (L + HIDDEN) / N
      thick = isMobile ? 3.0 : 3.7

      cvW = Math.min(340, vw)
      cvH = L + EXT_MAX + 170
      wrap.style.height = `${cvH}px`

      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(cvW * dpr)
      canvas.height = Math.round(cvH * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const clockEl = document.querySelector('.hdr .clock')
      if (vw >= 1200 && clockEl) {
        const cr = clockEl.getBoundingClientRect()
        const rightOffset = Math.max(18, vw - cr.right - 22)
        anchorX = cvW - rightOffset
      } else {
        anchorX = cvW - (isMobile ? 28 : 38)
      }
      anchorY = -HIDDEN
    }

    computeAnchor()
    initPoints()

    const wake = () => {
      asleep = false
      sleepFrames = 0
    }

    const triggerDrop = () => {
      if (dropped) return
      window.setTimeout(() => {
        dropped = true
        wake()
        if (pts[N]) {
          pts[N].px = pts[N].x - 0.65
        }
        window.setTimeout(() => {
          live = true
        }, 850)
      }, 650)
    }

    window.addEventListener('intro:ready', triggerDrop)
    if (!dropped) {
      // Fallback if intro event already fired or reduced motion
      window.setTimeout(triggerDrop, 2600)
    }

    const fireSwitch = () => {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(12)
      }
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => void
      }
      if (doc.startViewTransition) {
        doc.startViewTransition(() => {
          toggleRef.current()
        })
      } else {
        toggleRef.current()
      }
    }

    const tug = () => {
      wake()
      extV = EXT_MAX * 44
      if (pts[N]) {
        pts[N].px = pts[N].x + 1.5
      }
      fireSwitch()
    }

    const toLocal = (clientX: number, clientY: number) => {
      const r = wrap.getBoundingClientRect()
      return { x: clientX - r.left, y: clientY - r.top }
    }

    const onHitDown = (e: PointerEvent) => {
      e.preventDefault()
      dragging = true
      dragPointerId = e.pointerId
      hit.classList.add('grabbing')
      hit.setPointerCapture(e.pointerId)
      lastClientX = e.clientX
      lastClientY = e.clientY
      ptrVX = 0
      ptrVY = 0
      wake()
    }

    const onWindowMove = (e: PointerEvent) => {
      const local = toLocal(e.clientX, e.clientY)
      if (dragging && e.pointerId === dragPointerId) {
        ptrVX = e.clientX - lastClientX
        ptrVY = e.clientY - lastClientY
        lastClientX = e.clientX
        lastClientY = e.clientY

        const rawPull = Math.max(0, local.y - (anchorY + L + HIDDEN))
        // Asymptotic resistance beyond EXT_MAX
        targetExt =
          rawPull <= EXT_MAX
            ? rawPull
            : EXT_MAX + (rawPull - EXT_MAX) * 0.18

        pts[N].x = Math.max(24, Math.min(cvW - 14, local.x))
        pts[N].y = anchorY + HIDDEN + L + ext

        if (armed && ext > EXT_MAX * 0.8) {
          armed = false
          fireSwitch()
        } else if (!armed && ext < EXT_MAX * 0.22) {
          armed = true
        }
        wake()
        return
      }

      if (!live) return
      // Gentle brush interaction along the rope on hover
      for (let i = 4; i <= N; i++) {
        const dx = pts[i].x - local.x
        const dy = pts[i].y - local.y
        const d = Math.hypot(dx, dy)
        if (d < 16 && d > 0.001) {
          const push = (1 - d / 16) * 0.35
          pts[i].x += (dx / d) * push
          pts[i].y += (dy / d) * push
          wake()
        }
      }
    }

    const onWindowUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== dragPointerId) return
      const wasTap = Math.abs(targetExt) < 8 && Math.hypot(ptrVX, ptrVY) < 4
      dragging = false
      dragPointerId = -1
      hit.classList.remove('grabbing')
      targetExt = 0
      armed = true
      if (wasTap) {
        tug()
      } else {
        pts[N].px = pts[N].x - ptrVX * 0.5
        pts[N].py = pts[N].y - ptrVY * 0.5
      }
      wake()
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        tug()
      }
    }

    hit.addEventListener('pointerdown', onHitDown)
    hit.addEventListener('keydown', onKeyDown)
    window.addEventListener('pointermove', onWindowMove)
    window.addEventListener('pointerup', onWindowUp)
    window.addEventListener('pointercancel', onWindowUp)
    window.addEventListener('resize', computeAnchor)

    const drawKnob = (kx: number, ky: number, ang: number) => {
      ctx.save()
      ctx.translate(kx, ky)
      ctx.rotate(ang)

      // Brass crimped ferrule
      const brass = ctx.createLinearGradient(-4.5, -9, 4.5, -9)
      brass.addColorStop(0, '#5b4a2c')
      brass.addColorStop(0.35, '#e8d59e')
      brass.addColorStop(0.68, '#b0924f')
      brass.addColorStop(1, '#4a3a1f')
      ctx.fillStyle = brass
      ctx.beginPath()
      ctx.roundRect(-4.2, -10, 8.4, 7, 1.5)
      ctx.fill()

      // Teardrop walnut knob body
      ctx.beginPath()
      ctx.moveTo(-4, -3)
      ctx.bezierCurveTo(-7.8, 3, -9.5, 11.5, -5.8, 17.5)
      ctx.bezierCurveTo(-2.5, 21.5, 2.5, 21.5, 5.8, 17.5)
      ctx.bezierCurveTo(9.5, 11.5, 7.8, 3, 4, -3)
      ctx.closePath()

      const wood = ctx.createLinearGradient(-9, -3, 9, 20)
      wood.addColorStop(0, '#462a18')
      wood.addColorStop(0.32, '#a8693d')
      wood.addColorStop(0.7, '#5a341d')
      wood.addColorStop(1, '#1d110a')
      ctx.fillStyle = wood
      ctx.fill()

      // Subtle wood specular highlight
      ctx.strokeStyle = 'rgba(255, 232, 205, 0.35)'
      ctx.lineWidth = 1.1
      ctx.beginPath()
      ctx.moveTo(-3.2, 0)
      ctx.quadraticCurveTo(-5.5, 9, -3.2, 15.5)
      ctx.stroke()

      ctx.restore()
    }

    const drawRope = (shadowOnly: boolean) => {
      ctx.save()
      if (shadowOnly) {
        const shadowAlpha = darkRef.current ? 0.55 : 0.2
        ctx.translate(7, 11)
        ctx.filter = 'blur(3px)'
        ctx.strokeStyle = `rgba(0, 0, 0, ${shadowAlpha})`
      }

      const tracePath = () => {
        ctx.beginPath()
        ctx.moveTo(pts[0].x, pts[0].y)
        for (let i = 1; i < N; i++) {
          const mx = (pts[i].x + pts[i + 1].x) * 0.5
          const my = (pts[i].y + pts[i + 1].y) * 0.5
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my)
        }
        ctx.lineTo(pts[N].x, pts[N].y)
      }

      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      if (shadowOnly) {
        ctx.lineWidth = thick + 1.5
        tracePath()
        ctx.stroke()
        ctx.restore()
        return
      }

      // Outer cord edge
      ctx.strokeStyle = '#6f6455'
      ctx.lineWidth = thick + 1.3
      tracePath()
      ctx.stroke()

      // Braided cotton body
      ctx.strokeStyle = '#d6ccba'
      ctx.lineWidth = thick
      tracePath()
      ctx.stroke()

      // Diagonal braid hatches
      ctx.strokeStyle = 'rgba(96, 82, 64, 0.52)'
      ctx.lineWidth = 1
      for (let i = 1; i < N; i += 2) {
        const a = pts[i - 1]
        const b = pts[i]
        const nx = (b.y - a.y)
        const ny = -(b.x - a.x)
        const len = Math.hypot(nx, ny) || 1
        const ux = (nx / len) * (thick * 0.45)
        const uy = (ny / len) * (thick * 0.45)
        ctx.beginPath()
        ctx.moveTo(b.x - ux, b.y - uy)
        ctx.lineTo(b.x + ux, b.y + uy)
        ctx.stroke()
      }

      // Top-left cotton highlight
      ctx.strokeStyle = 'rgba(255, 252, 244, 0.5)'
      ctx.lineWidth = 1
      ctx.translate(-0.7, -0.5)
      tracePath()
      ctx.stroke()
      ctx.restore()
    }

    const draw = () => {
      ctx.clearRect(0, 0, cvW, cvH)

      const tail = pts[N]
      const prev = pts[N - 1]
      const ang = Math.atan2(tail.x - prev.x, tail.y - prev.y) * -0.85

      drawRope(true)
      drawRope(false)
      drawKnob(tail.x, tail.y, ang)

      hit.style.transform = `translate(${tail.x}px, ${tail.y + 8}px)`
    }

    const stepPhysics = () => {
      t += STEP
      if (dragging) {
        ext += (targetExt - ext) * 0.55
      } else {
        extV += (-760 * ext - 21 * extV) * STEP
        ext += extV * STEP
        if (Math.abs(ext) < 0.05 && Math.abs(extV) < 0.05) {
          ext = 0
          extV = 0
        }
      }

      const topY = dropped ? anchorY + ext : -HIDDEN - L * 0.65
      pts[0].x = anchorX
      pts[0].y = topY
      pts[0].px = anchorX
      pts[0].py = topY

      const damp = dragging ? 0.992 : 0.9875
      const wind = Math.sin(t * 1.45) * 42 + Math.cos(t * 0.7) * 24

      let totalMotion = Math.abs(extV)
      for (let i = 1; i <= N; i++) {
        const p = pts[i]
        const vx = (p.x - p.px) * damp
        const vy = (p.y - p.py) * damp
        p.px = p.x
        p.py = p.y
        p.x += vx + wind * STEP * STEP
        p.y += vy + G * STEP * STEP
        totalMotion += Math.abs(vx) + Math.abs(vy)
      }

      for (let it = 0; it < ITER; it++) {
        pts[0].x = anchorX
        pts[0].y = topY
        for (let i = 0; i < N; i++) {
          const a = pts[i]
          const b = pts[i + 1]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const d = Math.hypot(dx, dy) || 0.0001
          const diff = (d - seg) / d
          if (i === 0) {
            b.x -= dx * diff
            b.y -= dy * diff
          } else {
            a.x += dx * diff * 0.5
            a.y += dy * diff * 0.5
            b.x -= dx * diff * 0.5
            b.y -= dy * diff * 0.5
          }
        }
      }

      if (dragging) {
        pts[N].y = Math.max(pts[N].y, topY + L + HIDDEN * 0.9)
      }

      if (!dragging && live && totalMotion < 0.06) {
        sleepFrames++
        if (sleepFrames > 30) asleep = true
      } else {
        sleepFrames = 0
      }
    }

    let lastTime = performance.now()
    let acc = 0

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now

      if (!asleep) {
        acc += dt
        while (acc >= STEP) {
          stepPhysics()
          acc -= STEP
        }
        draw()
      }
      rafId = requestAnimationFrame(loop)
    }

    draw()
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('intro:ready', triggerDrop)
      hit.removeEventListener('pointerdown', onHitDown)
      hit.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('pointermove', onWindowMove)
      window.removeEventListener('pointerup', onWindowUp)
      window.removeEventListener('pointercancel', onWindowUp)
      window.removeEventListener('resize', computeAnchor)
    }
  }, [])

  return (
    <div ref={wrapRef} id="cord" className={`cord ${hidden ? 'away' : ''}`}>
      <canvas ref={canvasRef} className="cord__cv" aria-hidden="true" />
      <button
        ref={hitRef}
        id="cordHit"
        type="button"
        className="cord__hit"
        role="switch"
        aria-checked={isDark}
        aria-label="Dark mode (pull the cord)"
        title="Pull cord to toggle light/dark mode"
      />
    </div>
  )
}
