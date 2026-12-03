import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { Check } from 'lucide-react'
import { DOOR_ROOMS, type DoorRoom } from '@/data/portfolioData'
import SkillRoomView from './SkillRoomView'

export interface DoorsCorridorHandle {
  openDoorById: (id: string) => void
  exitTo: (target?: 'home' | 'story' | 'works') => void
}

interface DoorsCorridorProps {
  onDoorZoomChange: (zooming: boolean) => void
  onActiveRoomChange: (roomId: string | null) => void
  onOpenContact: () => void
}

const VISIBLE_DOORS = DOOR_ROOMS.filter((d) => !d.secret)

const DoorsCorridor = forwardRef<DoorsCorridorHandle, DoorsCorridorProps>(
  ({ onDoorZoomChange, onActiveRoomChange, onOpenContact }, ref) => {
    const sectionRef = useRef<HTMLElement>(null)
    const wallvRef = useRef<HTMLDivElement>(null)
    const unitRefs = useRef<(HTMLLIElement | null)[]>([])
    const doorRefs = useRef<(HTMLSpanElement | null)[]>([])
    const cursorRef = useRef<HTMLDivElement>(null)

    const [seen, setSeen] = useState(false)
    const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)
    const [activeRoom, setActiveRoom] = useState<DoorRoom | null>(null)
    const [sheetVisible, setSheetVisible] = useState(false)
    const [cursorOn, setCursorOn] = useState(false)

    // Spring physics per door (0 = closed, 0.1 = 7° ajar on hover, 1 = 70° open)
    const springsRef = useRef(
      VISIBLE_DOORS.map(() => ({ value: 0, target: 0, velocity: 0 }))
    )
    const busyRef = useRef(false)
    const enteredIndexRef = useRef<number | null>(null)

    const onZoomRef = useRef(onDoorZoomChange)
    const onActiveRef = useRef(onActiveRoomChange)
    useEffect(() => {
      onZoomRef.current = onDoorZoomChange
      onActiveRef.current = onActiveRoomChange
    }, [onDoorZoomChange, onActiveRoomChange])

    useEffect(() => {
      onActiveRef.current(activeRoom?.id ?? null)
    }, [activeRoom])

    // Reveal corridor when scrolled into view
    useEffect(() => {
      const el = sectionRef.current
      if (!el) return

      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setSeen(true)
            obs.disconnect()
          }
        },
        { threshold: 0.05 }
      )
      obs.observe(el)
      return () => obs.disconnect()
    }, [])

    // Spring animation loop (tension 120, friction 14) driving rotateY(o * 70deg) & --o
    useEffect(() => {
      let rafId = 0
      let last = performance.now()
      const TENSION = 120
      const FRICTION = 14

      const tick = (now: number) => {
        const dt = Math.min(0.033, (now - last) / 1000)
        last = now

        springsRef.current.forEach((s, idx) => {
          const force = (s.target - s.value) * TENSION
          const accel = force - s.velocity * FRICTION
          s.velocity += accel * dt
          s.value += s.velocity * dt

          if (Math.abs(s.target - s.value) < 0.0008 && Math.abs(s.velocity) < 0.0008) {
            s.value = s.target
            s.velocity = 0
          }

          const doorEl = doorRefs.current[idx]
          const unitEl = unitRefs.current[idx]
          if (doorEl) {
            doorEl.style.transform = `rotateY(${(s.value * 70).toFixed(3)}deg)`
          }
          if (unitEl) {
            unitEl.style.setProperty('--o', s.value.toFixed(4))
          }
        })

        rafId = requestAnimationFrame(tick)
      }

      rafId = requestAnimationFrame(tick)
      return () => cancelAnimationFrame(rafId)
    }, [])

    // Custom "Click to enter" cursor tracking inside corridor
    useEffect(() => {
      const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      if (!fine) return

      const onMove = (e: PointerEvent) => {
        const c = cursorRef.current
        if (!c) return
        c.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
      }
      window.addEventListener('pointermove', onMove, { passive: true })
      return () => window.removeEventListener('pointermove', onMove)
    }, [])

    const setDoorPress = (idx: number, pressed: boolean) => {
      const unit = unitRefs.current[idx]
      if (!unit) return
      unit.classList.toggle('press', pressed)
    }

    const enterRoomDirect = useCallback((room: DoorRoom) => {
      if (busyRef.current) return
      busyRef.current = true
      setHoveredIdx(null)
      setCursorOn(false)
      onZoomRef.current(true)
      document.documentElement.style.overflow = 'hidden'
      setActiveRoom(room)
      requestAnimationFrame(() => {
        setSheetVisible(true)
        onZoomRef.current(false)
      })
    }, [])

    const enterDoor = useCallback((idx: number) => {
      if (busyRef.current) return
      const door = VISIBLE_DOORS[idx]
      if (!door) return

      busyRef.current = true
      enteredIndexRef.current = idx
      setHoveredIdx(null)
      setCursorOn(false)

      // Close sibling doors
      springsRef.current.forEach((s, i) => {
        if (i !== idx) s.target = 0
      })

      // 0ms: press handle lever (-32deg)
      setDoorPress(idx, true)

      // 170ms: swing door 70° open
      window.setTimeout(() => {
        if (springsRef.current[idx]) {
          springsRef.current[idx].target = 1
        }
      }, 170)

      // 380ms: release handle lever
      window.setTimeout(() => {
        setDoorPress(idx, false)
      }, 380)

      // 760ms: zoom through the gap beside the open door (1450ms exponential zoom)
      window.setTimeout(() => {
        const sec = sectionRef.current
        const unit = unitRefs.current[idx]
        if (!sec || !unit) {
          enterRoomDirect(door)
          return
        }

        document.documentElement.style.overflow = 'hidden'
        onZoomRef.current(true)

        const openingEl = unit.querySelector('.opening') as HTMLElement | null
        const r = (openingEl ?? unit).getBoundingClientRect()
        const secRect = sec.getBoundingClientRect()

        // Open doorway gap on the right side as the leaf swings left
        const gapW = Math.max(80, r.width * 0.62)
        const gapH = Math.max(160, r.height * 0.88)
        const gapCenterX = r.right - gapW * 0.52
        const gapCenterY = r.top + r.height * 0.46

        sec.style.transformOrigin = `${gapCenterX - secRect.left}px ${gapCenterY - secRect.top}px`

        const sEnd = Math.max(window.innerWidth / gapW, window.innerHeight / gapH) * 1.15
        const tx = window.innerWidth * 0.5 - gapCenterX
        const ty = window.innerHeight * 0.5 - gapCenterY

        const ZOOM_MS = 1450
        const start = performance.now()

        const zoomStep = (now: number) => {
          const p = Math.min(1, (now - start) / ZOOM_MS)
          const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2
          const sc = Math.exp(Math.log(Math.max(1.01, sEnd)) * e)
          const f = Math.min(1, e * 1.6)

          sec.style.transform = `translate(${tx * f}px, ${ty * f}px) scale(${sc})`

          if (p >= 1 || sc >= sEnd / 1.12) {
            setActiveRoom(door)
            requestAnimationFrame(() => {
              setSheetVisible(true)
              onZoomRef.current(false)
            })
            return
          }
          requestAnimationFrame(zoomStep)
        }

        requestAnimationFrame(zoomStep)
      }, 760)
    }, [enterRoomDirect])

    const leaveWall = useCallback((afterExit?: () => void) => {
      onZoomRef.current(true)
      setSheetVisible(false)

      window.setTimeout(() => {
        setActiveRoom(null)
        const sec = sectionRef.current
        const idx = enteredIndexRef.current

        if (!sec || idx === null) {
          document.documentElement.style.overflow = ''
          onZoomRef.current(false)
          busyRef.current = false
          afterExit?.()
          return
        }

        const currentTransform = sec.style.transform
        const matchScale = currentTransform.match(/scale\(([^)]+)\)/)
        const matchTrans = currentTransform.match(/translate\(([^,]+)px,\s*([^)]+)px\)/)
        const sStart = matchScale ? parseFloat(matchScale[1]) : 1
        const txStart = matchTrans ? parseFloat(matchTrans[1]) : 0
        const tyStart = matchTrans ? parseFloat(matchTrans[2]) : 0

        const OUT_MS = afterExit ? 850 : 1100
        const start = performance.now()

        const zoomOutStep = (now: number) => {
          const p = Math.min(1, (now - start) / OUT_MS)
          const e = 1 - Math.pow(1 - p, 3)
          const sc = Math.exp(Math.log(Math.max(1, sStart)) * (1 - e))
          const tx = txStart * (1 - e)
          const ty = tyStart * (1 - e)

          sec.style.transform = `translate(${tx}px, ${ty}px) scale(${sc})`

          if (p >= 1) {
            sec.style.transform = ''
            sec.style.transformOrigin = ''
            if (springsRef.current[idx]) {
              springsRef.current[idx].target = 0
            }
            enteredIndexRef.current = null
            document.documentElement.style.overflow = ''
            onZoomRef.current(false)
            busyRef.current = false
            afterExit?.()
            return
          }
          requestAnimationFrame(zoomOutStep)
        }

        requestAnimationFrame(zoomOutStep)
      }, 280)
    }, [])

    const launchDoorById = useCallback(
      (id: string) => {
        const visIdx = VISIBLE_DOORS.findIndex((d) => d.id === id)
        if (visIdx !== -1) {
          sectionRef.current?.scrollIntoView({ behavior: 'smooth' })
          window.setTimeout(() => enterDoor(visIdx), 360)
          return
        }
        const secretRoom = DOOR_ROOMS.find((d) => d.id === id)
        if (secretRoom) {
          enterRoomDirect(secretRoom)
        }
      },
      [enterDoor, enterRoomDirect]
    )

    useImperativeHandle(
      ref,
      () => ({
        openDoorById(id: string) {
          if (activeRoom) {
            if (activeRoom.id === id) {
              wallvRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
              return
            }
            leaveWall(() => {
              window.setTimeout(() => launchDoorById(id), 180)
            })
            return
          }
          launchDoorById(id)
        },
        exitTo(target = 'works') {
          if (!activeRoom) {
            if (target === 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
            else if (target === 'story') document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
            else sectionRef.current?.scrollIntoView({ behavior: 'smooth' })
            return
          }
          leaveWall(() => {
            if (target === 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
            else if (target === 'story') document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
          })
        },
      }),
      [activeRoom, launchDoorById, leaveWall]
    )

    // ESC key closes open room sheet
    useEffect(() => {
      if (!activeRoom) return
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') leaveWall()
      }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }, [activeRoom, leaveWall])

    const previewDoor = hoveredIdx !== null ? VISIBLE_DOORS[hoveredIdx] : null

    return (
      <>
        <section
          ref={sectionRef}
          id="works"
          className={`doors ${seen ? 'seen' : ''} ${hoveredIdx !== null ? 'focus' : ''}`}
        >
          <div className="shell">
            <div className="doors__head">
              <h2 className="paint">Magic happens behind the doors</h2>
            </div>

            <div className="doors__stage">
              <ul className="doors__row">
                {VISIBLE_DOORS.map((door, i) => {
                  const isOn = hoveredIdx === i
                  return (
                    <li
                      key={door.id}
                      ref={(el) => {
                        unitRefs.current[i] = el
                      }}
                      className={`unit ${isOn ? 'on' : ''}`}
                      style={
                        {
                          '--i': i,
                          '--door': door.color,
                          '--door-dk': door.colorDark,
                        } as CSSProperties
                      }
                    >
                      <button
                        type="button"
                        className="doorway"
                        aria-label={`Open the ${door.plate} door`}
                        onMouseEnter={() => {
                          if (busyRef.current) return
                          setHoveredIdx(i)
                          setCursorOn(true)
                          springsRef.current[i].target = 0.1
                        }}
                        onMouseLeave={() => {
                          if (busyRef.current) return
                          setHoveredIdx((prev) => (prev === i ? null : prev))
                          setCursorOn(false)
                          springsRef.current[i].target = 0
                        }}
                        onFocus={() => {
                          if (busyRef.current) return
                          setHoveredIdx(i)
                          springsRef.current[i].target = 0.1
                        }}
                        onBlur={() => {
                          if (busyRef.current) return
                          setHoveredIdx((prev) => (prev === i ? null : prev))
                          springsRef.current[i].target = 0
                        }}
                        onClick={() => enterDoor(i)}
                      >
                        <span className="casing" />
                        <span className="opening">
                          <span className="room" />
                          <span
                            ref={(el) => {
                              doorRefs.current[i] = el
                            }}
                            className="door"
                          >
                            <span className="door__flute" />
                            <span className="plate">{door.plate}</span>
                            <span className="handle">
                              <span className="handle__lever" />
                              <span className="handle__lock" />
                            </span>
                            <span className="door__shade" />
                          </span>
                          <span className="sill" />
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>

              {/* Side-Floating Hover Preview over faded adjacent doors */}
              <div
                id="dinfo"
                data-side={hoveredIdx ?? 0}
                className={`dinfo ${previewDoor ? 'on' : ''}`}
                aria-live="polite"
              >
                {previewDoor && (
                  <>
                    <h3 className="dinfo__h">{previewDoor.title}</h3>
                    <p className="dinfo__t">{previewDoor.tagline}</p>
                    <ul className="dinfo__p">
                      {previewDoor.deliverables.map((item, idx) => (
                        <li
                          key={item}
                          style={{ animationDelay: `${idx * 50}ms` }}
                        >
                          <span className="dinfo__chk" aria-hidden="true">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="doors__base" aria-hidden="true" />
        </section>

        {/* Custom Door Cursor */}
        <div
          ref={cursorRef}
          id="doorCursor"
          className={`door-cursor ${cursorOn ? 'on' : ''}`}
          aria-hidden="true"
        >
          Click to enter
        </div>

        {/* Embedded Room Sheet (#wallv) */}
        {activeRoom && (
          <div
            ref={wallvRef}
            id="wallv"
            data-lenis-prevent
            className={`wallv ${sheetVisible ? 'on' : ''}`}
          >
            <SkillRoomView
              room={activeRoom}
              embedded
              onBack={() => leaveWall()}
              onOpenContact={onOpenContact}
              onSelectDoor={(id) => {
                if (activeRoom?.id === id) {
                  wallvRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
                  return
                }
                leaveWall(() => {
                  window.setTimeout(() => launchDoorById(id), 180)
                })
              }}
              onSeeWork={() => leaveWall()}
              onGoHome={() =>
                leaveWall(() => window.scrollTo({ top: 0, behavior: 'smooth' }))
              }
              onGoStory={() =>
                leaveWall(() =>
                  document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
                )
              }
              onScrollTop={() =>
                wallvRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
              }
            />
          </div>
        )}
      </>
    )
  }
)

DoorsCorridor.displayName = 'DoorsCorridor'
export default DoorsCorridor
