import type { MouseEventHandler } from 'react'
import { byId } from './library'
import { pageLink } from './routes'
import type { ProductTour } from './tourSteps'
import { agentCases } from './studySteps'
import { actionFor } from './catalog'
import { Company } from './Cards'

import funnel from './screens/funnel-catalog.webp'
import times from './screens/turnaround.png'
import withdrawals from './screens/withdrawals.png'
import ratings from './screens/rating-stage.png'
import agent from './screens/describe-agent.webp'
import plan from './screens/interview-plan.webp'
import shared from './screens/plan-options.png'
import sources from './screens/source-rates.png'
import navigation from './screens/report-builder.webp'

const screens = {
  lovable: funnel,
  camunda: times,
  urgency: withdrawals,
  supabase: agent,
  seon: agent,
  accurx: ratings,
  legora: plan,
  monday: shared,
  attio: agent,
  kit: sources,
}

// Show the same brief that the visitor will work with inside the player.
const briefs: Partial<Record<ProductTour['id'], string>> = {
  supabase: 'Check bar raiser feedback for evidence and suggest a follow-up.',
  seon: agentCases.seon.description,
  attio: agentCases.attio.brief,
}
type Props = {
  tour: ProductTour
  step: number
  caption: string
  onOpen: MouseEventHandler<HTMLAnchorElement>
}

export function Preview({ tour, caption, step, onOpen }: Props) {
  const customer = byId(tour.id)
  const action = actionFor(step, tour.steps.length)
  return (
    <a
      className="featured"
      data-tour={tour.id}
      aria-haspopup="dialog"
      href={pageLink(tour.path)}
      onClick={onOpen}
    >
      <span className="featured-product" aria-hidden="true">
        <span className="featured-menu">
          <img alt="" src={navigation} />
        </span>
        <span className="featured-shot">
          <img alt="" src={screens[tour.id]} className={screens[tour.id] === agent ? 'agent-view' : ''} />
          {briefs[tour.id] && <span className="featured-brief">{briefs[tour.id]}</span>}
        </span>
      </span>
      <span className="featured-caption">
        <span className="featured-description">
          <span className="featured-title">
            <Company r={customer} /> <span className="featured-count">{tour.steps.length} steps</span>
          </span>
          <span className="featured-detail">{caption}</span>
        </span>
        <span className="start-play">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4 2.6c0-.8.8-1.1 1.5-.7L14 7.2a1 1 0 0 1 0 1.6l-8.5 5.3c-.7.4-1.5.1-1.5-.7z" />
          </svg>
          {action} <span>walkthrough</span>
        </span>
      </span>
    </a>
  )
}
