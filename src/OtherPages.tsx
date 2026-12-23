import { pageLink } from './routes'
import { useState } from 'react'
import { ArrowLeft, ArrowRight, Check, FilePenLine, Plus, Trash2 } from './Icons'
import { byId, library, collections, topics } from './library'
import { productTours } from './tourSteps'
import { clearEvents, drafts, events, removeDraft, saveDraft, type Draft } from './store'
import { summarize } from './logic'
import { CategoryIcon } from './CategoryIcon'
import { Card } from './Cards'

export function Collections({ slug }: { slug?: string }) {
  const current = collections.find((c) => c.slug === slug)
  if (current)
    return (
      <div className="wrap page narrow">
        <a href={pageLink('collections')} className="back">
          <ArrowLeft /> All collections
        </a>
        <h1>{current.title}</h1>
        <p className="lede">{current.intro}</p>
        <ol className="pathway">
          {current.items.map(([id, why], i) => (
            <li key={id}>
              <div>
                <span className="step-num">0{i + 1}</span>
                <p>{why}</p>
              </div>
              <Card heading="h2" r={byId(id)} />
            </li>
          ))}
        </ol>
      </div>
    )
  return (
    <div className="wrap page">
      <h1>Collections</h1>
      <p className="lede">Pick a hiring challenge to see how different teams tackled it.</p>
      <div className="cards">
        {collections.map((c) => (
          <article className="card collection" key={c.slug}>
            <div className="card-body">
              <CategoryIcon
                group={
                  c.slug === 'interview-quality' ? 'quality' : c.slug === 'hypergrowth' ? 'growth' : 'speed'
                }
              />
              <span className="small">{c.items.length} guides</span>
              <h2 className="card-title">
                <a href={pageLink('collections/' + c.slug)}>{c.title}</a>
              </h2>
              <p>{c.summary}</p>
              <span className="text-link">
                Explore collection <ArrowRight size={16} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}

const blank: Draft = {
  id: '',
  alias: '',
  company: '',
  title: '',
  problem: '',
  built: '',
  tools: '',
  link: '',
  notes: '',
  permission: 'Unsure',
}
export function Contribute() {
  const [form, setForm] = useState(blank)
  const [message, notify] = useState('')
  const [removing, remove] = useState('')
  function patch(field: keyof Draft) {
    return {
      value: form[field],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        notify('')
        setForm({ ...form, [field]: e.target.value })
      },
    }
  }
  function load(d: Draft) {
    setForm(d)
    notify('')
    remove('')
    document.getElementById('draft-title')?.focus()
  }
  return (
    <div className="wrap page contribute">
      <h1>Write a guide</h1>
      <p className="lede">Describe a recruiting problem you solved so another team can try your approach.</p>
      <div className="detail-layout">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            const next = { ...form, id: form.id || Date.now().toString() }
            saveDraft(next)
            setForm(next)
            notify('Draft saved in this browser.')
          }}
        >
          <h2>{form.id ? 'Edit draft' : 'New draft'}</h2>
          <p className="small">Use team names and leave out candidate details.</p>
          <label>
            Guide title
            <input id="draft-title" {...patch('title')} required maxLength={130} pattern=".*\S.*" />
          </label>
          <div className="paired">
            <label>
              Team
              <input {...patch('alias')} maxLength={80} />
            </label>
            <label>
              Company
              <input {...patch('company')} maxLength={80} />
            </label>
          </div>
          <label>
            What problem were you trying to solve?
            <textarea {...patch('problem')} maxLength={2000} />
          </label>
          <label>
            What did you build?
            <textarea {...patch('built')} maxLength={2500} />
          </label>
          <label>
            Ashby capabilities used
            <input {...patch('tools')} maxLength={250} />
          </label>
          <label>
            Link to a source or redacted screenshot
            <input
              type="url"
              pattern="https?://.+"
              placeholder="https://"
              {...patch('link')}
              maxLength={1500}
            />
          </label>
          <label>
            Implementation notes
            <textarea {...patch('notes')} maxLength={2500} />
          </label>
          <label>
            Do you have permission to share this material?
            <select {...patch('permission')}>
              <option>Unsure</option>
              <option>Yes</option>
              <option>No</option>
            </select>
          </label>
          <div className="actions">
            <button type="submit" className="button primary">
              <FilePenLine /> Save draft
            </button>
            <span className="small" role="status">
              {message}
            </span>
          </div>
        </form>
        <aside>
          <section className="drafts">
            <div className="between">
              <h3>Your drafts</h3>
              <button className="text-link" onClick={() => load(blank)}>
                <Plus size={15} /> New
              </button>
            </div>
            {!drafts().length && <p className="small">Saved drafts will appear here.</p>}
            {drafts().map((d) => (
              <div key={d.id} className="draft">
                <div className="between">
                  <button className="text-link" onClick={() => load(d)}>
                    {d.title}
                  </button>
                  <button
                    className="icon-button"
                    aria-label={'Delete ' + d.title}
                    onClick={() => remove(d.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                {removing === d.id && (
                  <div className="actions">
                    <button
                      className="button"
                      onClick={() => {
                        removeDraft(d.id)
                        remove('')
                        if (form.id === d.id) load(blank)
                      }}
                    >
                      Delete draft
                    </button>
                    <button className="text-link" onClick={() => remove('')}>
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))}
          </section>
        </aside>
      </div>
    </div>
  )
}

export function Insights() {
  const log = events()
  const [confirm, setConfirm] = useState(false)
  const items = library.map((r) => ({ r, ...summarize(log, r) })).sort((a, b) => b.views - a.views)
  return (
    <div className="wrap page insights">
      <h1>My activity</h1>
      <p className="lede">Guides and walkthroughs you’ve explored on this device.</p>
      <div className="metrics">
        {[
          ['view', 'Guide views'],
          ['search', 'Searches'],
          ['filter', 'Filters applied'],
          ['draft', 'Drafts created'],
        ].map(([key, label]) => (
          <div key={key}>
            <span>{label}</span>
            <strong>{log.filter((e) => e.event === key).length}</strong>
          </div>
        ))}
      </div>
      <h2>Guide activity</h2>
      <div className="table-wrap" role="region" aria-label="Activity table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              {[
                'Guide',
                'Views',
                'Starts',
                'Completions',
                'Saves',
                'Downloads',
                'Links copied',
                'References opened',
              ].map((key) => (
                <th key={key}>{key}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.r.id}>
                <th scope="row">
                  <a href={pageLink('solution/' + i.r.slug)}>{i.r.title}</a>
                </th>
                <td>{i.views}</td>
                <td>{i.started}</td>
                <td>{i.completed}</td>
                <td>{i.saved}</td>
                <td>{i.guides}</td>
                <td>{i.shared}</td>
                <td>{i.sources}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>Product walkthroughs</h2>
      {productTours.map((t) => (
        <p key={t.id}>
          <a className="text-link" href={pageLink(t.path)}>
            {library.find((r) => r.id === t.id)?.company} · {t.mobileGoal}
          </a>
          {log.filter((e) => e.id === t.id && e.event === 'tour-start').length} started ·{' '}
          {log.filter((e) => e.id === t.id && e.event === 'tour-complete').length} finished
        </p>
      ))}
      <h2>Views by hiring need</h2>
      {Object.entries(topics).map(([key, value]) => {
        const views = items.filter((i) => i.r.topics.some((t) => t === key)).reduce((s, i) => s + i.views, 0)
        return (
          <div className="topic-meter" key={key}>
            <span>{value}</span>
            <span className="bar">
              <i
                style={{
                  width: (100 * views) / Math.max(1, log.filter((e) => e.event === 'view').length) + '%',
                }}
              />
            </span>
            <b>{views}</b>
          </div>
        )
      })}
      <div className="insight">
        <b>Unmatched searches</b>
        <p>
          {log.filter((e) => e.event === 'search' && e.value === 'empty').length} of{' '}
          {log.filter((e) => e.event === 'search').length} searches returned no matches.
        </p>
      </div>
      <div className="actions">
        {confirm ? (
          <>
            <button
              className="button"
              onClick={() => {
                clearEvents()
                setConfirm(false)
              }}
            >
              <Check /> Confirm and clear
            </button>
            <button className="text-link" onClick={() => setConfirm(false)}>
              Cancel
            </button>
          </>
        ) : (
          <button className="button" disabled={!log.length} onClick={() => setConfirm(true)}>
            Clear activity
          </button>
        )}
        <span className="small">Saved items and drafts stay intact.</span>
      </div>
    </div>
  )
}
