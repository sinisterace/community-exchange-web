import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Restart, CursorClick } from './Icons'
import { Company } from './Cards'
import { JobProduct, jobScreens, jobTargets } from './JobScreens'
import type { JobStep } from './jobSteps'
import { Blueprint, Coach, Dashboard } from './Previews'
import { byId, docURL } from './library'
import { funnel, percent } from './logic'
import { pageLink, guideLink } from './routes'
import { track } from './store'
import { type ProductTour, type TourStep } from './tourSteps'
import { type AgentScene, AgentProduct, agentTargets, agentScreens } from './AgentScreens'
import { Photo, Decision, imageFor } from './Study'
import { agentCases, decisions, type StudyId } from './studySteps'
import { Prompt } from './Prompt'
import { samples } from './examples'
import './AgentScreens.css'
import builder from './screens/report-builder.webp'
import templates from './screens/report-templates.png'
import source from './screens/source-group.webp'
import settings from './screens/report-settings.webp'
import timeframe from './screens/timeframe.webp'
import saveReport from './screens/save-report.webp'
import './Tour.css'

const W = 1300,
  H = 535
type Box = [number, number, number, number]
// All target coordinates are in the same unscaled frame as the product screens.
const targets: Record<TourStep['id'], Box> = {
  templates: [6, 109, 199, 27],
  passthrough: [22, 337, 410, 89],
  source: [1235, 307, 44, 38],
  dates: [588, 178, 163, 29],
  quarter: [827, 259, 69, 32],
  filter: [860, 215, 158, 38],
  engineering: [904, 296, 296, 38],
  report: [1155, 40, 133, 36],
  dashboard: [562, 375, 402, 37],
  save: [854, 445, 111, 39],
}
const dashboardOption: Box = [562, 416, 402, 43]
const clamp = (value: number, limit: number) => Math.max(0, Math.min(value, limit))

