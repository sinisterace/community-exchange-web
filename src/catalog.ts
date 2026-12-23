import type { ProductTour } from './tourSteps.ts'

export type TourId = ProductTour['id']

// One direct destination per wordmark. The hiring needs still include both Accurx tours.
export const featuredTeams = [
  'lovable',
  'supabase',
  'legora',
  'kit',
  'seon',
  'accurx',
  'attio',
  'camunda',
  'monday',
] as const satisfies readonly TourId[]

export const introduction =
  'See why Lovable moved a coding interview earlier, or try Supabase’s approach to reviewing interviews.'

export const choices: Record<TourId, { lead: string; tool: string; caption: string }> = {
  lovable: {
    lead: 'See where candidates drop out',
    tool: 'Funnel dashboard',
    caption: 'Use the funnel dashboard to decide which interview you’d move earlier.',
  },
  camunda: {
    lead: 'Pinpoint scheduling delays',
    tool: 'Scheduling reports',
    caption: 'Use scheduling reports to separate booking delays from slow decisions.',
  },
  urgency: {
    lead: 'Catch overdue feedback',
    tool: 'Scorecard tracking',
    caption: 'Check which scorecards were already late when candidates withdrew.',
  },
  supabase: {
    lead: 'Flag ratings that lack evidence',
    tool: 'Calibration agent',
    caption: 'Build an agent that flags conclusions the interview notes don’t support.',
  },
  seon: {
    lead: 'Spot missed follow-up questions',
    tool: 'Coaching agent',
    caption: 'Build a coaching agent that spots missed chances to ask for specifics.',
  },
  accurx: {
    lead: 'Compare interviewers’ ratings',
    tool: 'Panel calibration',
    caption: 'Check whether panelists saw similar roles before acting on a gap in pass rates.',
  },
  legora: {
    lead: 'Open a role in a new country',
    tool: 'Job templates',
    caption: 'Adapt a job template for your first engineering hire in Singapore.',
  },
  monday: {
    lead: 'Standardize interview stages',
    tool: 'Interview plans',
    caption: 'Try a shared interview plan on one role and decide which approvals to keep.',
  },
  attio: {
    lead: 'Decide when to reach out again',
    tool: 'Outreach agent',
    caption: 'Ask an agent to weigh company news against a candidate’s request to wait.',
  },
  kit: {
    lead: 'Compare candidate sources',
    tool: 'Sourcing dashboard',
    caption: 'Use a sourcing dashboard to compare qualified applicants across channels.',
  },
}

export function actionFor(step: number, total: number) {
  return step === total ? 'Review' : step ? 'Resume' : 'Start'
}
