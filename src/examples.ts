export const instructions =
  'Review only the written feedback against the stated competency. Quote the exact evidence. Separate an observed action from the interviewer’s opinion. Describe any missing context and propose one neutral follow-up if needed. If the evidence is clear, explain why. Never score, rank or recommend a decision about a candidate.'
export const samples = [
  {
    label: 'Vague feedback',
    skill: 'Ownership',
    note: 'Excellent ownership. I would trust them with a complicated release.',
    quote: 'Excellent ownership.',
    finding: 'No supporting action',
    explain:
      'The note gives a judgment and a prediction. Neither describes what the person did during a release.',
    ask: 'Which decision did they own, and what changed as a result?',
  },
  {
    label: 'Partial evidence',
    skill: 'Resolving conflict',
    note: 'They scheduled a meeting with both leads. Great at bringing people to agreement.',
    quote: 'They scheduled a meeting with both leads.',
    finding: 'An action without an outcome',
    explain:
      'Arranging the meeting is observable. The note does not say how the disagreement was handled or what the leads decided.',
    ask: 'What did they do in the meeting, and where did the leads land?',
  },
  {
    label: 'Specific evidence',
    skill: 'Prioritization',
    note: 'They paused a reporting redesign to fix a broken checkout. This restored purchasing before the weekend. Good example of prioritization under pressure.',
    quote: 'They paused a reporting redesign to fix a broken checkout.',
    finding: 'A trade-off with an outcome',
    explain:
      'The note identifies a deferred task, the higher-priority task and the resulting restoration of purchasing. That supports discussion of prioritization.',
    ask: 'Keep the action and outcome together in the debrief. No clarification needed for this example.',
  },
]
export const scenarios = [
  {
    name: 'More openings',
    issue: 'Recruiters keep copying different versions of the same job.',
    rows: [
      [
        'Choose a baseline',
        'Recruiting operations',
        'Compare recent openings and select the common stages for one job family.',
      ],
      [
        'Run a test opening',
        'Recruiter',
        'Create a draft from the shared template and flag every manual change.',
      ],
      [
        'Review differences',
        'Hiring manager',
        'Confirm that the draft tests the right skills and retire redundant variants after approval.',
      ],
    ],
    check:
      'Compare two new jobs. Can the team explain each difference and still compare pass-through by stage?',
  },
  {
    name: 'New departments',
    issue: 'Different managers expect different people to own hiring decisions.',
    rows: [
      [
        'Agree on the decision',
        'Department lead',
        'Assign the person accountable for the final call and a backup for absences.',
      ],
      [
        'Map responsibilities',
        'Recruiting operations',
        'Pair each interview with a competency and check which roles need access.',
      ],
      [
        'Practice the debrief',
        'Hiring manager',
        'Review a practice scorecard with the panel and confirm who resolves disagreements.',
      ],
    ],
    check: 'Ask two interviewers independently who owns a delayed decision. Do their answers match?',
  },
  {
    name: 'New markets',
    issue: 'The same role now needs local changes without losing a common reporting baseline.',
    rows: [
      [
        'Protect shared stages',
        'Global recruiting lead',
        'Agree on the stage definitions and assessment criteria shared across markets.',
      ],
      [
        'Record exceptions',
        'Local recruiter',
        'Check language, posting requirements and interview logistics with local partners. Document deviations.',
      ],
      [
        'Validate reporting',
        'Recruiting operations',
        'Walk one example from each market through stage reporting and verify access.',
      ],
    ],
    check:
      'Can both regions explain a stage using the same definition while retaining necessary local differences?',
  },
]