function SampleTable({
  grouped,
  quarter,
  engineering,
}: {
  grouped: boolean
  quarter: boolean
  engineering: boolean
}) {
  const data = funnel(engineering ? 1 : 0, 0)
  // The wider lookback also includes the preceding quarter, before Jan–Mar.
  const previous = [392, 251, 169, 110, 54, 42]
  const counts = [...data.rows.map((row) => row.entered), data.hires].map((count, i) =>
    quarter ? count : count + previous[i],
  )
  const referrals = [137, 103, 70, 55, 20, 15]
  const lines = [
    ['All job considerations', counts] as const,
    ...(grouped
      ? ([
          ['Referrals', referrals],
          ['Other sources', counts.map((count, i) => count - referrals[i])],
        ] as const)
      : []),
  ]
  return (
    <div className="product-table">
      <div>
        <span />
        {[...data.rows.map((r) => r.label), 'Hired'].map((label) => (
          <span key={label}>{label}</span>
        ))}
      </div>
      {lines.map(([label, values]) => (
        <div key={label}>
          <span>{label}</span>
          {values.map((value, i) => (
            <span key={i}>
              {value}
              {i < values.length - 1 && <small>{percent(values[i + 1] / value)} →</small>}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function Report({ id }: { id: TourStep['id'] }) {
  const grouped = id === 'source'
  const quarter = !grouped && id !== 'dates' && id !== 'quarter'
  const engineering = id === 'report'
  return (
    <>
      <ProductBar />
      <img className="report-base" src={settings} alt="" width={1299} />
      <SampleTable grouped={grouped} quarter={quarter} engineering={engineering} />
      {quarter && <span className="chosen-quarter">Last Quarter</span>}
      <div className="report-controls">
        {grouped ? (
          <div className="source-field" style={{ backgroundImage: 'url(' + source + ')' }} />
        ) : (
          <>
            {(id === 'engineering' || engineering) && (
              <div className="department-field">
                <b>Application’s Job’s Department</b>
                <div>
                  is <span>{engineering ? 'Engineering' : 'Search for team…'}</span>
                </div>
                {id === 'engineering' && (
                  <div className="picker">
                    <div>Engineering</div>
                    <div>Product</div>
                    <div>Design</div>
                  </div>
                )}
              </div>
            )}
            <div className="empty-group">
              <b>▤　 Groupings</b>
              <span>＋ Add Field to Group Results By</span>
            </div>
          </>
        )}
        <div className="report-bottom" style={{ backgroundImage: 'url(' + source + ')' }} />
      </div>
      {id === 'quarter' && (
        <div className="time-picker" style={{ backgroundImage: 'url(' + timeframe + ')' }} />
      )}
    </>
  )
}

function ProductBar() {
  return (
    <div className="product-bar">
      <img src={builder} alt="" width={W} />
    </div>
  )
}
function Product({ id, menu }: { id: TourStep['id']; menu: boolean }) {
  if (id === 'templates')
    return (
      <>
        <img src={builder} width={1620} alt="" />
        <ProductBar />
      </>
    )
  if (id === 'passthrough')
    return (
      <>
        <img src={templates} width={W} alt="" />
        <ProductBar />
      </>
    )
  const dialog = id === 'dashboard' || id === 'save'
  return (
    <>
      <Report id={dialog ? 'report' : id} />
      {dialog && (
        <div className="report-shade">
          <div className="product-dialog">
            <img src={saveReport} width={690} alt="" />
            <span className="report-title">Hiring funnel</span>
            {menu && (
              <div className="picker">
                <div>Engineering hiring</div>
              </div>
            )}
            {id === 'save' && <span className="report-destination">Engineering hiring　×</span>}
          </div>
        </div>
      )}
    </>
  )
}

function Screen({
  index,
  menu,
  onTarget,
  tour,
  home,
}: {
  index: number
  menu: boolean
  onTarget: () => void
  tour: ProductTour
  home: boolean
}) {
  const noteId = useId()
  const tourSteps = tour.steps
  const viewport = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(W)
  useLayoutEffect(() => {
    const element = viewport.current!
    const resize = () => {
      if (element.clientWidth) setWidth(element.clientWidth)
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])
  const step = tourSteps[index]
  if ('frame' in step)
    return (
      <div ref={viewport} className="tour-screen study-screen" data-step={step.id}>
        <Photo
          step={step}
          advance={onTarget}
          home={home}
          index={index}
          total={tourSteps.length}
          width={width}
        />
      </div>
    )
  const small = home ? width < 700 : width < (step.id === 'plan' ? 1020 : 875)
  const [x, y, w, h] = menu
    ? dashboardOption
    : small && step.id === 'send'
      ? [1005, 455, 45, 46]
      : { ...targets, ...agentTargets, ...jobTargets }[step.id]
  // Keep text and hit areas legible on phones by moving the viewport around the target.
  const reading = step.id === 'continue' || step.id === 'send'
  // Frame the details being confirmed together with the action at the bottom of the job wizard.
  const wizard = step.id in jobTargets && step.id !== 'newJob'
  const jobReview = ['plan', 'planNext', 'owners', 'draft'].includes(step.id)
  const scale =
    small && step.id === 'generate'
      ? Math.min(0.84, (width - 24) / 715)
      : wizard && small
        ? Math.min(0.9, (width - 24) / (jobReview ? 586 : 515))
        : home && !small
          ? Math.max(width / W, Math.min(0.87, width / 950))
          : step.id === 'create' && small
            ? Math.min(1.04, Math.max(0.6, width / 840))
            : Math.min(Math.max(width / W, small ? 1.04 : 0.8), (width - 42) / w)
  const height =
    wizard && (small || home)
      ? Math.round(scale * 510)
      : home && !small
        ? Math.round(width * 0.444)
        : Math.min(
            H * scale,
            small ? (home && !reading && step.id !== 'generate' ? 232 : 300) : Math.max(398, (width * H) / W),
          )
  const left =
    small && step.id === 'generate'
      ? clamp(812 * scale - width / 2, W * scale - width)
      : wizard && small
        ? clamp((jobReview ? 775 : 788) * scale - width / 2, W * scale - width)
        : wizard && home
          ? (W * scale - width) / 2
          : clamp(
              small && reading
                ? (x + w) * scale - width + 24
                : (step.id === 'send' ? 669 : x + w / 2) * scale - width / 2,
              W * scale - width,
            )
  const top =
    wizard && (home || small)
      ? (jobReview ? 25 : 10) * scale
      : clamp((y + h / 2) * scale - height / 2, H * scale - height)
  const rect = { left: x * scale - left, top: y * scale - top, width: w * scale, height: h * scale }
  const center = rect.top + rect.height / 2
  // Keep the Source label, time picker and selected dashboard in view.
  const anchorX = rect.left + rect.width / 2
  const vertical = [
    'source',
    'dashboard',
    'save',
    'instructions',
    'manual',
    'generate',
    'send',
    'jobLocation',
    'singapore',
  ].includes(step.id)
    ? 'above'
    : ['dates', 'name', 'select', 'pickTemplate', 'describe'].includes(step.id)
      ? 'below'
      : ''
  const side =
    home || small
      ? anchorX < width / 2
        ? 'right'
        : 'left'
      : vertical || (anchorX < width / 2 ? 'right' : 'left')
  const noteX =
    step.id === 'continue' || step.id === 'plan'
      ? 16
      : vertical
        ? clamp(anchorX - 166, width - 352) + 10
        : side === 'right'
          ? rect.left + rect.width + 28
          : step.id === 'quarter'
            ? Math.max(12, 590 * scale - left - 356)
            : rect.left - 360
  const noteY =
    side === 'above'
      ? rect.top - 24
      : side === 'below'
        ? rect.top + rect.height + 22
        : Math.max(16, Math.min(center - 52, height - 167))
  const label = menu ? 'Engineering hiring' : step.label
  const instruction = (
    <div
      id={noteId}
      className={'tour-note ' + side}
      role="status"
      aria-atomic="true"
      style={
        small || home
          ? {}
          : {
              left: noteX,
              top: noteY,
            }
      }
    >
      {!small && !home && (
        <i style={vertical ? { left: anchorX - noteX } : { top: Math.min(126, center - noteY) }} />
      )}
      <div>
        Step {index + 1} of {tourSteps.length}
      </div>
      <h2>{menu ? 'Select Engineering hiring' : step.title}</h2>
      <p>{menu ? 'Choose the hiring team’s dashboard from the list.' : step.hint}</p>
    </div>
  )
  return (
    <div ref={viewport} className="tour-screen" data-small={small} data-step={step.id}>
      {!home && small && instruction}
      <div className="tour-window" style={{ height }}>
        <div
          className="tour-product"
          aria-hidden="true"
          style={{
            width: W,
            height: H,
            ...(small && reading ? { '--reading-width': (width - 42) / scale + 'px' } : {}),
            transform: 'translate(' + -left + 'px,' + -top + 'px) scale(' + scale + ')',
          }}
        >
          {tour.id === 'legora' ? (
            <JobProduct id={step.id as JobStep['id']} />
          ) : tour.id === 'supabase' || tour.id === 'seon' || tour.id === 'attio' ? (
            <AgentProduct profile={tour.id} compact={small} id={step.id as AgentScene} />
          ) : (
            <Product id={step.id as TourStep['id']} menu={menu} />
          )}
        </div>
        {home
          ? index === 0 &&
            width > 460 && (
              <button
                type="button"
                className={'mini-cue ' + side}
                onClick={onTarget}
                tabIndex={-1}
                aria-label={'Start here — ' + label}
                style={{
                  top: center,
                  ...(side === 'right'
                    ? { left: rect.left + rect.width + 19 }
                    : { right: width - rect.left + 19 }),
                }}
              >
                <CursorClick size={16} />
                Start here
              </button>
            )
          : !small && instruction}
        <button
          className={'tour-target ' + side}
          style={rect}
          aria-label={label}
          aria-describedby={noteId}
          onClick={onTarget}
        >
          <span />
        </button>
      </div>
      {home && instruction}
    </div>
  )
}

type Props = {
  tour: ProductTour
  variant?: 'page' | 'guide' | 'home'
  onStep?: (step: number) => void
  onExit?: () => void
  onDone?: (done: boolean) => void
}
export function Tour({ tour, variant = 'page', onDone, onStep, onExit }: Props) {
  const resource = byId(tour.id)
  const { steps: tourSteps, title: tourTitle, prerequisite: tourPrerequisite } = tour
  const study = Object.hasOwn(decisions, tour.id) ? (tour.id as StudyId) : null
  const profile = tour.id === 'seon' || tour.id === 'attio' ? agentCases[tour.id] : null
  const agent = tour.id === 'supabase' || !!profile
  const job = tour.id === 'legora'
  const home = variant === 'home'
  const standalone = variant === 'page'
  // Fetch the remaining screens only after someone opens the walkthrough.
  useEffect(() => {
    if (study && !agent) {
      const sources = new Set(tourSteps.flatMap((step) => ('frame' in step ? [imageFor(step)] : [])))
      for (const src of sources) {
        const image = new Image()
        image.src = src
      }
      return
    }
    for (const src of job
      ? jobScreens
      : agent
        ? agentScreens
        : [templates, settings, source, timeframe, saveReport]) {
      const image = new Image()
      image.src = src
    }
  }, [job, agent, study, tourSteps])
  const [index, setIndex] = useState(0)
  const [menu, setMenu] = useState(false)
  const logged = useRef({ start: false, complete: false })
  const player = useRef<HTMLDivElement>(null)
  const total = tourSteps.length
  const done = index === total
  const step = tourSteps[index]
  function go(next: number) {
    setMenu(false)
    if (next === index || next > total || next < 0) return
    if (next > 0 && !logged.current.start) {
      logged.current.start = true
      track('tour-start', resource.id)
    }
    if (next === total && !logged.current.complete) {
      logged.current.complete = true
      track('tour-complete', resource.id)
    }
    setIndex(next)
    onStep?.(next)
    onDone?.(next === total)
    const bounds = player.current!.getBoundingClientRect()
    if (done || next === total || bounds.top < 0 || bounds.bottom > window.innerHeight) {
      requestAnimationFrame(() => {
        const panel = player.current
        if (!panel) return
        const dialog = panel.closest('dialog')
        if (dialog) dialog.scrollTop = 0
        else panel.scrollIntoView({ block: 'start' })
        panel
          .querySelector<HTMLElement>(next === total ? '.tour-finished h2' : '.tour-target')
          ?.focus({ preventScroll: true })
      })
    }
  }
  function back() {
    if (menu) setMenu(false)
    else go(index - 1)
  }
  function advance() {
    if (!done && step.id === 'dashboard' && !menu) setMenu(true)
    else go(index + 1)
  }
  return (
    <div className={standalone ? 'wrap tour-page' : home ? 'tour-home' : 'tour-inline'}>
      {standalone && (
        <>
          <div className="between tour-breadcrumb">
            <a className="back" href={pageLink('solution/' + resource.slug)}>
              <ArrowLeft />
              {resource.title}
            </a>
            <div className="meta">
              <Company r={resource} />
            </div>
          </div>
          <h1>{tourTitle}</h1>
          <p className="tour-intro">{tour.intro}</p>
        </>
      )}
      <div
        className="tour-player"
        ref={player}
        role="region"
        aria-label={resource.company + ' interactive walkthrough'}
        onKeyDown={(e) => {
          if (
            e.altKey ||
            e.metaKey ||
            e.ctrlKey ||
            e.target instanceof HTMLInputElement ||
            e.target instanceof HTMLSelectElement
          )
            return
          if (e.key === 'ArrowRight' && !done) {
            e.preventDefault()
            advance()
          }
          if (e.key === 'ArrowLeft') {
            e.preventDefault()
            back()
          }
          if (e.key === 'Escape' && menu) {
            e.preventDefault()
            e.stopPropagation()
            setMenu(false)
          }
        }}
      >
        {done ? (
          <div className="tour-finished">
            <div className="finished-heading">
              <span>
                <Check size={20} />
              </span>
              <div>
                <h2 tabIndex={-1}>
                  {study
                    ? 'What would you do next?'
                    : job
                      ? 'Review your job draft'
                      : agent
                        ? 'Review the coaching note'
                        : 'Explore the hiring funnel'}
                </h2>
                {study ? (
                  <p>
                    {resource.company} · {tour.topic}
                  </p>
                ) : job ? (
                  <p>
                    Frontend Engineer · Singapore · Engineering Interview Plan. Walk through the handoff and
                    decide which details the local team can change.
                  </p>
                ) : agent ? (
                  <p>
                    The note says a meeting was scheduled. What would show the disagreement was resolved?
                    Compare the notes and decide which follow-up to keep.
                  </p>
                ) : (
                  <p>
                    Select <b>Work sample</b> to test moving it before the panel. How many extra exercises
                    would that require?
                  </p>
                )}
              </div>
              <button className="button" onClick={() => go(0)}>
                <Restart />
                Restart
              </button>
            </div>
            <div className="demo">
              {study ? (
                <Decision id={study} />
              ) : job ? (
                <Blueprint guided interact={() => {}} />
              ) : agent ? (
                <Coach guided interact={() => {}} />
              ) : (
                <Dashboard guided interact={() => {}} />
              )}
            </div>
          </div>
        ) : (
          <Screen tour={tour} home={home} index={index} menu={menu} onTarget={advance} />
        )}
        <div className="tour-controls">
          <button className="button tour-prev" disabled={!index && !menu} onClick={back}>
            <ArrowLeft />
            Back
          </button>
          <div className="tour-progress" aria-label="Walkthrough steps">
            {tourSteps.map((s, i) => (
              <button
                key={s.id}
                aria-label={'Step ' + (i + 1) + ', ' + s.title}
                title={s.title}
                className={i <= index ? 'filled' : ''}
                aria-current={i === index ? 'step' : undefined}
                onClick={() => go(i)}
              >
                <span />
              </button>
            ))}
          </div>
          {!done && (
            <button className="tour-reset" onClick={() => go(0)}>
              <Restart size={16} />
              Restart
            </button>
          )}
          {done ? (
            onExit ? (
              <button className="button primary tour-exit" onClick={onExit}>
                <Check size={17} /> Done
              </button>
            ) : variant === 'guide' ? (
              <button
                className="button primary"
                onClick={() => {
                  const destination = document.getElementById('adapt')
                  destination?.scrollIntoView()
                  destination?.focus({ preventScroll: true })
                }}
              >
                Adapt it <ArrowRight />
              </button>
            ) : (
              <a className="button primary" href={guideLink(resource.slug, 'adapt')}>
                Adapt it <ArrowRight />
              </a>
            )
          ) : (
            <button className="button primary tour-forward" onClick={advance}>
              {index === total - 1
                ? study
                  ? 'Try it'
                  : job
                    ? 'See handoff'
                    : agent
                      ? 'See review'
                      : 'View dashboard'
                : 'Next'}
              <ArrowRight />
            </button>
          )}
        </div>
      </div>
      {!home && (
        <div className="tour-support">
          <details>
            <summary>All {total} steps</summary>
            <p>{tourPrerequisite}</p>
            <ol className="steps">
              {tourSteps.map((s) => (
                <li key={s.id}>
                  <h3>{s.title}</h3>
                  <p>{s.hint}</p>
                  {s.id === 'send' && (
                    <p>{profile ? profile.request + ' ' + profile.note : '“' + samples[1].note + '”'}</p>
                  )}
                </li>
              ))}
            </ol>
            <p>{tour.takeaway}</p>
          </details>
          {agent && !done && (
            <details
              key={step?.id === 'continue' ? 'prompt' : 'optional'}
              open={step?.id === 'continue'}
              className="tour-prompt"
            >
              <summary>Sample agent prompt</summary>
              <Prompt text={profile?.prompt} />
            </details>
          )}
          <a
            className="tour-source"
            href={docURL(step?.doc ?? tourSteps[0].doc)}
            target="_blank"
            rel="noreferrer"
          >
            Ashby documentation <ArrowUpRight size={15} />
          </a>
        </div>
      )}
    </div>
  )
}
