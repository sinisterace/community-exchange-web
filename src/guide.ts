import { agentCases, decisions, type StudyId } from './studySteps.ts'
import { cases } from './practiceCases.ts'
import { tourFor } from './tourSteps.ts'
import { industries, docURL, type Resource } from './library.ts'
import { samples, instructions, scenarios } from './examples.ts'
import { departments, funnel, periods } from './logic.ts'

function exercise(r: Resource): string[] {
  const tour = tourFor(r.id)
  const steps = tour
    ? [
        tour.title,
        tour.prerequisite,
        '',
        ...tour.steps.flatMap((s, i) => [i + 1 + '. ' + s.title, s.hint, '']),
        tour.takeaway,
        '',
      ]
    : []
  switch (r.preview) {
    case 'coach':
      return [
        ...steps,
        'Sample agent prompt',
        instructions,
        '',
        ...samples.flatMap((s) => [
          s.skill,
          'Example note — ' + s.note,
          'Analysis — ' + s.explain,
          'Coaching note — ' + s.ask,
          'My review (keep, revise or set aside) __________________________',
          '',
        ]),
      ]
    case 'blueprint':
      return [
        ...steps,
        'Example hiring plans',
        ...scenarios.flatMap((s) => [
          s.name,
          s.issue,
          ...s.rows.map(([step, owner, note]) => '- ' + step + ' / ' + owner + ' — ' + note),
          'Check — ' + s.check,
          '',
        ]),
      ]
    case 'funnel':
      return [
        ...steps,
        'Explore the sample dashboard',
        'In the Engineering funnel for Jan – Mar, select Work sample. Compare the panel time you could save with the number of additional people who would need to complete the exercise.',
        '',
        'Rebuild the example',
        'Paste this tab-separated table into a spreadsheet. Each row is one closed cohort. Each column counts entries into that stage. No applications skip stages.',
        '',
        ['Team', 'Cohort', 'Screen', 'Hiring manager', 'Panel', 'Work sample', 'Offer', 'Hires'].join('\t'),
        ...departments.slice(1).flatMap((team, i) =>
          periods.slice(0, 2).map((period, j) => {
            const { rows, hires } = funnel(i + 1, j)
            return [team, period, ...rows.map((row) => row.entered), hires].join('\t')
          }),
        ),
        '',
        'Divide the next count by the current count for each pass-through rate. Sum the counts before dividing to combine cohorts.',
        'Test a change — If everyone entering the panel first received a work sample, how many additional exercises would that require? Subtract work sample entries from panel entries. Estimate how many existing work sample exits could happen earlier. Subtract that estimate from panel entries to model the remaining sessions. Check candidate burden and withdrawals in a pilot.',
        '',
      ]
    default: {
      const item = cases[r.id]
      const agent = r.id === 'attio' || r.id === 'seon' ? agentCases[r.id] : null
      const decision = decisions[r.id as StudyId]
      return item
        ? [
            ...steps,
            ...(agent ? ['Sample instructions', agent.prompt, agent.request, agent.note, ''] : []),
            'Try a decision',
            decision.question,
            ...decision.choices.map((c, i) => String(i + 1) + '. ' + c),
            '',
            'Suggested next step — ' + decision.choices[decision.correct],
            decision.reason,
            '',
            'Practice scenario',
            item.scene,
            '',
            ...item.clues.map((text, i) => i + 1 + '. ' + text),
            '',
            item.check,
            '',
          ]
        : []
    }
  }
}

/** Plain text remains usable offline and travels without account or browser state. */
export function makeGuide(r: Resource) {
  return [
    r.title.toUpperCase(),
    'Ashby Community Exchange',
    r.company + ' · ' + industries[r.company].label,
    '',
    'HOW ' + r.company.toUpperCase() + ' APPROACHED IT',
    r.facts,
    ...(r.source.status === 'Product guide' ? [] : [r.source.name, r.source.url]),
    '',
    'TRY IT WITH YOUR TEAM',
    '',
    r.challenge,
    '',
    'Ashby features · ' + r.capabilities.join(', '),
    'Before starting — ' + r.needs,
    '',
    ...r.steps.flatMap(([name, note], i) => ['[ ] ' + (i + 1) + '. ' + name, note, '']),
    ...exercise(r),
    'PILOT NOTES',
    'One role or team to test ______________________________________',
    'Owner and review date _________________________________________',
    'Current baseline ______________________________________________',
    'How we will check for unintended effects ______________________',
    'What would justify a wider rollout ____________________________',
    '',
    'ASHBY DOCUMENTATION',
    ...r.docs.map((d) => d + ' — ' + docURL(d)),
    '',
  ].join('\n')
}
