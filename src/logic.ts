import { industries, library, topics, type Resource } from './library.ts'
import { choices } from './catalog.ts'
import { needFor, tourFor } from './tourSteps.ts'
export const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')
export function findResources(query: string, format: string, topic: string) {
  const terms = query
    .trim()
    .split(/\s+/)
    .map((term) => normalize(term).replace(/(dashboard|agent|report|workflow|interview|playbook)s$/, '$1'))
    .filter(Boolean)
  return library.filter((r) => {
    if ((format && format !== r.format) || (topic && !r.topics.some((t) => t === topic))) return false
    const tour = tourFor(r.id)
    const raw = [
      needFor(r.id)?.title,
      tour?.goal,
      tour?.mobileGoal,
      tour?.topic,
      tour && choices[tour.id].lead,
      tour && choices[tour.id].tool,
      tour?.title,
      tour?.summary,
      r.company,
      industries[r.company].label,
      industries[r.company].aliases,
      r.title,
      r.format,
      r.summary,
      r.contributor,
      r.challenge,
      r.facts,
      ...r.tags,
      ...r.capabilities,
      ...r.topics.map((t) => topics[t]),
    ]
      .join(' ')
      .toLowerCase()
    const words = raw.split(/[^a-z0-9]+/)
    const haystack = normalize(raw)
    return terms.every((term) => (term.length <= 2 ? words.includes(term) : haystack.includes(term)))
  })
}

export const stages = ['Screen', 'Hiring manager', 'Panel', 'Work sample', 'Offer']
export const periods = ['Jan – Mar', 'Apr – Jun', 'Jan – Jun']
export const departments = ['All departments', 'Engineering', 'Product', 'Design']
// Two non-overlapping, closed entry cohorts per team. Hires are the final column.
const cohorts = [
  [
    [228, 142, 94, 72, 21, 16],
    [260, 170, 106, 80, 32, 25],
  ],
  [
    [105, 71, 47, 31, 15, 11],
    [120, 86, 45, 28, 17, 13],
  ],
  [
    [80, 51, 27, 19, 12, 9],
    [96, 62, 38, 18, 12, 10],
  ],
]
export function funnel(department: number, period: number) {
  const cells = cohorts.flatMap((team, i) =>
    department && i + 1 !== department ? [] : team.filter((_, q) => period === 2 || q === period),
  )
  const totals = cells[0].map((_, k) => cells.reduce((sum, row) => sum + row[k], 0))
  const rows = stages.map((label, i) => ({
    label,
    entered: totals[i],
    advanced: totals[i + 1],
    lost: totals[i] - totals[i + 1],
    rate: totals[i + 1] / totals[i],
  }))
  const lowest = rows.reduce((a, b) => (a.rate <= b.rate ? a : b))
  return { rows, lowest, entries: totals[0], hires: totals.at(-1)! }
}
export const percent = (n: number) => (100 * n).toFixed(1) + '%'

export type EventName =
  | 'tour-start'
  | 'tour-complete'
  | 'view'
  | 'search'
  | 'filter'
  | 'start'
  | 'complete'
  | 'save'
  | 'unsave'
  | 'source'
  | 'share'
  | 'draft'
  | 'guide'
export type Activity = { event: EventName; id?: string; value?: string }
export function summarize(log: Activity[], item: Resource) {
  const events = log.filter((e) => e.id === item.id)
  const count = (type: EventName) => events.filter((e) => e.event === type).length
  return {
    views: count('view'),
    started: count('start'),
    completed: count('complete'),
    saved: count('save'),
    shared: count('share'),
    sources: count('source'),
    guides: count('guide'),
  }
}
