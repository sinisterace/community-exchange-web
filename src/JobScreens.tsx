import jobs from './screens/jobs.webp'
import wizard from './screens/job-details.webp'
import plan from './screens/interview-plan.webp'
import draft from './screens/job-draft.webp'
import choice from './screens/template-choice.png'
import type { JobStep } from './jobSteps'
import { ArrowRight, Check, Users } from './Icons'
import './JobScreens.css'

export const jobScreens = [jobs, wizard, plan, draft, choice]
type JobId = JobStep['id']
export const jobTargets: Record<JobId, [number, number, number, number]> = {
  newJob: [1142, 26, 82, 28],
  pickTemplate: [632, 90, 405, 35],
  frontend: [641, 179, 166, 27],
  jobLocation: [632, 304, 405, 35],
  singapore: [635, 371, 228, 37],
  jobInfo: [945, 476, 92, 32],
  plan: [493, 151, 566, 161],
  planNext: [968, 488, 92, 34],
  owners: [968, 488, 92, 34],
  draft: [968, 488, 92, 34],
}

function Continue() {
  return (
    <span className="job-continue">
      Continue <ArrowRight size={14} />
    </span>
  )
}

function JobFields({ id }: { id: JobId }) {
  const filled = id !== 'pickTemplate' && id !== 'frontend'
  return (
    <div className="job-fields">
      <img src={wizard} width={850} alt="" />
      <div className="job-brand">
        <span>Company careers</span>
      </div>
      <div className="job-checkbox" />
      {id === 'frontend' && (
        <div className="template-menu">
          <img src={choice} alt="" width={520} />
        </div>
      )}
      {filled && (
        <>
          <span className="job-value template-value">Frontend Engineer</span>
          <span className="job-value title-value">Frontend Engineer</span>
          <span className="job-value team-value">Engineering</span>
        </>
      )}
      {id === 'singapore' && (
        <div className="location-menu">
          <span>Search…</span>
          <b>Singapore</b>
          <div>San Francisco</div>
        </div>
      )}
      {id === 'jobInfo' && (
        <>
          <span className="job-value location-value">Singapore</span>
          <Continue />
        </>
      )}
    </div>
  )
}

function JobPlan({ id }: { id: JobId }) {
  const roles = id === 'owners'
  return (
    <div className="job-plan">
      <img src={id === 'draft' ? draft : plan} width={id === 'draft' ? 860 : 858} alt="" />
      {id === 'planNext' && (
        <>
          <div className="selected-plan">
            <Check size={18} />
          </div>
          <Continue />
        </>
      )}
      {roles && (
        <>
          <div className="job-owner-progress">
            <div>
              <Check size={14} />
              Interview Plan
            </div>
            <strong>
              <em>3</em>Hiring Team
            </strong>
            <div>
              <em>4</em>Next Steps
            </div>
          </div>
          <div className="job-owners">
            <b>
              <Users size={18} />
              Hiring Team
            </b>
            <div>
              <span>Engineering lead</span>Hiring Manager
            </div>
            <div>
              <span>Singapore recruiting</span>Recruiter
            </div>
          </div>
          <Continue />
        </>
      )}
      {id === 'draft' && (
        <div className="job-result">
          <h3>
            Frontend Engineer <span>Draft</span>
          </h3>
          <p>Engineering Interview Plan</p>
          <div>
            <span>Engineering</span>
            <span>Singapore</span>
          </div>
          <small>Hiring Manager　·　Recruiter</small>
        </div>
      )}
    </div>
  )
}
export function JobProduct({ id }: { id: JobId }) {
  return (
    <>
      <img src={jobs} width={1300} alt="" />
      {id !== 'newJob' && (
        <div className="job-backdrop">
          {['plan', 'planNext', 'owners', 'draft'].includes(id) ? <JobPlan id={id} /> : <JobFields id={id} />}
        </div>
      )}
    </>
  )
}
