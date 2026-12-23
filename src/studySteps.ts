// Screen dimensions and targets use the same coordinate system, independent of device size.
// The browser only loads images for the selected tour. All measurements refer to public examples.
export const plates = {
  'job-summary': [1000, 304, 'Job dashboard', 'jpg'],
  'process-time': [1221, 296, 'Job dashboard', 'png'],
  'source-mix': [634, 538, 'Job dashboard', 'png'],
  'source-rates': [1269, 377, 'Job dashboard', 'png'],
  'stage-load': [1431, 192, 'Job dashboard', 'jpg'],
  'rating-mix': [1269, 536, 'Job dashboard', 'png'],
  'form-volume': [553, 542, 'Core dashboards', 'png'],
  'rating-stage': [1095, 547, 'Core dashboards', 'png'],
  'rating-spread': [1000, 440, 'Advanced reports', 'png'],
  'outcome-calibration': [1000, 518, 'Advanced reports', 'png'],
  'pending-feedback': [800, 962, 'Advanced reports', 'png'],
  withdrawals: [1000, 336, 'Advanced reports', 'png'],
  turnaround: [1000, 596, 'Scheduling metrics', 'png'],
  'lead-time': [1000, 638, 'Scheduling metrics', 'png'],
  'total-duration': [1000, 640, 'Scheduling metrics', 'png'],
  reschedules: [1000, 647, 'Scheduling metrics', 'png'],
  'switch-plan': [900, 278, 'Shared interview plans', 'png'],
  'map-stages': [800, 747, 'Shared interview plans', 'png'],
  'plan-options': [948, 516, 'Shared interview plans', 'png'],
} as const
export type Plate = keyof typeof plates
type Box = readonly [number, number, number, number]
function inspect(
  id: string,
  frame: Plate,
  target: Box,
  title: string,
  label: string,
  hint: string,
  view?: Box,
) {
  return { id, frame, target, title, label, hint, view, doc: plates[frame][2] }
}
export type PhotoStep = ReturnType<typeof inspect>

