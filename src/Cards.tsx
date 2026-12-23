import lovable from './brands/lovable-full.svg'
import { tourFor } from './tourSteps'
import { ArrowRight, CursorClick } from './Icons'
import { pageLink } from './routes'
import { Bookmark, FileChartColumn, ChartNoAxesColumn, Workflow, BookOpen, Bot, type Glyph } from './Icons'
import { Industry } from './Industry'
import { type Format, type Resource } from './library'
import { getSaved, toggleSave } from './store'
import { funnel, percent } from './logic'
import { useId } from 'react'
const logos = import.meta.glob<string>('./assets/*', {
  eager: true,
  query: '?url',
  import: 'default',
})
export function Company({ r }: { r: Resource }) {
  const name = r.id === 'urgency' ? 'accurx' : r.id
  return (
    <span className="customer-line">
      <span className="company">
        <img
          alt=""
          style={name === 'lovable' ? { objectFit: 'cover', objectPosition: 'left' } : undefined}
          src={
            name === 'lovable'
              ? lovable
              : Object.entries(logos).find(([path]) => path.includes('/' + name + '.'))?.[1]
          }
        />
        {r.company}
      </span>
      <Industry company={r.company} />
    </span>
  )
}
export const symbols: Record<Format, Glyph> = {
  Dashboard: ChartNoAxesColumn,
  'AI agent': Bot,
  Workflow,
  Report: FileChartColumn,
  Playbook: BookOpen,
}
export function Type({ format }: { format: Format }) {
  const Icon = symbols[format]
  return (
    <span className="type">
      <Icon size={16} />
      {format}
    </span>
  )
}
export function Save({ r, label = false }: { r: Resource; label?: boolean }) {
  const saved = getSaved().includes(r.id)
  return (
    <button
      type="button"
      aria-label={(saved ? 'Unsave ' : 'Save ') + r.title}
      aria-pressed={saved}
      title={saved ? 'Remove from saved' : 'Save guide'}
      onClick={() => toggleSave(r.id)}
      className={'save ' + (label ? 'button' : 'icon-button') + (saved ? ' selected' : '')}
    >
      <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
      {label && (saved ? 'Saved' : 'Save')}
    </button>
  )
}

