import { useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Globe2,
  Layers3,
  MessageSquareText,
  Users,
  ChartNoAxesColumn,
  Bot,
  Workflow,
} from './Icons'
import { Prompt } from './Prompt'
import { samples, scenarios } from './examples'
const scenarioIcons = [Layers3, Users, Globe2]
import { departments, funnel, percent, periods } from './logic'
import { track } from './store'
import type { Resource } from './library'
type Interact = (complete?: boolean) => void
const prompts = [
  [
    'Inspect the entry criteria',
    'Compare the role description with the screening questions. Is a requirement first appearing in the call that could have been clear upfront?',
  ],
  [
    'Revisit the intake',
    'Read several debriefs with the hiring manager. Which requirement did the first screen miss? Add one observable example to the intake brief.',
  ],
  [
    'Check panel alignment',
    'Review whether panelists are testing different things under one label. Try a shared example and compare the evidence each person cites.',
  ],
  [
    'Test the exercise earlier',
    'If the work sample tests a must-have skill, try it before the panel. Consider the extra effort this asks of candidates.',
  ],
  [
    'Review offer conversations',
    'Separate withdrawals from declined offers. Check whether timing, scope and expectations were discussed before the final conversation.',
  ],
]
function StageTradeoff({ panel, samples, exits }: { panel: number; samples: number; exits: number }) {
  const [earlier, setEarlier] = useState(Math.round(exits / 2))
  return (
    <div className="tradeoff">
      <h4>What if the work sample came before the panel?</h4>
      <label>
        Assume{' '}
        <b>
          {earlier} of {exits}
        </b>{' '}
        work sample exits happen earlier.
        <input
          type="range"
          aria-label="Work sample exits that happen before the panel"
          min="0"
          max={exits}
          value={earlier}
          onChange={(e) => setEarlier(e.target.valueAsNumber)}
        />
      </label>
      <div className="paired" aria-live="polite">
        <div>
          <span>Panel sessions</span>
          <strong>
            {panel} → {panel - earlier}
          </strong>
        </div>
        <div>
          <span>Work samples requested</span>
          <strong>
            {samples} → {panel}
          </strong>
        </div>
      </div>
      <p>
        That would mean {earlier} fewer {earlier === 1 ? 'panel' : 'panels'} and {panel - samples} more people
        asked to complete an exercise. This assumes the same group starts the process. Try the new order on
        one role and watch for a change in withdrawals.
      </p>
    </div>
  )
}
export function Dashboard({ interact, guided = false }: { interact: Interact; guided?: boolean }) {
  const [dept, setDept] = useState(guided ? 1 : 0),
    [period, setPeriod] = useState(guided ? 0 : 1),
    [stage, setStage] = useState<number>()
  const { entries, hires, rows, lowest } = funnel(dept, period)
  const chosen = stage === undefined ? lowest : rows[stage]
  const index = rows.indexOf(chosen)
  return (
    <>
      <div className="preview-head">
        <h3>
          <ChartNoAxesColumn />
          {guided ? 'Hiring funnel' : 'Funnel performance'}
        </h3>
        <div className="actions">
          {[
            [departments, dept, setDept, 'Department'],
            [periods, period, setPeriod, 'Entry period'],
          ].map((tuple) => {
            const [options, value, change, label] = tuple as [string[], number, (v: number) => void, string]
            return (
              <label className="select" key={label}>
                <select
                  value={value}
                  aria-label={label}
                  onChange={(e) => {
                    change(Number(e.target.value))
                    setStage(undefined)
                    interact()
                  }}
                >
                  {options.map((v, i) => (
                    <option key={v} value={i}>
                      {v}
                    </option>
                  ))}
                </select>
                <ChevronDown size={15} />
              </label>
            )
          })}
        </div>
      </div>
      <div className="metrics">
        {[
          ['Entered screen', entries],
          ['Hires', hires],
          ['Overall conversion', percent(hires / entries)],
        ].map(([label, value]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <div className="funnel">
        <div className="funnel-row labels">
          <span>Interview stage</span>
          <span>Pass-through</span>
          <span>Advanced</span>
          <span>Rate</span>
        </div>
        {rows.map((row, i) => (
          <button
            key={row.label}
            className="funnel-row"
            aria-pressed={stage === i}
            onClick={() => {
              setStage(i)
              interact(true)
              if (guided && i === 3) {
                requestAnimationFrame(() =>
                  document.querySelector('.tour-finished .tradeoff')?.scrollIntoView({ block: 'nearest' }),
                )
              }
            }}
          >
            <span>{row.label}</span>
            <span className="bar">
              <i style={{ width: percent(row.rate) }} />
            </span>
            <span>
              {row.advanced} / {row.entered}
            </span>
            <b>{percent(row.rate)}</b>
            <ChevronRight size={16} />
          </button>
        ))}
      </div>
      <div className="insight" aria-live="polite">
        <b>{stage === undefined ? 'Lowest pass-through · ' + lowest.label : prompts[index][0]}</b>
        <p>
          {chosen.lost} of {chosen.entered} did not{' '}
          {index === 4 ? 'accept the offer' : 'advance beyond this step'}.{' '}
          {stage === undefined
            ? 'Select Work sample to see what happens if you move it before the panel.'
            : prompts[index][1]}
        </p>
      </div>
      {stage === 3 && (
        <StageTradeoff
          key={dept + '-' + period}
          panel={rows[2].entered}
          samples={chosen.entered}
          exits={chosen.lost}
        />
      )}
      <details>
        <summary>How the numbers work</summary>
        <p>
          The sample groups completed applications by the month they entered screening. Everyone follows the
          same stage order. Divide the number who advanced by the number who entered to get each pass-through
          rate. At the offer stage, an acceptance counts as a hire.
        </p>
      </details>
    </>
  )
}
export function Coach({ interact, guided = false }: { interact: Interact; guided?: boolean }) {
  const [selected, select] = useState(guided ? 1 : 0),
    [review, setReview] = useState('')
  const sample = samples[selected]
  const [left, right] = sample.note.split(sample.quote)
  return (
    <>
      <div className="preview-head">
        <h3>
          <Bot />
          Feedback review
        </h3>
      </div>
      <div className="pills">
        {samples.map((s, i) => (
          <button
            key={s.label}
            aria-pressed={selected === i}
            onClick={() => {
              select(i)
              setReview('')
              interact()
            }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="review-grid">
        <div>
          <h4>
            <MessageSquareText />
            Interview note
          </h4>
          <p className="small">Competency · {sample.skill}</p>
          <blockquote>
            {left}
            <mark>{sample.quote}</mark>
            {right}
          </blockquote>
        </div>
        <div aria-live="polite">
          <h4>
            <ClipboardCheck />
            What to look for
          </h4>
          <strong>{sample.finding}</strong>
          <p>{sample.explain}</p>
          <b>Coaching note</b>
          <p>{sample.ask}</p>
        </div>
      </div>
      <details
        onToggle={(e) => {
          if (e.currentTarget.open) interact()
        }}
      >
        <summary>Sample agent prompt</summary>
        <Prompt />
      </details>
      <div className="review-action">
        <strong>Would you use this coaching note?</strong>
        <div className="actions">
          {['Keep for debrief', 'Set aside'].map((v) => (
            <button
              className="button"
              key={v}
              aria-pressed={review === v}
              onClick={() => {
                setReview(v)
                interact(true)
              }}
            >
              {v}
            </button>
          ))}
        </div>
        {review && (
          <p role="status">
            {review === 'Set aside'
              ? 'Set aside. Check the full context with the interviewer.'
              : 'Marked for your next debrief.'}
          </p>
        )}
      </div>
    </>
  )
}
export function Blueprint({ interact, guided = false }: { interact: Interact; guided?: boolean }) {
  const [selected, select] = useState(guided ? 2 : 0),
    [step, setStep] = useState(0)
  const scenario = scenarios[selected]
  return (
    <>
      <div className="preview-head">
        <h3>
          <Workflow />
          What changed for your team?
        </h3>
      </div>
      <div className="pills">
        {scenarios.map(({ name }, i) => {
          const Icon = scenarioIcons[i]
          return (
            <button
              key={name}
              aria-pressed={selected === i}
              onClick={() => {
                select(i)
                setStep(0)
                interact()
              }}
            >
              <Icon size={16} />
              {name}
            </button>
          )
        })}
      </div>
      <p className="scenario">{scenario.issue}</p>
      <div className="workflow">
        {scenario.rows.map(([title, owner, action], i) => (
          <button
            key={title}
            aria-pressed={step === i}
            onClick={() => {
              setStep(i)
              interact()
            }}
          >
            <span className="step-num">0{i + 1}</span>
            <strong>{title}</strong>
            <span>{owner}</span>
            <p>{action}</p>
          </button>
        ))}
      </div>
      <div className="insight" aria-live="polite">
        {step < 3 ? (
          <>
            <b>{step === 2 ? 'Final review' : 'Next handoff'}</b>
            <p>
              {scenario.rows[step][1]} → {scenario.rows[step + 1]?.[1] || 'Team review'}
            </p>
            <button
              className="text-link"
              onClick={() => {
                setStep(step + 1)
                interact(step === 2)
              }}
            >
              {step === 2 ? 'See the validation check' : 'Follow the handoff'} <ArrowRight size={16} />
            </button>
          </>
        ) : (
          <>
            <b>
              <Check size={16} /> Validation check
            </b>
            <p>{scenario.check}</p>
            <button className="text-link" onClick={() => setStep(0)}>
              Restart handoff
            </button>
          </>
        )}
      </div>
    </>
  )
}
export function PreviewPanel({ r }: { r: Resource }) {
  const state = useRef({ started: false, complete: false })
  function interact(done = false) {
    if (!state.current.started) {
      track('start', r.id)
      state.current.started = true
    }
    if (done && !state.current.complete) {
      track('complete', r.id)
      state.current.complete = true
    }
  }
  return (
    <section className={'interactive ' + r.preview}>
      <div className="between try-heading">
        <h2>
          {r.preview === 'funnel'
            ? 'Explore an example funnel'
            : r.preview === 'coach'
              ? 'Try the interview coach'
              : 'Walk through a hiring plan'}
        </h2>
      </div>
      <div className="demo">
        {r.preview === 'funnel' ? (
          <Dashboard interact={interact} />
        ) : r.preview === 'coach' ? (
          <Coach interact={interact} />
        ) : (
          <Blueprint interact={interact} />
        )}
      </div>
    </section>
  )
}