const kit = [
  inspect(
    'sourceTab',
    'job-summary',
    [296, 65, 76, 28],
    'Check where applicants come from',
    'Source Details',
    'Open Source Details on the job dashboard. Which channels deserve more recruiting time?',
  ),
  inspect(
    'qualified',
    'source-mix',
    [9, 273, 141, 29],
    'Check the missing data',
    'Unspecified source, 16 of 33',
    'Select Unspecified. Nearly half of these qualified candidates have no source type. Check attribution before giving one channel more budget.',
  ),
  inspect(
    'sourced',
    'source-mix',
    [502, 415, 122, 32],
    'Pick a source to investigate',
    'Sourced, 10 candidates',
    'Ten qualified candidates were sourced. Check individual sources in the pass-through report. A count alone can mislead.',
  ),
  inspect(
    'rates',
    'source-rates',
    [9, 300, 444, 34],
    'Look beyond volume',
    'Sourced via the Ashby Chrome Extension',
    'Read the Chrome Extension row. Compare how many people reached each stage and how many advanced. A high percentage from a small group is fragile.',
  ),
  inspect(
    'flow',
    'process-time',
    [480, 108, 220, 60],
    'Find the wait',
    'Panel Interview, 12 days',
    'On the Summary tab, inspect the panel segment. A 12-day median raises a different question. Would more candidates just add to the queue?',
  ),
  inspect(
    'load',
    'stage-load',
    [10, 123, 613, 29],
    'Check interview capacity',
    'Culture Interview, nine hours',
    'In Interviews & Feedback, compare the two nine-hour rows. Seven culture interviews used as much interviewer time as ten recruiter screens. Try a weekly review.',
  ),
]
const accurx = [
  inspect(
    'feedbackTab',
    'job-summary',
    [180, 65, 110, 28],
    'Open interview feedback',
    'Interviews & Feedback',
    'Choose Interviews & Feedback on a job. Start with a single interview type so a change in the mix of interviews cannot explain the whole gap.',
  ),
  inspect(
    'interview',
    'rating-mix',
    [288, 496, 103, 33],
    'Separate interview types',
    'System Design',
    'Inspect System Design in Feedback Calibration by Interview. Its ratings differ from Technical Screen. Comparing those two interviews alone tells you little about a panelist.',
  ),
  inspect(
    'counts',
    'form-volume',
    [16, 216, 320, 39],
    'Check how much evidence you have',
    'Onsite feedback form count',
    'On the Interview Dashboard, find the 29 onsite forms. That is the stage total. Check how many comparable forms each panelist completed.',
  ),
  inspect(
    'stage',
    'rating-stage',
    [532, 80, 147, 450],
    'Read the stage distribution',
    'Onsite column',
    'Select Onsite to see how ratings spread across the scale. These are feedback ratings. Actual pass rates require stage outcomes and counts.',
  ),
  inspect(
    'distribution',
    'rating-spread',
    [102, 158, 76, 28],
    'Read percentages by interviewer',
    'Heat Map',
    'In the advanced distribution report, inspect the heat map. Each column represents an interviewer. Check the number of observations behind each percentage.',
  ),
  inspect(
    'contrast',
    'rating-spread',
    [481, 268, 20, 168],
    'Compare the rating patterns',
    'Column with 67 percent at rating four',
    'This column concentrates ratings at four. Check the jobs and levels assigned to this interviewer before interpreting the difference.',
    [320, 196, 360, 244],
  ),
  inspect(
    'calibrate',
    'outcome-calibration',
    [58, 342, 284, 66],
    'Bring an example to the panel',
    'Rating three in the Hired column',
    'Here, all the ratings in the Hired column are threes. A hiring outcome alone cannot tell you which rating was justified. Try a private calibration discussion.',
  ),
]
const camunda = [
  inspect(
    'turnaround',
    'turnaround',
    [28, 182, 253, 35],
    'Start with a weekly view',
    'Weekly grouping and date range',
    'In Scheduling Turnaround Times, check the weekly grouping. This report measures the wait from entering a stage to booking an interview.',
    [0, 0, 752, 331],
  ),
  inspect(
    'wait',
    'turnaround',
    [385, 370, 42, 177],
    'Locate the spike',
    '4 August, 12.6 days',
    'Select the week of 4 August. The average time to book reached 12.6 days. Was the interview itself far in the future?',
    [0, 270, 1000, 326],
  ),
  inspect(
    'lead',
    'lead-time',
    [536, 549, 55, 34],
    'Separate booking from availability',
    '4 August, 0.8 days',
    'In Scheduling Lead Times, the initial appointment was only 0.8 days after booking that week. Confirm the population before comparing the two averages.',
    [0, 314, 1000, 324],
  ),
  inspect(
    'impact',
    'reschedules',
    [530, 570, 66, 33],
    'Look for calendar changes',
    '4 August, rescheduling impact',
    'Check Rescheduling Impact for the same week. The chart shows zero days here. Check individual schedules before ruling out calendar changes.',
    [0, 319, 1000, 328],
  ),
  inspect(
    'duration',
    'total-duration',
    [536, 416, 53, 162],
    'Check the full interval',
    '4 August, total scheduling duration',
    'Total Scheduling Duration runs from stage entry to the interview itself. The week shows 12.4 days. These weekly averages can cover different interviews, so avoid adding them.',
    [0, 315, 1000, 325],
  ),
  inspect(
    'decision',
    'total-duration',
    [820, 394, 56, 186],
    'Find what the chart leaves out',
    '25 August, 14.2 days',
    'Even this longer interval ends at the interview. A decision can stall afterwards. Try reconstructing one sales hire from the panel to the final call.',
    [0, 315, 1000, 325],
  ),
]
const urgency = [
  inspect(
    'stageTime',
    'process-time',
    [480, 108, 221, 59],
    'Find a stage to investigate',
    'Panel Interview, 12 median days',
    'Start with Time in Process on a job dashboard. Inspect the panel’s 12-day median. Separate time spent scheduling from the wait for written feedback.',
  ),
  inspect(
    'participants',
    'pending-feedback',
    [51, 162, 133, 21],
    'Count feedback requests',
    'Interviewer Participations',
    'Open the missing feedback report. One interview can have several participants. Count interviewer participations so each outstanding form is visible.',
    [0, 0, 626, 300],
  ),
  inspect(
    'missing',
    'pending-feedback',
    [113, 346, 37, 21],
    'Isolate incomplete feedback',
    'Has Completed Feedback equals No',
    'Check that Has Completed Feedback is set to No. An unfinished form is only overdue once the team’s deadline has passed.',
    [0, 185, 560, 310],
  ),
  inspect(
    'outcome',
    'pending-feedback',
    [78, 397, 100, 22],
    'Keep active applications',
    'Application outcome Active',
    'Check Active for the follow-up list. People who have withdrawn will need a separate review because they no longer appear in this group.',
    [0, 253, 532, 255],
  ),
  inspect(
    'group',
    'pending-feedback',
    [35, 537, 244, 50],
    'Find who can act',
    'Group by job and interviewer',
    'Group by job first, then by interviewer. Use the breakdown privately to route reminders for the Sales team.',
    [0, 361, 570, 304],
  ),
  inspect(
    'pending',
    'pending-feedback',
    [58, 787, 45, 154],
    'Inspect the largest backlog',
    'First role, 12 missing forms',
    'The first role has 12 missing forms. Check their due dates before escalating. A count of missing forms is different from a count of people waiting.',
    [0, 668, 800, 294],
  ),
  inspect(
    'exits',
    'withdrawals',
    [191, 303, 224, 20],
    'Check withdrawals separately',
    'Candidate withdrawal reasons',
    'Compare the recorded reasons people withdrew with their timelines. A late scorecard and a withdrawal in the same week do not establish a cause.',
  ),
]
const monday = [
  inspect(
    'pilot',
    'switch-plan',
    [568, 18, 167, 29],
    'Start with a pilot job',
    'Switch to Shared Plan',
    'For this pilot, a product management job has its own plan. Choose Switch to Shared Plan to see how the existing stages would carry over.',
  ),
  inspect(
    'shared',
    'map-stages',
    [53, 98, 236, 32],
    'Review the proposed plan',
    'Standard Interview Plan',
    'Check that Standard Interview Plan is selected. Have the pilot recruiter compare the existing stages with the proposed ones before committing.',
    [0, 0, 800, 333],
  ),
  inspect(
    'matching',
    'map-stages',
    [439, 519, 345, 39],
    'Trace an automatic match',
    'Application Review on the new plan',
    'Follow Application Review across the mapping. Stages with the same name are matched automatically. Confirm the two teams mean the same thing.',
    [0, 269, 800, 372],
  ),
  inspect(
    'exception',
    'map-stages',
    [54, 545, 342, 56],
    'Give a local partner the hard case',
    'Technical Quiz, Click to Map',
    'Inspect Technical Quiz. It has no automatic match. Ask the local team where it belongs and how to preserve the history before switching.',
    [0, 403, 800, 344],
  ),
  inspect(
    'hold',
    'map-stages',
    [442, 604, 338, 82],
    'Pause before mapping',
    'Available target stages',
    'CEO Intro and Onsite 1 may describe different assessments. Flag the exception for review. Leave the plan unchanged until there is an agreed match.',
    [0, 424, 800, 323],
  ),
  inspect(
    'scope',
    'plan-options',
    [181, 206, 587, 102],
    'Teach champions the scope of a change',
    'Convert to Custom Plan',
    'On a job already using a shared plan, More offers a job-specific copy. Compare this with editing every job using the shared plan. Test both paths before rollout.',
  ),
]

