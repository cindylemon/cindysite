import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import trainCar from '../../assets/train.svg'
import { jobs, clubs } from './data.js'
import './Experiences.css'

const SPEED = 35 // train auto-scroll speed, px per second (lower = slower)
const DIRECTION = -1 // -1 = train drifts right (cars enter from the left), 1 = drifts left
const RESUME_DELAY = 1500 // ms of quiet after a manual scroll before it drifts again
const COPIES = 4 // how many times the cars repeat to fake an endless loop

/* ---------- the modal ---------- */
// Uses the native <dialog>: showModal() gives us the dimmed backdrop, focus
// trapping, Esc-to-close and focus restore for free.
function ExperienceModal({ item, onClose }) {
  const ref = useRef(null)

  useEffect(() => {
    // StrictMode runs effects twice in dev; showModal() on an open dialog throws
    if (ref.current && !ref.current.open) ref.current.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="modal-title"
      onClose={onClose}
      // a click on the dimmed backdrop lands on the <dialog> itself, not the panel
      onClick={(e) => e.target === ref.current && ref.current.close()}
    >
      <div className="modal-panel">
        <button className="modal-close" aria-label="Close" onClick={() => ref.current.close()}>
          X
        </button>
        <h2 id="modal-title" className="modal-title">{item.title}</h2>
        {item.positions ? (
          // several roles at one org: overall span up top, then one block per role
          <>
            <p className="modal-sub">{item.dates}</p>
            <p className="modal-summary" dangerouslySetInnerHTML={{ __html: item.summary }} />
            {item.positions.map((p) => (
              <section key={p.role} className="modal-position">
                <h3 className="modal-heading">{p.role}, {p.dates}</h3>
                <ul>
                  {p.responsibilities.map((r) => <li key={r} dangerouslySetInnerHTML={{ __html: r }} />)}
                </ul>
              </section>
            ))}
          </>
        ) : (
          <>
            <p className="modal-sub">{item.role}, {item.dates}</p>
            <p className="modal-summary" dangerouslySetInnerHTML={{ __html: item.summary }} />
            <h3 className="modal-heading">Responsibilities:</h3>
            <ul>
              {item.responsibilities.map((r) => <li key={r} dangerouslySetInnerHTML={{ __html: r }} />)}
            </ul>
          </>
        )}
      </div>
    </dialog>
  )
}

/* ---------- the scrolling train ---------- */
function Train({ paused, onSelect }) {
  const scroller = useRef(null)
  const pausedRef = useRef(paused)
  const hovering = useRef(false)
  const focused = useRef(false)
  const lastInteract = useRef(0)
  const lastSet = useRef(0) // the scrollLeft *we* last wrote, to tell our scrolls from the user's
  const drag = useRef(null)

  useEffect(() => { pausedRef.current = paused }, [paused])

  useEffect(() => {
    const el = scroller.current
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const loop = () => el.scrollWidth / COPIES // width of one full set of cars

    // Keep scrollLeft inside the 2nd copy; jumping by exactly one loop is invisible.
    const wrap = () => {
      const w = loop()
      if (el.scrollLeft >= 2 * w) el.scrollLeft -= w
      else if (el.scrollLeft < w) el.scrollLeft += w
      lastSet.current = el.scrollLeft
    }

    el.scrollLeft = loop()
    lastSet.current = el.scrollLeft

    // Any scroll that isn't ours (swipe momentum, scrollbar, keyboard) counts as the user.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - lastSet.current) > 2) lastInteract.current = performance.now()
      wrap()
    }
    // A normal mouse wheel only goes up/down, so map it to sideways on the train.
    const onWheel = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault()
        el.scrollLeft += e.deltaY
      }
      lastInteract.current = performance.now()
    }
    el.addEventListener('scroll', onScroll)
    el.addEventListener('wheel', onWheel, { passive: false }) // must be non-passive to preventDefault

    // browsers can round scrollLeft to whole pixels, so we track the exact position ourselves
    let pos = el.scrollLeft
    let last = performance.now()
    let raf
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.1)
      last = now
      const idle = now - lastInteract.current > RESUME_DELAY
      if (!pausedRef.current && !hovering.current && !focused.current && idle && !reduceMotion) {
        pos += DIRECTION * SPEED * dt
        el.scrollLeft = pos
        lastSet.current = el.scrollLeft
        const before = el.scrollLeft
        wrap()
        pos += el.scrollLeft - before // if we wrapped, shift our exact position by the same jump
      } else {
        pos = el.scrollLeft // stay in sync with wherever the user left it
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('scroll', onScroll)
      el.removeEventListener('wheel', onWheel)
    }
  }, [])

  // click-and-drag for mouse (touch already scrolls natively)
  const onPointerDown = (e) => {
    lastInteract.current = performance.now()
    if (e.pointerType !== 'mouse') return
    drag.current = { x: e.clientX, start: scroller.current.scrollLeft, moved: false }
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || !(e.buttons & 1)) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 5) d.moved = true
    if (d.moved) {
      scroller.current.scrollLeft = d.start - dx
      lastInteract.current = performance.now()
    }
  }
  const endDrag = () => { setTimeout(() => { drag.current = null }, 0) }
  // if the pointer actually dragged, swallow the click so it doesn't open a modal
  const onClickCapture = (e) => {
    if (drag.current?.moved) {
      e.stopPropagation()
      e.preventDefault()
    }
  }

  return (
    <div
      ref={scroller}
      className="train"
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') hovering.current = true }}
      onPointerLeave={() => { hovering.current = false; endDrag() }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onClickCapture={onClickCapture}
      onFocus={() => { focused.current = true }}
      onBlur={() => { focused.current = false }}
    >
      {Array.from({ length: COPIES }, (_, copy) =>
        clubs.map((club) => (
          <button
            key={`${copy}-${club.id}`}
            className="car"
            onClick={() => onSelect(club)}
            // only the first set is exposed to screen readers / the tab key
            aria-hidden={copy !== 1 || undefined}
            tabIndex={copy === 1 ? 0 : -1}
            aria-label={club.title}
          >
            <img className="car-body" src={trainCar} alt="" width="315" height="176" draggable="false" />
            <img className={`car-logo${club.round ? ' round' : ''}${club.badge ? ' badge' : ''}`} src={club.logo} alt="" draggable="false" />
          </button>
        )),
      )}
    </div>
  )
}

/* ---------- the page ---------- */
export default function Experiences() {
  const [selected, setSelected] = useState(null)

  return (
    <div className="experiences">
      <Link to="/" className="back-link">← back</Link>

      <div className="job-list">
        {jobs.map((job) => (
          <button key={job.id} className="job-card" onClick={() => setSelected(job)}>
            <span className="job-text">
              <span className="job-title">{job.title}</span>
              <span className="job-role">{job.role}</span>
            </span>
            <span className="job-dates">{job.dates} <span aria-hidden="true">→</span></span>
          </button>
        ))}
      </div>

      <div className="rail">
        <Train paused={selected !== null} onSelect={setSelected} />
        <div className="bridge" aria-hidden="true" />
      </div>

      {selected && <ExperienceModal key={selected.id} item={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
