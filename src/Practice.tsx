import { useRef, useState } from 'react'
import { ArrowRight, Restart } from './Icons'
import { cases } from './practiceCases'
import type { Resource } from './library'
import { track } from './store'

export function Practice({ r }: { r: Resource }) {
  const exercise = cases[r.id]
  const [step, setStep] = useState(0)
  const seen = useRef(new Set<number>())
  if (!exercise) return null
  function show(i: number) {
    if (!seen.current.size) track('start', r.id)
    if (i === 2 && !seen.current.has(2)) track('complete', r.id)
    seen.current.add(i)
    setStep(i)
  }
  return (
    <section className="interactive practice">
      <div className="between try-heading">
        <h2>Practice scenario</h2>
      </div>
      <div className="demo">
        <h3>{exercise.scene}</h3>
        <div className="practice-path">
          {r.steps.map(([title], i) => (
            <button key={i} aria-pressed={i === step} onClick={() => show(i)}>
              <span>{i + 1}</span>
              {title}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <p>{exercise.clues[step]}</p>
          {step === 2 && (
            <div className="insight">
              <b>What to try next</b>
              <p>{exercise.check}</p>
            </div>
          )}
        </div>
        <button className="text-link" onClick={() => show((step + 1) % 3)}>
          {step === 2 ? (
            <>
              <Restart size={16} />
              Restart exercise
            </>
          ) : (
            <>
              Next step
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </section>
  )
}
