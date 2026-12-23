import { studies } from './studySteps.ts'
import { jobSteps } from './jobSteps.ts'
export const tourPath = 'solution/hiring-funnel/walkthrough'
export const tourTitle = 'Build a hiring funnel in Ashby'
export const tourIntro =
  'Lovable moved a coding interview earlier after reviewing pass-through rates. Build a report to see which stage you’d investigate first.'
export const tourPrerequisite = 'Open Report Builder under Reports and choose a dashboard for the new report.'
export const tourSteps = [
  {
    id: 'templates',
    title: 'Open Report Templates',
    hint: 'Select Report Templates in the sidebar to start with a preset funnel report.',
    label: 'Report Templates',
    doc: 'Report Builder',
  },
  {
    id: 'passthrough',
    title: 'Choose a pass-through report',
    hint: 'Under Conversion Rates, select Passthrough Rates With Groupings to see what share of candidates move to the next stage.',
    label: 'Passthrough Rates With Groupings',
    doc: 'Pass-through reports',
  },
  {
    id: 'source',
    title: 'Remove the Source grouping',
    hint: 'Click the trash icon beside Primary Field to combine referrals and other sources in one funnel.',
    label: 'Remove Source grouping',
    doc: 'Reporting concepts',
  },
  {
    id: 'dates',
    title: 'Open the date range',
    hint: 'Started At tracks when candidates entered the process. Click the date range to change it.',
    label: 'Last 6 Months Or Today',
    doc: 'Reporting concepts',
  },
  {
    id: 'quarter',
    title: 'Choose Last Quarter',
    hint: 'Choose Quarter in the Last row. For an April review, this includes everyone who started in January through March.',
    label: 'Last Quarter',
    doc: 'Reporting concepts',
  },
  {
    id: 'filter',
    title: 'Add a department filter',
    hint: 'Click Add Field to Match. Use the job’s Department field so you can compare candidates in similar interview plans.',
    label: 'Add Field to Match',
    doc: 'Pass-through reports',
  },
  {
    id: 'engineering',
    title: 'Select Engineering',
    hint: 'Set the department to Engineering. This group follows the same interview plan and everyone has finished the process.',
    label: 'Engineering',
    doc: 'Pass-through reports',
  },
  {
    id: 'report',
    title: 'Save this report',
    hint: 'Only 21 of 72 people advanced from work sample to offer. Click Save Report to add this funnel to a dashboard.',
    label: 'Save Report…',
    doc: 'Building your first dashboard',
  },
  {
    id: 'dashboard',
    title: 'Choose a dashboard',
    hint: 'Open Add to Dashboards and select Engineering hiring.',
    label: 'Add to Dashboards',
    doc: 'Building your first dashboard',
  },
  {
    id: 'save',
    title: 'Add the report to the dashboard',
    hint: 'Click Save Report to see the funnel on the Engineering hiring dashboard.',
    label: 'Save Report',
    doc: 'Building your first dashboard',
  },
] as const
export type TourStep = (typeof tourSteps)[number]