// Schematic cover art. All measures are illustrative.
function Chart({ id }: { id: string }) {
  const variant = id !== 'lovable'
  const labels: Record<string, string> = {
    kit: 'Time in stage',
    accurx: 'Panel calibration',
    urgency: 'Stage wait times',
  }
  const stats = funnel(0, 1)
  const heights = variant
    ? [46, 70, 32, 80, 51, 26]
    : [...stats.rows.map((row) => row.entered), stats.hires].map((v) => (88 * v) / stats.entries)
  return (
    <>
      <g className="paper">
        <rect x="55" y="24" width="267" height="176" rx="9" fill="white" />
        <g fill="#3f3b69">
          <text x="72" y="48" fontSize="12" fontWeight="700">
            {labels[id] || 'Hiring funnel'}
          </text>
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={291 + i * 5} cy={44} r="1.2" />
          ))}
        </g>
        {[66, 94, 122, 150].map((y) => (
          <path key={y} d={'M74 ' + y + 'H302'} stroke="#e1def6" strokeDasharray="3 3" />
        ))}
        {heights.map((h, i) => (
          <g key={i}>
            <rect
              x={76 + i * 39}
              y={152 - h}
              width="26"
              height={h}
              rx="3"
              fill={['#5744cf', '#735ee1', '#8775eb', '#a191f5', '#b6adfa', '#c9bffa'][i]}
            />
            <rect x={76 + i * 39} y="160" width="25" height="3" rx="1.5" fill="#dcdbee" />
          </g>
        ))}
      </g>
      <g className="paper">
        <rect x="218" y="66" width="119" height="60" rx="7" fill="white" stroke="#e5e0f9" />
        <text x="230" y="84" fontSize="10" fontWeight="600" fill="#56516f">
          {variant ? 'Example data' : 'Sample screen rate'}
        </text>
        <text x="230" y="110" fontSize="19" fontWeight="700" fill="#211c47">
          {variant ? 'Trend' : percent(stats.rows[0].rate)}
        </text>
        <path
          d="M286 107l7 -6 6 3 7-9 7 4 11 -10"
          fill="none"
          stroke="#694fee"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </>
  )
}
function Agent({ id }: { id: string }) {
  return (
    <>
      <g className="paper">
        <rect x="53" y="23" width="205" height="91" fill="white" rx="9" />
        <circle cx="78" cy="47" r="12" fill="#c6f1df" />
        <g stroke="#126349" fill="none" strokeWidth="1.6">
          <circle cx="78" cy="44" r="2.8" />
          <path d="M72.5 53q0-8 11 0" />
        </g>
        <text x="99" y="51" fontSize="12" fontWeight="700" fill="#20493e">
          {id === 'attio' ? 'Company signals' : id === 'seon' ? 'Interview transcript' : 'Interview feedback'}
        </text>
        {[162, 128, 148].map((w, i) => (
          <rect key={w} x="68" y={68 + i * 12} width={w} height="4.5" fill="#dfe7e6" rx="2" />
        ))}
      </g>
      <g className="paper">
        <rect x="132" y="85" width="201" height="101" fill="white" rx="9" stroke="#badfd4" />
        <g transform="translate(145 96)" fill="#1c8b6e">
          <rect width="26" height="26" rx="7" />
          <g stroke="white" strokeWidth="1.45" fill="none">
            <rect x="6" y="8" width="14" height="11" rx="3" />
            <path d="M13 8V5m-3 7v3m6-3v3M4 12v4m18-4v4" />
          </g>
        </g>
        <text x="179" y="113" fill="#194638" fontSize="12" fontWeight="700">
          {id === 'attio' ? 'Timing review' : id === 'seon' ? 'Follow-up review' : 'Calibration review'}
        </text>
        {[112, 89].map((w, i) => (
          <g key={i} transform={'translate(150 ' + (135 + i * 19) + ')'}>
            <circle cx="4" cy="0" r="6" fill="#ccf1e5" />
            <path d="M1 0l2 2 4-4" fill="none" stroke="#078361" strokeWidth="1.4" />
            <rect x="17" y="-2" width={w} height="4.5" rx="2" fill="#b4dbcf" />
          </g>
        ))}
      </g>
      <path d="M83 114v20q0 10 10 10h29m-6-6 6 6-6 6" stroke="#37937a" strokeWidth="1.8" fill="none" />
    </>
  )
}
function Flow({ id }: { id: string }) {
  return (
    <>
      <g fill="none" stroke="#b3744b" strokeWidth="1.5">
        <path d="M190 65v15q0 8-9 8h-76q-10 0-10 10v10M190 65v15q0 8 9 8h76q10 0 10 10v10M95 148v27m190-27v27" />
      </g>
      {[
        [190, 68],
        [95, 106],
        [285, 106],
        [95, 151],
        [285, 151],
      ].map(([x, y]) => (
        <circle key={x + '-' + y} cx={x} cy={y} r="3" fill="#fff" stroke="#b3744b" strokeWidth="1.5" />
      ))}
      {[
        [190, 46],
        [95, 128],
        [285, 128],
      ].map(([x, y], i) => (
        <g className="paper" key={x} transform={'translate(' + (x - 76) + ' ' + (y - 20) + ')'}>
          <rect width="152" height="40" rx="7" fill="white" stroke="#f0d6c4" />
          <g transform="translate(10 8)">
            <rect width="24" height="24" rx="6" fill={['#ffddbf', '#e7e2ff', '#dceee9'][i]} />
            <g
              stroke={['#bd571a', '#6352c3', '#167a5c'][i]}
              strokeWidth="1.5"
              fill="none"
              strokeLinejoin="round"
            >
              {i === 0 ? (
                <>
                  <rect x="5" y="8" width="14" height="10" rx="2" />
                  <path d="M9 8V6h6v2M5 12q7 3 14 0M12 12v3" />
                </>
              ) : i === 1 ? (
                <>
                  <circle cx="10" cy="9" r="3" />
                  <path d="M5 18v-1a5 4 0 0 1 10 0v1M15 6q6 3 0 6m1 2q3 1 3 4" />
                </>
              ) : (
                <>
                  <circle cx="12" cy="12" r="7" />
                  <ellipse cx="12" cy="12" rx="3" ry="7" />
                  <path d="M5 12h14" />
                </>
              )}
            </g>
          </g>
          <text x="42" y="24" fill="#543522" fontSize="11.5" fontWeight="700">
            {
              (id === 'camunda'
                ? ['Hiring delay', 'Panel capacity', 'Decision owner']
                : id === 'monday'
                  ? ['Pilot team', 'Design partners', 'Champions']
                  : ['Job template', 'Hiring team', 'Local market'])[i]
            }
          </text>
        </g>
      ))}
    </>
  )
}
export function Cover({ r }: { r: Resource }) {
  const kind =
    r.format === 'Workflow' || r.format === 'Playbook' ? 'flow' : r.format === 'AI agent' ? 'agent' : 'chart'
  const id = useId()
  return (
    <div className={'cover ' + kind} aria-hidden="true">
      <svg viewBox="0 0 380 172" preserveAspectRatio="xMidYMax meet">
        <defs>
          <pattern id={id} width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r=".95" fill="currentColor" opacity=".22" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={'url(#' + id + ')'} />
        {kind === 'flow' ? <Flow id={r.id} /> : kind === 'agent' ? <Agent id={r.id} /> : <Chart id={r.id} />}
      </svg>
    </div>
  )
}
export function Card({
  r,
  featured = false,
  heading: Heading = 'h3',
}: {
  r: Resource
  featured?: boolean
  heading?: 'h2' | 'h3'
}) {
  const tour = tourFor(r.id)
  const action = tour
    ? 'Start walkthrough'
    : r.preview === 'blueprint'
      ? 'Walk through the workflow'
      : 'Guided exercise'
  return (
    <article className={'card' + (featured ? ' featured' : '')}>
      {featured && <Cover r={r} />}
      <div className="card-body">
        <div className="between">
          <div className="meta">
            <Company r={r} />
          </div>
          <Save r={r} />
        </div>
        <Heading className="card-title">
          <a href={pageLink('solution/' + r.slug)}>{r.title}</a>
        </Heading>
        <p>{r.summary}</p>
        <div className="card-actions">
          <a
            className="card-tour"
            aria-label={action + ' · ' + r.company + ' · ' + r.title}
            href={pageLink(tour?.path ?? 'solution/' + r.slug)}
          >
            <CursorClick size={16} />
            {action}
            <ArrowRight size={15} />
          </a>
          <Type format={r.format} />
        </div>
      </div>
    </article>
  )
}