export const agentCases = {
  seon: {
    name: 'Follow-up coach',
    description: 'Find a missed probe and check the rest of the transcript.',
    prompt:
      'Review the exchange for evidence of personal ownership. Quote the missed opportunity and suggest one neutral follow-up. Check later answers before coaching the interviewer. Say when context is missing. Do not score anyone.',
    request: 'Where could the interviewer have probed for ownership?',
    note: '“We turned the launch around in a week.” Later, “I owned the rollback plan.”',
  },
  attio: {
    name: 'Outreach signals',
    description: 'Flag a company change for review before contacting anyone.',
    prompt:
      'Extract a company event and identify what still needs verification. Separate public evidence from private comments. Check any contact pause. Suggest a date to review the signal. Never draft or send outreach.',
    request: 'Should this change prompt a review?',
    note: '“The company announced a new lead. Contact is on hold until next quarter.”',
    brief: 'Flag company news for a recruiter to verify. Respect contact pauses. Never send a message.',
  },
} as const
type AgentAction =
  | 'agents'
  | 'personal'
  | 'manual'
  | 'name'
  | 'instructions'
  | 'describe'
  | 'generate'
  | 'continue'
  | 'create'
  | 'use'
  | 'select'
  | 'send'
const action = (id: AgentAction, title: string, label: string, hint: string) => ({
  id,
  title,
  label,
  hint,
  doc: 'Ashby Agents' as const,
})
const seon = [
  action(
    'agents',
    'Open your personal agents',
    'My Agents',
    'Choose My Agents in Ashby AI to start building an interview coach.',
  ),
  action(
    'personal',
    'Create a private coach',
    'Add Personal Agent',
    'Select Add Personal Agent. Start with an example the interviewer can review privately.',
  ),
  action(
    'manual',
    'Define the review yourself',
    'Build manually',
    'Choose Build manually. Keep the task narrow enough to check against one competency.',
  ),
  action(
    'name',
    'Name the coach',
    'Follow-up coach',
    'Select Name to fill in Follow-up coach. The description tells the reviewer to check the whole exchange.',
  ),
  action(
    'instructions',
    'Ask for the missed question',
    'Insert coaching instructions',
    'Click Instructions to ask for a quote, a neutral follow-up and any later answer that changes the interpretation.',
  ),
  action(
    'continue',
    'Check the limits',
    'Continue',
    'Confirm that the prompt focuses on the interviewer’s technique and allows for missing context. Continue to the trigger settings.',
  ),
  action(
    'create',
    'Run only when asked',
    'Create Agent',
    'Keep the mention trigger and create the agent. The reviewer chooses each exchange to check.',
  ),
  action(
    'use',
    'Start a coaching review',
    'Use Agent',
    'Choose Use Agent in a new chat. Start with a short exchange about ownership.',
  ),
  action(
    'select',
    'Choose the follow-up coach',
    'Follow-up coach',
    'Select Follow-up coach. Look for the difference between the team’s result and the speaker’s own contribution.',
  ),
  action(
    'send',
    'Check the later answer',
    'Review the sample exchange',
    'Click send to review both lines together. Decide whether the interviewer missed the evidence or just found it later.',
  ),
]
const attio = [
  action(
    'agents',
    'Open My Agents',
    'My Agents',
    'In Ashby AI, choose My Agents. Create a personal agent that flags changes for a recruiter to verify.',
  ),
  action(
    'personal',
    'Start a sourcing review',
    'Add Personal Agent',
    'Select Add Personal Agent. The agent will sort evidence for review and leave outreach to the recruiter.',
  ),
  action(
    'describe',
    'Describe the signal',
    'Describe the agent',
    'Click the description field to ask for a check on company news, public evidence and any request to pause contact.',
  ),
  action(
    'generate',
    'Generate a draft',
    'Generate draft',
    'Choose Generate draft. Check the suggested instructions carefully before using them with any notes.',
  ),
  action(
    'continue',
    'Review the instructions',
    'Continue',
    'Check that the agent verifies the news and respects requests to pause contact. Choose Continue.',
  ),
  action(
    'create',
    'Keep the recruiter in control',
    'Create Agent',
    'Leave the schedule off and keep the mention trigger. Select Create Agent to try a single signal.',
  ),
  action(
    'use',
    'Start a review',
    'Use Agent',
    'In a new chat, choose Use Agent. The next example is a company announcement with a contact restriction.',
  ),
  action(
    'select',
    'Select Outreach signals',
    'Outreach signals',
    'Select Outreach signals to attach the review instructions to the chat.',
  ),
  action(
    'send',
    'Test the contact pause',
    'Review the sample announcement',
    'Click Send to review the announcement. Does a leadership change override a request to wait?',
  ),
]
export const studySteps = { kit, accurx, camunda, urgency, monday, seon, attio }
export type StudyId = keyof typeof studySteps