export const agentSteps = [
  {
    id: 'agents',
    title: 'Open My Agents',
    hint: 'In Ashby AI, select My Agents in the left sidebar.',
    label: 'My Agents',
    doc: 'Ashby Agents',
  },
  {
    id: 'personal',
    title: 'Add a personal agent',
    hint: 'Click Add Personal Agent to build a repeatable check for bar raiser feedback.',
    label: 'Add Personal Agent',
    doc: 'Ashby Agents',
  },
  {
    id: 'manual',
    title: 'Choose Build manually',
    hint: 'Use your own instructions so the panel can agree on what counts as evidence before the agent runs.',
    label: 'Build manually',
    doc: 'Ashby Agents',
  },
  {
    id: 'name',
    title: 'Name the agent',
    hint: 'Click Name to fill in “Interview calibration” and a short description. You’ll use this name to call the agent in chat.',
    label: 'Name the agent Interview calibration',
    doc: 'Ashby Agents',
  },
  {
    id: 'instructions',
    title: 'Add the review instructions',
    hint: 'Click the editor to insert a prompt that asks for an exact quote and a follow-up question. Hiring decisions stay with the panel.',
    label: 'Insert sample instructions',
    doc: 'Ashby Agents',
  },
  {
    id: 'continue',
    title: 'Review the prompt',
    hint: 'Check that the agent evaluates the written feedback and avoids scoring the candidate. Select Continue to set the trigger.',
    label: 'Continue',
    doc: 'Ashby Agents',
  },
  {
    id: 'create',
    title: 'Keep the mention trigger',
    hint: 'Leave “When the agent is mentioned” on and the schedule off. Click Create Agent to try a review on demand.',
    label: 'Create Agent',
    doc: 'Ashby Agents',
  },
  {
    id: 'use',
    title: 'Try it in Ashby Assistant',
    hint: 'In a new chat, click Use Agent. You can also type @ followed by the name of your agent.',
    label: 'Use Agent',
    doc: 'Ashby Agents',
  },
  {
    id: 'select',
    title: 'Choose Interview calibration',
    hint: 'Select your personal agent to attach its review instructions to the next message.',
    label: 'Interview calibration',
    doc: 'Ashby Agents',
  },
  {
    id: 'send',
    title: 'Send a sample note',
    hint: 'Does scheduling a meeting prove someone resolved a conflict? Click the send arrow to check the note.',
    label: 'Send sample interview note',
    doc: 'Ashby Agents',
  },
] as const
export type AgentStep = (typeof agentSteps)[number]
export const productTours = [
  {
    id: 'lovable',
    topic: 'Hiring funnel dashboard',
    goal: 'Find hiring bottlenecks',
    mobileGoal: 'Funnel drop-offs',
    summary:
      'Lovable moved a coding interview earlier. Use stage pass rates to find where candidates drop out.',
    path: tourPath,
    title: tourTitle,
    steps: tourSteps,
    prerequisite: tourPrerequisite,
    intro: tourIntro,
    opening: 'Lovable moved a coding interview earlier',
    context: 'after reviewing pass-through rates. Which stage would you investigate first?',
    takeaway:
      'In this example, 21 of 72 people pass the work sample, or 29.2%. Sending it to all 94 panel candidates would mean 22 more exercises. Check withdrawals alongside any time saved.',
  },
  {
    id: 'supabase',
    topic: 'Interview calibration agent',
    goal: 'Improve interview feedback',
    mobileGoal: 'Feedback quality',
    summary: 'Supabase designed an interview evaluator. Check whether the notes support a recommendation.',
    path: 'solution/interview-calibration/walkthrough',
    title: 'Build an interview calibration agent in Ashby',
    steps: agentSteps,
    prerequisite: 'Open My Agents in Ashby AI. You’ll need permission to create personal agents.',
    intro:
      'Supabase designed an agent for bar raiser interviews. Build a personal agent that checks whether the notes support an interviewer’s conclusion.',
    opening: 'Supabase designed an agent for bar raiser interviews.',
    context: 'Try a sample prompt that checks whether an interviewer’s conclusion follows from their notes.',
    takeaway:
      'Scheduling a meeting shows an action. Ask what happened in that meeting before concluding the person resolved the disagreement. The interviewer decides how to use the coaching note.',
  },
  {
    id: 'legora',
    topic: 'Global job templates',
    path: 'solution/scaling-hiring/walkthrough',
    title: 'Set up a job in a new market with Ashby',
    goal: 'Scale across markets',
    mobileGoal: 'New markets',
    summary: 'Legora began standardizing job templates. Try one for a role in Singapore.',
    steps: jobSteps,
    prerequisite:
      'Open Jobs and choose a template with a shared interview plan. For this role, you’ll set the location to Singapore.',
    intro:
      'Legora began standardizing job templates across markets. Set up a Frontend Engineer job for Singapore and keep the interview stages consistent.',
    opening: 'Legora began standardizing job templates across markets.',
    context:
      'Try setting up a Frontend Engineer job for Singapore with a shared template and interview plan.',
    takeaway:
      'Keep stage definitions and assessment criteria consistent across offices. Check local posting requirements, interview logistics and access separately before opening the job.',
  },
  ...studies,
] as const
export type ProductTour = (typeof productTours)[number]
export const tourFor = (id: string) => productTours.find((t) => t.id === id)

export const needs = [
  { id: 'speed', title: 'Find hiring delays', short: 'Speed', items: ['lovable', 'camunda', 'urgency'] },
  { id: 'quality', title: 'Improve interviews', short: 'Interviews', items: ['supabase', 'seon', 'accurx'] },
  { id: 'growth', title: 'Scale your hiring', short: 'Scaling', items: ['legora', 'monday'] },
  { id: 'source', title: 'Focus your sourcing', short: 'Sourcing', items: ['attio', 'kit'] },
] as const satisfies readonly {
  id: string
  title: string
  short: string
  items: readonly ProductTour['id'][]
}[]
export const needFor = (id: string) => needs.find((group) => group.items.some((item) => item === id))
