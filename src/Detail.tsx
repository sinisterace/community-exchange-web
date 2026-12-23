import { pageLink, hosted } from './routes'
import { useEffect, useRef, useState } from 'react'
import { tourFor } from './tourSteps'
import { Tour } from './Tour'
import { Practice } from './Practice'
import { CursorClick, ArrowLeft, Download, ArrowUpRight, Check, Link2, Share2, X } from './Icons'
import { byId, docURL, type Resource } from './library'
import { makeGuide } from './guide'
import { track } from './store'
import { Card, Company, Save, Type } from './Cards'
import { PreviewPanel } from './Previews'

function Share({ r }: { r: Resource }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const [status, setStatus] = useState('')
  const destination =
    globalThis.document?.querySelector<HTMLLinkElement>('link[rel=canonical]')?.href ??
    (hosted ? globalThis.location?.origin ?? '' : globalThis.location?.href.split('#')[0] ?? '') + pageLink('solution/' + r.slug)
  async function copy() {
    try {
      await navigator.clipboard.writeText(destination)
      setStatus('Copied')
      track('share', r.id, 'solution')
    } catch {
      field.current?.select()
      setStatus('Use your device’s copy command to copy the selected link.')
    }
  }
  return (
    <>
      <button
        className="button"
        onClick={() => {
          setStatus('')
          dialog.current?.showModal()
        }}
      >
        <Share2 size={16} /> Share
      </button>
      <dialog
        ref={dialog}
        aria-label="Share guide"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <div className="dialog-body">
          <div className="between">
            <h2>Share guide</h2>
            <button className="icon-button" aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          <p>
            {r.title} · {r.company}
          </p>
          <input
            readOnly
            ref={field}
            value={destination}
            aria-label="Link"
            onFocus={(e) => e.target.select()}
          />
          <button className="button primary" onClick={copy}>
            {status === 'Copied' ? <Check /> : <Link2 />}Copy link
          </button>
          <span role="status" className="small">
            {status}
          </span>
        </div>
      </dialog>
    </>
  )
}
export function Detail({ r }: { r: Resource }) {
  const tour = tourFor(r.id)
  const [finished, setFinished] = useState(false)
  useEffect(() => {
    track('view', r.id)
  }, [r.id])
  return (
    <div className={'wrap page' + (tour ? ' with-tour' : '')}>
      <a href={pageLink('guides')} className="back">
        <ArrowLeft /> All guides
      </a>
      <div className="detail-heading">
        <div className="meta">
          <Company r={r} />
          <span className="dot" />
          <Type format={r.format} />
        </div>
        <div className="between">
          <h1>{r.title}</h1>
          <div className="actions">
            <Save r={r} label />
            <Share r={r} />
          </div>
        </div>
        <p className="lede">{tour ? tour.intro : r.challenge}</p>
      </div>
      {tour && (
        <section className="inline-product">
          <div className="inline-label between">
            <h2>
              <CursorClick size={19} />
              Interactive walkthrough
            </h2>
            <a className="text-link open-tour" href={pageLink(tour.path)}>
              Full walkthrough <ArrowUpRight size={16} />
            </a>
          </div>
          <Tour tour={tour} variant="guide" onDone={setFinished} />
        </section>
      )}
      <div className="detail-layout">
        <div className="reading">
          <section id="process" tabIndex={-1}>
            <h2>Inside {r.company}’s process</h2>
            <p>{r.facts}</p>
          </section>
          {!finished && (r.preview ? <PreviewPanel r={r} /> : <Practice r={r} />)}
          <section>
            <div className="between guide-head" id="adapt" tabIndex={-1}>
              <h2>Adapt it for your team</h2>
              <a
                className="button"
                download={r.slug + '-guide.txt'}
                href={
                  hosted
                    ? import.meta.env.BASE_URL + 'guides/' + r.slug + '.txt'
                    : 'data:text/plain;charset=utf-8,' + encodeURIComponent(makeGuide(r))
                }
                onClick={() => track('guide', r.id)}
              >
                <Download />
                Download guide
              </a>
            </div>

            <div className="prereqs">
              <b>Before you start</b>
              <p>{r.needs}</p>
            </div>
            <ol className="steps">
              {r.steps.map(([heading, body]) => (
                <li key={heading}>
                  <h3>{heading}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <aside className="sources">
          {r.source.status !== 'Product guide' && (
            <section>
              <h3>More from {r.company}</h3>
              <a target="_blank" rel="noreferrer" onClick={() => track('source', r.id)} href={r.source.url}>
                {r.source.name}
                <ArrowUpRight />
              </a>
            </section>
          )}
          <section>
            <h3>Ashby features</h3>
            <ul>
              {r.capabilities.map((cap) => (
                <li key={cap}>{cap}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Ashby documentation</h3>
            {r.docs.map((key) => (
              <a target="_blank" rel="noreferrer" key={key} href={docURL(key)}>
                {key}
                <ArrowUpRight />
              </a>
            ))}
          </section>
        </aside>
      </div>
      <section className="related">
        <h2>Related guides</h2>
        <div className="cards">
          {r.related.map((id) => (
            <Card r={byId(id)} key={id} />
          ))}
        </div>
      </section>
    </div>
  )
}