function study<ID extends StudyId>(
  id: ID,
  slug: string,
  goal: string,
  mobileGoal: string,
  topic: string,
  title: string,
  opening: string,
  context: string,
  prerequisite: string,
  takeaway: string,
) {
  return {
    id,
    path: 'solution/' + slug + '/walkthrough',
    goal,
    mobileGoal,
    topic,
    title,
    opening,
    context,
    summary: opening + ' ' + context,
    intro: opening + ' ' + context,
    steps: studySteps[id],
    prerequisite,
    takeaway,
  }
}
const reports = 'Match the role, stage and date range before you compare two reports.'
const agents = 'Create a personal agent in Ashby AI and test the instructions with the example below.'
export const studies = [
  study(
    'kit',
    'flow-focus-friction',
    'Prioritize sourcing time',
    'Source quality',
    'Sourcing channel quality',
    'Choose where to spend recruiting time',
    'Kit compared quality of hire by source.',
    'Check which sources deliver qualified applicants and whether the panel can keep up.',
    reports,
    'Choose one experiment for the coming week. Track booking time and feedback quality together.',
  ),
  study(
    'accurx',
    'panel-calibration',
    'Calibrate panel ratings',
    'Panel ratings',
    'Panel ratings',
    'Compare interview ratings fairly',
    'Accurx used a gap in pass rates to open a discussion.',
    'Check how stage, sample size and assignment mix affect the comparison.',
    reports + ' Keep individual comparisons private.',
    'Compare similar interviews and read the underlying evidence together. A distribution of ratings is different from a rate of advancement.',
  ),
  study(
    'camunda',
    'hiring-delay-investigation',
    'Diagnose scheduling delays',
    'Scheduling',
    'Scheduling delays',
    'Trace a hiring delay through scheduling',
    'Camunda investigated slow sales hiring.',
    'Separate the wait to book, the wait to meet and the wait for a decision.',
    'Open the advanced scheduling reports. ' + reports,
    'Rebuild one timeline before proposing a fix. If the delay follows feedback, establish who can make the decision.',
  ),
  study(
    'urgency',
    'stalled-stage-report',
    'Find overdue feedback',
    'Late feedback',
    'Overdue feedback',
    'Investigate missing feedback',
    'Accurx took delays to leadership.',
    'Check outstanding scorecards against deadlines and recorded withdrawal reasons.',
    reports,
    'Use an agreed deadline to distinguish incomplete forms from overdue ones. Look at the timeline and stated reason for each withdrawal.',
  ),
  study(
    'monday',
    'change-champions',
    'Roll out a shared process',
    'Team rollout',
    'Shared interview plans',
    'Pilot a shared interview plan',
    'monday.com involved local teams in its Ashby rollout.',
    'Try a similar pilot with a shared interview plan and see which stages need a decision.',
    'Choose a job with a custom interview plan. Compare its stage history with a published shared plan before switching.',
    'Pilot the common stages, ask a design partner to test an exception and give local champions an escalation route.',
  ),
  study(
    'seon',
    'interviewer-coaching',
    'Coach better follow-ups',
    'Follow-ups',
    'Missed follow-up questions',
    'Review missed interview follow-ups',
    'SEON reviews interview transcripts for missed questions.',
    'Build a coach that checks later answers before giving advice.',
    agents,
    'Read the full exchange before sharing a coaching note. Focus on the interviewer’s question and leave the hiring decision to the panel.',
  ),
  study(
    'attio',
    'outreach-signals',
    'Time your outreach',
    'Outreach',
    'Outreach timing',
    'Review an outreach signal',
    'Attio used signals from recruiting calls to time outreach.',
    'Try that approach with an Ashby agent that checks contact preferences.',
    agents,
    'Verify the event publicly and check the contact preference. Wait until the requested date before reaching out.',
  ),
] as const

