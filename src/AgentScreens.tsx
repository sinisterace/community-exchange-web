import brief from './screens/agent-brief.jpg'
import { agentCases } from './studySteps'
import assistant from './screens/assistant.webp'
import personal from './screens/my-agents.webp'
import manual from './screens/describe-agent.webp'
import review from './screens/review-agent.webp'
import triggers from './screens/agent-triggers.webp'
import chat from './screens/use-agent.webp'
import { instructions, samples } from './examples'
import type { AgentStep } from './tourSteps'
export type AgentScene = AgentStep['id'] | 'describe' | 'generate'
export type Profile = 'seon' | 'attio' | 'supabase'
const profiles = {
  ...agentCases,
  supabase: {
    name: 'Interview calibration',
    description: 'Check bar raiser feedback for evidence and suggest a follow-up.',
    prompt: instructions,
    request: 'Check this feedback for evidence of resolving conflict.',
    note: '“' + samples[1].note + '”',
  },
}
import { ArrowRight } from './Icons'

export const agentScreens = [assistant, personal, manual, review, triggers, chat]
export const agentTargets: Record<AgentScene, [number, number, number, number]> = {
  describe: [475, 175, 648, 144],
  generate: [1002, 435, 145, 34],
  agents: [10, 467, 161, 28],
  personal: [1167, 54, 124, 30],
  manual: [848, 423, 142, 56],
  name: [488, 144, 589, 36],
  instructions: [488, 330, 589, 74],
  continue: [994, 455, 102, 34],
  create: [1061, 425, 126, 38],
  use: [276, 359, 118, 50],
  select: [269, 258, 349, 46],
  send: [1005, 344, 45, 46],
}

function Assistant({ compact = false }: { compact?: boolean }) {
  return (
    <div className={'agent-assistant' + (compact ? ' condensed' : '')}>
      <img width={1300} src={assistant} alt="" />
      <div className="agent-sidebar-base">
        <img width={1300} src={assistant} alt="" />
      </div>
      {compact && (
        <div className="assistant-composer">
          <img width={1080} src={assistant} alt="" />
        </div>
      )}
    </div>
  )
}
function Review({ id, profile }: { id: AgentScene; profile: Profile }) {
  const content = profiles[profile]
  const filled = id === 'continue'
  return (
    <div className="agent-review">
      <img width={980} src={review} alt="" />
      {id !== 'name' && (
        <>
          <span className="agent-name">{content.name}</span>
          <span className="agent-description">{content.description}</span>
        </>
      )}
      {filled && (
        <>
          <div className="agent-prompt">{content.prompt}</div>
          <div className="agent-next">
            Continue <ArrowRight size={15} />
          </div>
        </>
      )}
    </div>
  )
}

export function AgentProduct({
  id,
  compact,
  profile,
}: {
  id: AgentScene
  compact: boolean
  profile: Profile
}) {
  const content = profiles[profile]
  const compose = ['use', 'select', 'send'].includes(id)
  return (
    <>
      <Assistant compact={compact} />
      {!compose && id !== 'agents' && (
        <div className="personal-list">
          <img src={personal} width={1120} alt="" />
        </div>
      )}
      {!compose && id !== 'agents' && id !== 'personal' && (
        <div className="agent-backdrop">
          {id === 'describe' || id === 'generate' ? (
            <>
              <img className="agent-manual" src={brief} width={1080} alt="" />
              {id === 'generate' && (
                <>
                  <div className="signal-brief">{agentCases.attio.brief}</div>
                  <div className="signal-generate">
                    Generate draft <ArrowRight size={15} />
                  </div>
                </>
              )}
            </>
          ) : id === 'manual' ? (
            <img className="agent-manual" src={manual} alt="" width={1080} />
          ) : id === 'create' ? (
            <img className="agent-trigger" src={triggers} width={1180} alt="" />
          ) : (
            <Review id={id} profile={profile} />
          )}
        </div>
      )}
      {compose && (
        <div className="agent-chat">
          <img src={chat} width={900} alt="" />
          {id === 'select' && (
            <div className="agent-pick">
              <small>My Agents</small>
              <div>{content.name}</div>
            </div>
          )}
          {id === 'send' && (
            <div className="agent-message">
              <b>@{content.name}　×</b>
              <p>{content.request}</p>
              <p>{content.note}</p>
              <span>
                <ArrowRight size={21} />
              </span>
            </div>
          )}
        </div>
      )}
    </>
  )
}
