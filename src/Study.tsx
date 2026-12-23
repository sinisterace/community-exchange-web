import { useId, useRef, useState } from 'react'
import { ArrowRight, Check, CursorClick, Expand, X } from './Icons'
import { Practice } from './Practice'
import { byId } from './library'
import { decisions, plates, type PhotoStep, type StudyId } from './studySteps'
import './Study.css'

// URLs are bundled for offline use. The hosted site loads only the screenshots a visitor opens.
const images = import.meta.glob<string>('./screens/*', { eager: true, query: '?url', import: 'default' })
export const imageFor = (step: PhotoStep) => images['./screens/' + step.frame + '.' + plates[step.frame][3]]

const bounded = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value))
function InspectImage({ step, nearTop }: { step: PhotoStep; nearTop: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [zoom, setZoom] = useState(false)
  return (
    <>
      <button
        type="button"
        className={'expand-shot' + (nearTop ? ' lower' : '')}
        title="View full screenshot"
        aria-label="View full screenshot"
        onClick={() => {
          setZoom(false)
          dialog.current?.showModal()
        }}
      >
        <Expand size={16} />
      </button>
      <dialog
        className="shot-dialog"
        aria-label={'Ashby screenshot · ' + step.title}
        ref={dialog}
        onKeyDown={(e) => e.stopPropagation()}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="shot-bar">
          <strong>{step.title}</strong>
          <button onClick={() => setZoom(!zoom)}>{zoom ? 'Fit image' : 'Zoom in'}</button>
          <button onClick={() => dialog.current?.close()} aria-label="Close screenshot">
            <X size={21} />
          </button>
        </div>
        <div className="shot-scroll" tabIndex={0} role="region" aria-label="Screenshot" data-zoom={zoom}>
          <img
            src={imageFor(step)}
            alt={step.label}
            style={zoom ? { width: Math.max(1050, plates[step.frame][0] * 1.4) } : {}}
          />
        </div>
      </dialog>
    </>
  )
}
export function Photo({
  step,
  index,
  total,
  width,
  home,
  advance,
}: {
  step: PhotoStep
  index: number
  total: number
  width: number
  home: boolean
  advance: () => void
}) {
  const note = useId()
  const [iw, ih] = plates[step.frame]
  const [x, y, w, h] = step.target
  const [vx, vy, vw, vh] = step.view ?? [0, 0, iw, ih]
  const height = Math.round(bounded(width * 0.44, 245, home ? 390 : 455))
  const pad = width < 540 ? 12 : 24
  const usable = width - pad * 2,
    available = height - pad * 2
  const fit = Math.min(usable / vw, available / vh)
  // Pan to the active control at phone widths, keeping the whole hit area in view.
  const legible = width >= 700 ? (iw <= 1000 ? 0.85 : 0.7) : iw <= 1000 ? 1.04 : 0.93
  const scale = Math.min(Math.max(fit, legible), 1.6, (usable - 16) / w, (available - 16) / h)
  const frameW = Math.min(usable, vw * scale),
    frameH = Math.min(available, vh * scale)
  const scrollX = bounded((x + w / 2 - vx) * scale - frameW / 2, 0, vw * scale - frameW)
  const scrollY = bounded((y + h / 2 - vy) * scale - frameH / 2, 0, vh * scale - frameH)
  const left = (width - frameW) / 2 + (x - vx) * scale - scrollX,
    top = (height - frameH) / 2 + (y - vy) * scale - scrollY
  const rect = { left, top, width: w * scale, height: h * scale }
  const spaceRight = width - left - rect.width
  const side = spaceRight > left ? 'right' : 'left'
  const cue = home && index === 0 && width > 460 && Math.max(spaceRight, left) > 140
  return (
    <>
      <div className="tour-window study-window" style={{ height }}>
        <div className="study-image" style={{ width: frameW, height: frameH }}>
          <img
            src={imageFor(step)}
            alt=""
            style={{ width: iw * scale, left: -vx * scale - scrollX, top: -vy * scale - scrollY }}
          />
        </div>
        <InspectImage step={step} nearTop={top < 55 && spaceRight < 70} />
        {cue && (
          <button
            type="button"
            tabIndex={-1}
            onClick={advance}
            className={'mini-cue ' + side}
            style={{
              top: top + rect.height / 2,
              ...(side === 'right' ? { left: left + rect.width + 19 } : { right: width - left + 19 }),
            }}
          >
            <CursorClick size={16} />
            Start here
          </button>
        )}
        <button
          className={'tour-target ' + side}
          style={rect}
          aria-label={step.label}
          aria-describedby={note}
          onClick={advance}
        >
          <span />
        </button>
      </div>
      <div className="tour-note" id={note} role="status" aria-atomic="true">
        <div>
          Step {index + 1} of {total}
        </div>
        <h2>{step.title}</h2>
        <p>{step.hint}</p>
      </div>
    </>
  )
}

export function Decision({ id }: { id: StudyId }) {
  const [pick, setPick] = useState<number>()
  const item = decisions[id]
  return (
    <div className="decision">
      <h3>{item.question}</h3>
      <div className="decision-choices">
        {item.choices.map((choice, i) => (
          <button key={choice} aria-pressed={pick === i} onClick={() => setPick(i)}>
            {choice}
            {pick === i && pick === item.correct ? <Check size={17} /> : <ArrowRight size={17} />}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {pick !== undefined && (
          <div className="decision-answer">
            <b>{pick === item.correct ? 'Why this works' : 'Consider another approach'}</b>
            <p>{item.reason}</p>
          </div>
        )}
      </div>
      <details>
        <summary>Explore the case step by step</summary>
        <Practice r={byId(id)} />
      </details>
    </div>
  )
}
