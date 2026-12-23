// The tour starts with an active template. The location and owners are examples.
export const jobSteps = [
  {
    id: 'newJob',
    title: 'Create a job',
    hint: 'On the Jobs page, click Create Job. You’ll set up a recurring engineering role for a new market.',
    label: 'Create Job',
    doc: 'Creating and opening jobs',
  },
  {
    id: 'pickTemplate',
    title: 'Start from a template',
    hint: 'Open Templates. A shared starting point keeps teams from copying an old job with outdated settings.',
    label: 'Open Templates',
    doc: 'Job templates',
  },
  {
    id: 'frontend',
    title: 'Choose Frontend Engineer',
    hint: 'Select the Frontend Engineer template. It fills in the job title and team, leaving the location open.',
    label: 'Frontend Engineer',
    doc: 'Job templates',
  },
  {
    id: 'jobLocation',
    title: 'Set the local office',
    hint: 'Open Location on this job. A change here leaves the shared template available for other markets.',
    label: 'Choose a location',
    doc: 'Creating and opening jobs',
  },
  {
    id: 'singapore',
    title: 'Select Singapore',
    hint: 'Choose Singapore for this opening. Keep the Engineering team and job title consistent across offices.',
    label: 'Singapore',
    doc: 'Creating and opening jobs',
  },
  {
    id: 'jobInfo',
    title: 'Check the job details',
    hint: 'Confirm the title, Engineering team and Singapore location. Click Continue to review the interview stages.',
    label: 'Continue to interview plan',
    doc: 'Creating and opening jobs',
  },
  {
    id: 'plan',
    title: 'Use the shared engineering plan',
    hint: 'Choose Engineering Interview Plan. Its technical stages give teams a common way to compare how candidates progress.',
    label: 'Engineering Interview Plan',
    doc: 'Creating and opening jobs',
  },
  {
    id: 'planNext',
    title: 'Confirm the interview stages',
    hint: 'Check that the technical quiz comes before the onsite. Click Continue to review the hiring team.',
    label: 'Continue to hiring team',
    doc: 'Creating and opening jobs',
  },
  {
    id: 'owners',
    title: 'Check the hiring team',
    hint: 'Check the hiring manager and recruiter roles, then select Continue.',
    label: 'Continue to next steps',
    doc: 'Creating and opening jobs',
  },
  {
    id: 'draft',
    title: 'Review the draft',
    hint: 'Click Go to Job. Leave the job in draft until the local team has checked the posting and interview logistics.',
    label: 'Go to Job',
    doc: 'Creating and opening jobs',
  },
] as const
export type JobStep = (typeof jobSteps)[number]
