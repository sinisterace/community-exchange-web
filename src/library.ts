export const formats = ['Dashboard', 'AI agent', 'Workflow', 'Report', 'Playbook'] as const
export type Format = (typeof formats)[number]
export type Preview = 'funnel' | 'coach' | 'blueprint'
const topics = {
  scale: 'Scaling operations',
  interviews: 'Interview quality',
  speed: 'Hiring speed',
  visibility: 'Reporting & visibility',
  team: 'Hiring manager enablement',
  global: 'Global hiring',
  sourcing: 'Sourcing',
}
export type Topic = keyof typeof topics
export { topics }
const docs = {
  'Job dashboard': 'job-dashboard',
  'Core dashboards': 'core-dashboards',
  'Advanced reports': 'report-catalog-advanced',
  'Scheduling metrics': 'advanced-scheduling-metrics',
  'Shared interview plans': 'interview-plans',
  'Creating and opening jobs': 'creating-and-opening-jobs',
  'Ashby Agents': 'ashby-agents',
  'Reporting concepts': 'ashby-analytics-key-reporting-concepts',
  'Pass-through reports': 'passthrough-report-features-and-faq',
  'Building your first dashboard': 'building-your-first-dashboard',
  'Report Builder': 'report-builder-and-ai-assisted-report-builder',
  'Dashboards and filters': 'getting-started-with-analytics',
  'Stage history and pass-through rates': 'how-does-editing-interview-plans-impact-passthrough-rate-reports',
  'Agent use cases': 'ashby-agents-use-case-library',
  'Feedback forms and interviews': 'feedback-forms-and-interviews',
  'Job templates': 'job-templates',
  'Interview plans and scheduling': 'interviews-and-scheduling',
}
type Reference = keyof typeof docs
export const docURL = (key: Reference) => 'https://docs.ashbyhq.com/' + docs[key]
const london = (name: string, slug: string) => ({
  name,
  url: 'https://www.ashbyhq.com/ashby-one/2026/london/' + slug,
  status: 'Customer interview' as const,
})
const agentGuide = {
  name: 'Agent use cases',
  url: docURL('Agent use cases'),
  status: 'Product guide' as const,
}
const accurx = london('Data as Healthy Friction', 'data-as-healthy-friction')
// Industry describes what the company builds. Shared across all examples from the same team.
export const industries = {
  Lovable: {
    label: 'AI software',
    aliases: 'AI app development app builder software development coding tools',
  },
  Supabase: { label: 'Developer tools', aliases: 'devtools database infrastructure backend Postgres' },
  Legora: { label: 'Legal tech', aliases: 'legal software law' },
  Kit: { label: 'Email marketing', aliases: 'creator economy newsletters marketing automation' },
  SEON: { label: 'Fraud prevention', aliases: 'financial crime risk compliance fraud detection' },
  Accurx: { label: 'Health tech', aliases: 'healthcare patient communication digital health' },
  Attio: { label: 'CRM software', aliases: 'customer relationship management sales tech' },
  Camunda: { label: 'Automation', aliases: 'process automation process orchestration workflow automation' },
  'monday.com': { label: 'Productivity', aliases: 'work management collaboration project management' },
} as const
export interface Resource {
  id: string
  slug: string
  title: string
  company: keyof typeof industries
  contributor: string
  format: Format
  summary: string
  topics: Topic[]
  tags: string[]
  challenge: string
  facts: string
  source: {
    name: string
    url: string
    status: 'Customer interview' | 'Product guide' | 'Customer story'
  }
  preview?: Preview
  capabilities: string[]
  needs: string
  steps: [string, string][]
  docs: Reference[]
  related: string[]
}
export const library: Resource[] = [
  {
    id: 'lovable',
    slug: 'hiring-funnel',
    title: 'Hiring funnel dashboard',
    company: 'Lovable',
    contributor: 'Product and engineering recruiting',
    format: 'Dashboard',
    preview: 'funnel',
    summary: 'Lovable moved a coding interview earlier. What would that change in your funnel?',
    topics: ['speed', 'visibility', 'interviews'],
    tags: ['analytics', 'pass-through rates', 'conversion', 'bottlenecks', 'capacity'],
    challenge:
      'A team can spend hours interviewing people before it tests a skill that decides the outcome. Which step should move?',
    facts:
      'Lovable’s recruiting team looked at pass-through rates and found a sharp drop at a late AI coding interview. They moved that assessment earlier and planned interviewer capacity alongside the change.',
    source: london('Debunking the Speed vs. Quality Myth', 'debunking-the-speed-vs-quality-myth'),
    capabilities: ['Pass-through rates', 'Interview plans', 'Dashboard filters'],
    needs:
      'A consistent stage order, completed cohorts and access to reports. Check stage groups before comparing old and new plans.',
    steps: [
      [
        'Map a comparable funnel',
        'Choose one job family. Write down the entry and exit condition for each stage. Separate open applications and check how skips or returns affect the counts.',
      ],
      [
        'Ask what changed',
        'Compare one stage across two periods. Read a sample of withdrawal reasons and ask the panel which evidence first ruled out a match. A low rate alone cannot explain the cause.',
      ],
      [
        'Pilot a different order',
        'If a late exercise tests an essential skill, try it earlier on one role. Review interviewer hours, candidate withdrawals and the quality of evidence at debrief before expanding.',
      ],
    ],
    docs: [
      'Report Builder',
      'Pass-through reports',
      'Reporting concepts',
      'Building your first dashboard',
      'Stage history and pass-through rates',
    ],
    related: ['kit', 'camunda', 'urgency'],
  },
  {
    id: 'supabase',
    slug: 'interview-calibration',
    title: 'Interview calibration agent',
    company: 'Supabase',
    contributor: 'Recruiting team',
    format: 'AI agent',
    preview: 'coach',
    summary: 'Compare three interview notes and spot which judgments need more evidence.',
    topics: ['interviews', 'team'],
    tags: ['AI', 'calibration', 'coach', 'bar raiser', 'scorecard', 'feedback quality'],
    challenge:
      'A strong recommendation can hide a gap in the interview notes. How can a panel tell which conclusions the conversation actually supports?',
    facts:
      'Supabase designed an agent to evaluate bar raiser interviews. You can apply the same idea by asking which parts of the interviewer’s notes support their recommendation.',
    source: agentGuide,
    capabilities: ['Custom agents', 'Feedback forms', 'Interview notes'],
    needs:
      'Choose one skill, a set of interview notes approved for coaching and a reviewer who knows the hiring criteria.',
    steps: [
      [
        'Define evidence for one competency',
        'With the panel, write down one observable behavior and one example that falls short of documenting it. Agree on the difference between missing evidence and poor performance.',
      ],
      [
        'Test the instruction',
        'Use one detailed note and one vague note. Ask for an exact supporting passage and a question for the interviewer. Discard findings that invent evidence.',
      ],
      [
        'Review with the interviewer',
        'Check the original notes together. Decide whether to clarify the feedback, improve a question or leave the record alone. Keep every hiring decision with the panel.',
      ],
    ],
    docs: ['Ashby Agents', 'Agent use cases', 'Feedback forms and interviews'],
    related: ['seon', 'accurx', 'attio'],
  },
  {
    id: 'legora',
    slug: 'scaling-hiring',
    title: 'Hiring workflows for hypergrowth',
    company: 'Legora',
    contributor: 'Talent acquisition leadership',
    format: 'Workflow',
    preview: 'blueprint',
    summary: 'Choose which parts of a hiring plan to keep when you open a role in a new market.',
    topics: ['scale', 'global', 'team'],
    tags: ['templates', 'permissions', 'hypergrowth', 'expansion', 'recops', 'onboarding'],
    challenge:
      'When teams copy old jobs to move quickly, the same role can acquire different stages in each market. How do you regain a usable baseline while hiring continues?',
    facts:
      'As Legora grew, teams set up similar jobs differently. That made hiring data hard to compare. The talent team started standardizing templates for roles it hires for often, including sales and engineering, and used access roles to manage who could see each job.',
    source: {
      name: 'How Legora rebuilt its hiring processes',
      url: 'https://www.ashbyhq.com/customers/legora',
      status: 'Customer story',
    },
    capabilities: ['Job templates', 'Interview plans', 'Access roles'],
    needs:
      'A current template inventory, an owner for each job family and someone who can confirm local requirements and permission changes.',
    steps: [
      [
        'Audit one recurring role',
        'Compare two recent openings. Mark the fields that must mean the same thing for reporting and the details that legitimately vary by market.',
      ],
      [
        'Test a shared baseline',
        'Pair a recruiter with a local hiring manager. Walk through a new opening using the shared plan. Record every exception and the owner who can approve it.',
      ],
      [
        'Check the handoff',
        'Ask a second team to repeat the process without help. Confirm access, compare stage definitions and assign a review date before extending the template.',
      ],
    ],
    docs: [
      'Job templates',
      'Creating and opening jobs',
      'Interview plans and scheduling',
      'Dashboards and filters',
    ],
    related: ['monday', 'camunda', 'kit'],
  },
  {
    id: 'kit',
    slug: 'flow-focus-friction',
    title: 'Flow, Focus, Friction',
    company: 'Kit',
    contributor: 'Senior recruiter',
    format: 'Dashboard',
    summary: 'Compare recruiting channels and check whether your interviewers can keep up.',
    topics: ['visibility', 'speed', 'scale'],
    tags: ['analytics', 'solo recruiter', 'sources', 'quality of hire', 'capacity'],
    challenge:
      'A solo recruiter can easily spend the whole review meeting reporting numbers. Which one deserves a change this week?',
    facts:
      'Kit’s recruiter built a shared dashboard in Ashby. By comparing hires and quality of hire across sources, the team could decide where to focus its recruiting time.',
    source: {
      name: 'Using Data to Influence as a Solo TA Leader',
      url: 'https://www.ashbyhq.com/ashby-one/2026/san-francisco/using-data-to-influence-as-a-solo-ta-leader',
      status: 'Customer interview',
    },
    capabilities: ['Dashboards', 'Time in stage', 'Source reporting'],
    needs:
      'Agreed dates and stage definitions, reliable source data and a regular review with someone who can change priorities.',
    steps: [
      [
        'Flow · Find a wait',
        'Look at days in stage and pass-through together. For one slow stage, check if the delay comes before scheduling or after the interview.',
      ],
      [
        'Focus · Check the return',
        'Compare hires with applicant volume by source for similar roles. Flag small samples before shifting sourcing time.',
      ],
      [
        'Friction · Remove one constraint',
        'Check interviewer load against target start dates. Try widening one panel and revisit wait time and interview quality at the next review.',
      ],
    ],
    docs: ['Job dashboard', 'Dashboards and filters', 'Report Builder'],
    related: ['lovable', 'urgency', 'camunda'],
  },
  {
    id: 'seon',
    slug: 'interviewer-coaching',
    title: 'Missed follow-up review',
    company: 'SEON',
    contributor: 'Recruiting team',
    format: 'AI agent',
    summary: 'Find missed opportunities to ask a more useful follow-up in interviews.',
    topics: ['interviews', 'team'],
    tags: ['AI', 'quality', 'agent', 'transcripts', 'consistency', 'risk'],
    challenge:
      'A question can sound reasonable in isolation but leave a competency unexplored. Where would a follow-up have helped?',
    facts:
      'SEON uses agents to review interview transcripts. They look for inconsistencies between interviewers, flag risky questions and spot moments when a follow-up could have uncovered more detail.',
    source: agentGuide,
    capabilities: ['Custom agents', 'Interview transcripts'],
    needs:
      'Approved transcript access, a common question guide and a trained reviewer. Use a private coaching setting.',
    steps: [
      [
        'Select one question',
        'Choose a question used across comparable interviews. Write down what a useful answer would cover.',
      ],
      [
        'Ask for a missed probe',
        'Request the exact exchange, the topic left open and a neutral follow-up. Allow “insufficient context” as an answer.',
      ],
      [
        'Verify the surrounding dialogue',
        'Check whether the interviewer returned to that topic later. Keep one anonymized coaching example only if the reviewer agrees.',
      ],
    ],
    docs: ['Ashby Agents', 'Agent use cases', 'Feedback forms and interviews'],
    related: ['supabase', 'accurx'],
  },
  {
    id: 'accurx',
    slug: 'panel-calibration',
    title: 'Panel calibration map',
    company: 'Accurx',
    contributor: 'Talent partner',
    format: 'Report',
    summary: 'Use differences in pass rates to start a conversation about the interview bar.',
    topics: ['interviews', 'visibility', 'team'],
    tags: ['analytics', 'bias', 'pass-through rates', 'interviewer consistency'],
    challenge:
      'Two panelists can interpret the same competency differently. How do you surface a difference without turning the review into a leaderboard?',
    facts:
      'A talent partner at Accurx compared pass rates on a values panel and used a gap to start a calibration discussion. The gap gave the panel a reason to revisit its expectations together.',
    source: accurx,
    capabilities: ['Interview feedback', 'Reporting'],
    needs:
      'Comparable interview assignments, a sufficient sample, restricted visibility and a facilitator who understands the rubric.',
    steps: [
      [
        'Hold the context steady',
        'Compare only the same stage and similar jobs. Show denominators and suppress small groups.',
      ],
      [
        'Check the mix',
        'Look for uneven assignment patterns, interviewer training rounds or differences in role level before interpreting a gap.',
      ],
      [
        'Calibrate privately',
        'Have each panelist mark up the same practice response. Agree on what earns each rating and review the rubric again after another cycle.',
      ],
    ],
    docs: [
      'Job dashboard',
      'Core dashboards',
      'Advanced reports',
      'Report Builder',
      'Feedback forms and interviews',
    ],
    related: ['supabase', 'seon', 'urgency'],
  },
  {
    id: 'attio',
    slug: 'outreach-signals',
    title: 'Outreach timing signals',
    company: 'Attio',
    contributor: 'Talent leadership',
    format: 'AI agent',
    summary: 'Turn context from recruiting conversations into a reason to revisit outreach.',
    topics: ['sourcing', 'scale'],
    tags: ['talent intelligence', 'outbound', 'AI', 'agent', 'recruiting workflow'],
    challenge:
      'An important change at an employer may surface in a conversation long before the next sourcing review. How can that signal reach the right recruiter responsibly?',
    facts:
      'Attio used Ashby as its recruiting system of record, alongside tools for recording calls and analyzing notes. When a conversation revealed a leadership change at a company the team was following, a recruiter reviewed whether to reach out.',
    source: london('Mapping Talent Intelligence', 'mapping-talent-intelligence'),
    capabilities: ['Custom agents', 'Sourcing and outreach'],
    needs:
      'Permission to use the source material, an approved target list and a recruiter responsible for verifying each signal.',
    steps: [
      [
        'Define a safe signal',
        'Start with public company developments. Exclude personal comments and sensitive information.',
      ],
      [
        'Create a review note',
        'Record the organization, public evidence, date and reason to check back. Discard unverified or stale information.',
      ],
      [
        'Decide whether to reach out',
        'Have a recruiter check relevance and contact preferences. Write any message from independently verified context.',
      ],
    ],
    docs: ['Ashby Agents', 'Agent use cases'],
    related: ['seon', 'kit'],
  },
  {
    id: 'camunda',
    slug: 'hiring-delay-investigation',
    title: 'Hiring delay investigation',
    company: 'Camunda',
    contributor: 'Talent operations',
    format: 'Playbook',
    summary: 'Trace slow hiring back to panel availability, stage order or decision ownership.',
    topics: ['speed', 'scale', 'team'],
    tags: ['scheduling', 'capacity', 'time to hire', 'recops', 'bottleneck'],
    challenge:
      'Time to hire rises in one department. Is scheduling slow, or is the team waiting for an unplanned decision?',
    facts:
      'Camunda investigated a slowdown in sales hiring. The team found capacity constraints and out-of-order stage moves, then traced a key delay to disagreement between a manager and an executive over the hiring profile.',
    source: london(
      'When Scheduling Data Leads Somewhere Unexpected',
      'when-scheduling-data-leads-somewhere-unexpected',
    ),
    capabilities: ['Scheduling', 'Interview plans', 'Stage reporting'],
    needs:
      'Stage timestamps, access to panel availability and a hiring manager willing to reconstruct a delayed decision.',
    steps: [
      [
        'Rebuild the timeline',
        'For a delayed role, separate the time spent booking, waiting for feedback and waiting for a decision. Check for skipped stages.',
      ],
      [
        'Test the apparent cause',
        'Compare calendar availability with the real panel roster. Ask the coordinator where the handoff stalled.',
      ],
      [
        'Clarify decision rights',
        'Invite everyone who can block a decision to intake. Agree on criteria and document who makes the final call.',
      ],
    ],
    docs: ['Scheduling metrics', 'Interview plans and scheduling', 'Stage history and pass-through rates'],
    related: ['urgency', 'lovable', 'legora'],
  },
  {
    id: 'monday',
    slug: 'change-champions',
    title: 'A three-group rollout plan',
    company: 'monday.com',
    contributor: 'Global talent operations',
    format: 'Workflow',
    summary: 'Give pilot teams, design partners and local champions a concrete role in adoption.',
    topics: ['team', 'global', 'scale'],
    tags: ['implementation', 'change management', 'training', 'onboarding', 'recops'],
    challenge:
      'A process that works for central operations may break on the first local hire. Who tests the assumptions and supports the change?',
    facts:
      'monday.com brought a trusted group into evaluation, involved local design partners in real hiring scenarios and equipped champions to support peers after launch.',
    source: london('Process Design with People at Its Heart', 'process-design-with-people-at-its-heart'),
    capabilities: ['Interview plans', 'Job templates', 'Team training'],
    needs:
      'Representative users, realistic test cases without applicant data and protected time for ongoing support.',
    steps: [
      [
        'Pilot the decision',
        'Choose a recruiter and manager trusted by peers. Have them document the hardest handoff and a clear pass condition.',
      ],
      [
        'Give design partners real work',
        'Ask local operators to open a sample job and walk through its interview plan. Capture exceptions and decide which ones block rollout.',
      ],
      [
        'Support champions',
        'Assign a local contact and escalation route. Brief champions before changes and bring recurring questions into training.',
      ],
    ],
    docs: ['Shared interview plans', 'Job templates', 'Interview plans and scheduling'],
    related: ['legora', 'camunda'],
  },
  {
    id: 'urgency',
    slug: 'stalled-stage-report',
    title: 'Stalled stage report',
    company: 'Accurx',
    contributor: 'Talent partner',
    format: 'Report',
    summary: 'Bring overdue feedback and withdrawals into the same hiring manager discussion.',
    topics: ['speed', 'visibility', 'team'],
    tags: ['analytics', 'urgency', 'scorecard SLA', 'executive reporting'],
    challenge:
      '“We need feedback sooner” is easy to defer. Which wait is costing the team an opportunity to act?',
    facts:
      'Accurx brought time in stage, scorecard deadlines and withdrawals to leadership when a stage stalled. The team also gave its people executive direct access to filter hiring reports.',
    source: accurx,
    capabilities: ['Time in stage', 'Feedback forms', 'Dashboards'],
    needs: 'Reliable stage dates, agreed feedback deadlines and a clear definition of voluntary withdrawal.',
    steps: [
      [
        'Set a comparison',
        'Select one role and one stage. Compare waiting time with a completed cohort for the same job family.',
      ],
      [
        'Add context',
        'Review overdue scorecards and withdrawal timing side by side. Read the reasons before drawing any causal conclusion.',
      ],
      [
        'Ask for one commitment',
        'Agree on a backup reviewer or protected debrief time. Name an owner and check the same measures next week.',
      ],
    ],
    docs: ['Advanced reports', 'Job dashboard', 'Report Builder', 'Dashboards and filters'],
    related: ['camunda', 'kit', 'accurx'],
  },
]
export const byId = (id: string) => library.find((item) => item.id === id)!
export const collections = [
  {
    slug: 'hypergrowth',
    title: 'Recruiting operations for hypergrowth',
    summary: 'As more teams open roles, find where your original process is starting to break.',
    intro:
      'Start with the jobs you hire for most. Make the shared steps explicit, give local teams a chance to test them and watch what happens when volume picks up.',
    items: [
      ['legora', 'Agree on the parts of a job that need to stay comparable across teams.'],
      ['monday', 'Put the revised plan in the hands of local partners before a wider rollout.'],
      ['camunda', 'Find out who owns each handoff when a new team slows down.'],
      ['kit', 'Use one weekly review to decide what to change next.'],
    ],
  },
  {
    slug: 'interview-quality',
    title: 'A more consistent interview panel',
    summary: 'Bring interviewers together around what counts as evidence for a hiring decision.',
    intro:
      'Review how the panel applies its rubric before changing the interview itself. Work from aggregate patterns back to a specific exchange.',
    items: [
      ['accurx', 'Look for variation that warrants a private discussion.'],
      ['supabase', 'Try reviewing the evidence behind a written recommendation.'],
      ['seon', 'Improve the follow-up question for the next interview.'],
    ],
  },
  {
    slug: 'hiring-delays',
    title: 'Where hiring slows down',
    summary: 'Decide whether to change a stage, add capacity or bring a decision-maker in sooner.',
    intro:
      'Follow a delay from the funnel to the person who can resolve it. Start with a comparable set of roles, then test one explanation at a time.',
    items: [
      ['lovable', 'Find the stage losing a large share of candidates.'],
      ['camunda', 'Check the timing and handoffs behind that signal.'],
      ['urgency', 'Give the hiring manager evidence for a specific change.'],
    ],
  },
]