// A decision after the last product step connects the report or setup to the original case.
export const decisions: Record<
  StudyId,
  { question: string; choices: [string, string]; correct: 0 | 1; reason: string }
> = {
  kit: {
    question:
      'Referrals convert well, but booking a panel takes seven days. One of two interviewers is away next week. What should you do first?',
    choices: ['Ask for more referrals', 'Arrange a trained backup'],
    correct: 1,
    reason:
      'Adding applicants could lengthen the queue. A backup tests whether panel capacity is the constraint.',
  },
  camunda: {
    question:
      'Feedback took two days, then the decision took ten more. Calendars had space. What would you check first?',
    choices: ['Who can approve the role level?', 'Can the team add more interview slots?'],
    correct: 0,
    reason: 'The delay came after the panel. Check whether an approver reopened the role criteria.',
  },
  urgency: {
    question:
      'Four scorecards were late. Two people withdrew, one before a deadline passed. What can you tell leadership?',
    choices: ['Late feedback caused both withdrawals', 'The timeline warrants a closer look'],
    correct: 1,
    reason: 'One withdrawal preceded the deadline. Verify reasons individually and test an earlier debrief.',
  },
  accurx: {
    question:
      'One panelist passed 14 of 20 interviews and another passed 8 of 20. Most senior roles went to one panelist. What comes first?',
    choices: ['Compare similar jobs and levels', 'Set a single pass-rate target'],
    correct: 0,
    reason:
      'A 30-point gap deserves investigation. Different assignments can change the rate even when interviewers apply the same rubric.',
  },
  monday: {
    question:
      'A regional team needs an extra approval. Who should test the exception before the wider rollout?',
    choices: ['Ask local design partners to test it on a pilot job', 'Edit the shared plan for every team'],
    correct: 0,
    reason:
      'A local pilot can reveal whether the exception needs a separate path. Champions can then show managers when to use it.',
  },
  seon: {
    question:
      'The first answer said “we.” Later, the speaker said “I owned the rollback plan.” Which coaching note fits?',
    choices: ['The interview never uncovered personal ownership', 'Ask about ownership sooner next time'],
    correct: 1,
    reason:
      'The later answer supplies the evidence. A useful earlier question would be “What part of the turnaround did you own?”',
  },
  attio: {
    question:
      'The company confirmed a leadership change. The contact asked for a pause until next quarter. What should the recruiter do?',
    choices: ['Set a reminder for next quarter', 'Send a message about the announcement'],
    correct: 0,
    reason:
      'The news gives a reason to review the account. Recheck the role and contact preference when the pause ends.',
  },
}
