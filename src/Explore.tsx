import { pageLink, guideLink } from './routes'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Expand,
  Search,
  SlidersHorizontal,
  X,
  Bookmark,
} from './Icons'
import { byId, industries, formats, topics } from './library'
import { Card, Company } from './Cards'
import { Industry } from './Industry'
import { Tour } from './Tour'
import type { Resource } from './library'
import { productTours, tourFor, needs } from './tourSteps'
import { getSaved, track } from './store'
import { findResources } from './logic'
import { featuredTeams, choices, actionFor, introduction, type TourId } from './catalog'
import { Preview } from './Preview'
import type { FocusEvent, MouseEvent } from 'react'

const companies = featuredTeams.map(byId)
function Showcase({
  selected,
  close,
  onStep,
}: {
  selected: TourId
  close?: () => void
  onStep?: (id: TourId, step: number) => void
}) {
  const [visited, remember] = useState<TourId[]>([selected])
  useEffect(() => {
    remember((prev) => (prev.includes(selected) ? prev : [...prev, selected]))
  }, [selected])
  return (
    <div className="tour-stage" id="walkthroughs">
      {productTours
        .filter((t) => visited.includes(t.id) || selected === t.id)
        .map((t) => {
          const item = byId(t.id)
          return (
            <section
              className="home-panel"
              key={t.id}
              id={'demo-' + t.id}
              aria-label={item.company + ' · ' + t.goal}
              hidden={selected !== t.id}
            >
              {close ? (
                <header className="reader-head">
                  <div className="reader-nav">
                    <Company r={item} />
                    <a href={guideLink(item.slug, 'process')}>
                      Read guide <ArrowUpRight size={15} />
                    </a>
                    <a
                      className="full-link"
                      href={pageLink(t.path)}
                      aria-label="Full page walkthrough"
                      title="Open full walkthrough"
                    >
                      Full page <Expand size={15} />
                    </a>
                    <button
                      className="icon-button reader-close"
                      aria-label="Close walkthrough"
                      onClick={close}
                    >
                      <X size={20} />
                    </button>
                  </div>
                  <h2>{t.topic}</h2>
                </header>
              ) : (
                <div className="between stage-heading">
                  <h2>
                    <a href={guideLink(item.slug, 'process')} title="Read the guide">
                      {titles[t.id]}
                    </a>
                  </h2>
                  <a
                    className="full-link"
                    href={pageLink(t.path)}
                    aria-label={'Full walkthrough for ' + item.company + ': ' + item.title}
                  >
                    Full walkthrough
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              )}
              <p>{choices[t.id].caption}</p>
              <Tour tour={t} variant="home" onExit={close} onStep={(step) => onStep?.(t.id, step)} />
            </section>
          )
        })}
    </div>
  )
}
const titles: Record<TourId, string> = {
  lovable: 'Lovable’s hiring funnel',
  camunda: 'Scheduling at Camunda',
  urgency: 'Feedback delays at Accurx',
  supabase: 'Supabase’s interview agent',
  seon: 'Interview coaching at SEON',
  accurx: 'Panel ratings at Accurx',
  legora: 'Global hiring at Legora',
  monday: 'Rolling out Ashby at monday.com',
  attio: 'Outreach signals at Attio',
  kit: 'Sourcing priorities at Kit',
}
const wordmarks = import.meta.glob<string>('./brands/*-full.*', {
  eager: true,
  query: '?url',
  import: 'default',
})
type LogoProps = {
  preview: TourId
  show: (id: TourId, delay?: number) => void
  cancel: () => void
  launch: (e: MouseEvent<HTMLAnchorElement>, id: TourId) => void
  progress: Partial<Record<TourId, number>>
}

function TeamLogos({ preview, show, cancel, launch, progress }: LogoProps) {
  // Let a swipe take over the moving strip at its current position. Taps still
  // launch directly, and a visitor who never swipes keeps the automatic motion.
  const touchStart = useRef({ x: 0, y: 0 })
  function focus(e: FocusEvent<HTMLAnchorElement>, id: TourId) {
    show(id)
    if (e.currentTarget.matches(':focus-visible')) {
      e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
    }
  }
  return (
    <nav
      className="brand-window"
      aria-label="Customer walkthroughs"
      onTouchStart={(e) => {
        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }}
      onTouchMove={(e) => {
        const strip = e.currentTarget
        if (strip.dataset.manual || e.touches.length !== 1) return
        const { clientX, clientY } = e.touches[0]
        if (Math.abs(clientX - touchStart.current.x) < Math.max(6, Math.abs(clientY - touchStart.current.y)))
          return
        const transform = getComputedStyle(strip.firstElementChild!).transform
        if (transform === 'none') return
        strip.dataset.manual = 'true'
        strip.scrollLeft = -new DOMMatrixReadOnly(transform).m41
      }}
    >
      <div className="brand-rail">
        {featuredTeams.map((id) => {
          const tour = tourFor(id)!
          const item = byId(id)
          const action = actionFor(progress[id] ?? 0, tour.steps.length)
          const img = wordmarks['./brands/' + id + '-full.' + (id === 'monday' ? 'png' : 'svg')]
          return (
            <a
              key={id}
              className="brand-link"
              data-company={id}
              data-active={preview === id || (id === 'accurx' && preview === 'urgency') || undefined}
              href={pageLink(tour.path)}
              aria-haspopup="dialog"
              aria-label={
                item.company +
                ' · ' +
                industries[item.company].label +
                ' — ' +
                action +
                ' ' +
                tour.topic +
                ' walkthrough'
              }
              onPointerEnter={(e) => {
                if (e.pointerType !== 'touch') show(id, 105)
              }}
              onPointerLeave={cancel}
              onFocus={(e) => focus(e, id)}
              onClick={(e) => launch(e, id)}
              onKeyDown={(e) => {
                if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return
                e.preventDefault()
                const i = featuredTeams.indexOf(id),
                  n = featuredTeams.length
                const next =
                  e.key === 'Home'
                    ? 0
                    : e.key === 'End'
                      ? n - 1
                      : (i + (e.key === 'ArrowRight' ? 1 : n - 1)) % n
                const links = e.currentTarget.parentElement!.querySelectorAll('a')
                links[next].focus({ preventScroll: true })
              }}
            >
              <span className="brand-mark">
                <img draggable="false" alt={item.company} className={'wordmark mark-' + id} src={img} />
              </span>
              {/* Repeat only the image. Both visible positions belong to the same keyboard link. */}
              <span className="brand-mark brand-echo" aria-hidden="true">
                <img draggable="false" alt="" className={'wordmark mark-' + id} src={img} />
              </span>
            </a>
          )
        })}
      </div>
    </nav>
  )
}

// Each entry is also a normal walkthrough link, usable without JS and in new tabs.
export function Explore() {
  const [selected, select] = useState<TourId | null>(null)
  const [progress, record] = useState<Partial<Record<TourId, number>>>({})
  const reader = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLAnchorElement | null>(null)
  const [preview, setPreview] = useState<TourId>('lovable')
  const pending = useRef<number | undefined>(undefined)
  const [last, setLast] = useState<TourId | null>(null)
  function cancelPreview() {
    window.clearTimeout(pending.current)
  }
  function showPreview(id: TourId, delay = 0) {
    cancelPreview()
    if (!delay) setPreview(id)
    else pending.current = window.setTimeout(() => setPreview(id), delay)
  }
  function open(e: MouseEvent<HTMLAnchorElement>, id: TourId) {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !reader.current?.showModal) return
    e.preventDefault()
    showPreview(id)
    opener.current = e.currentTarget
    history.pushState({ ...history.state, exchangePlayer: id }, '')
    readState()
  }
  function readState() {
    const active = tourFor(history.state?.exchangePlayer)?.id ?? null
    select(active)
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (e.key === 'Escape' && !reader.current?.open) showPreview('lovable')
      if (e.key === '/' && !e.altKey && !e.metaKey && !e.ctrlKey && !document.querySelector('dialog[open]')) {
        e.preventDefault()
        location.href = pageLink('guides')
      }
    }
    readState()
    window.addEventListener('popstate', readState)
    window.addEventListener('keydown', shortcut)
    return () => {
      window.removeEventListener('keydown', shortcut)
      window.clearTimeout(pending.current)
      window.removeEventListener('popstate', readState)
    }
  }, [])
  useLayoutEffect(() => {
    const el = reader.current
    if (!el) return
    if (selected) {
      // Open the dialog before mounting a new screen. Its hotspots use the
      // available width on the very first render, including on narrow phones.
      if (!el.open) el.showModal()
      setLast(selected)
      el.scrollTop = 0
    } else if (el.open) {
      el.close()
      opener.current?.focus({ preventScroll: true })
    }
  }, [selected])
  useLayoutEffect(() => {
    if (selected && selected === last) {
      reader.current
        ?.querySelector<HTMLButtonElement>('.home-panel:not([hidden]) .reader-close')
        ?.focus({ preventScroll: true })
    }
  }, [last, selected])
  function close() {
    if (history.state?.exchangePlayer) history.back()
    else select(null)
  }
  return (
    <div className="walk-library">
      <section className="masthead">
        <div className="wrap">
          <div className="introduction">
            <span className="hub-name">Community Exchange</span>
            <h1>How recruiting teams use Ashby</h1>
            <p>{introduction}</p>
          </div>
          <Preview
            tour={tourFor(preview)!}
            caption={choices[preview].caption}
            step={progress[preview] ?? 0}
            onOpen={(e) => open(e, preview)}
          />
        </div>
      </section>
      <div className="wrap">
        <TeamLogos
          show={showPreview}
          cancel={cancelPreview}
          launch={open}
          preview={preview}
          progress={progress}
        />
        <div className="chapters">
          {needs.map((n) => (
            <section className={'chapter chapter-' + n.id} key={n.id} aria-labelledby={'need-' + n.id}>
              <div className="chapter-heading">
                <h2 id={'need-' + n.id}>{n.title}</h2>
              </div>
              <div className="entries">
                {n.items.map((id) => {
                  const t = tourFor(id)!
                  const { company } = byId(id)
                  const step = progress[id] ?? 0
                  const finished = step === t.steps.length
                  return (
                    <a
                      href={pageLink(t.path)}
                      key={id}
                      id={'goal-' + id}
                      className="entry"
                      aria-haspopup="dialog"
                      data-current={id === preview || undefined}
                      aria-describedby={'describe-' + id}
                      onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') showPreview(id, 170)
                      }}
                      onPointerLeave={cancelPreview}
                      onFocus={() => showPreview(id)}
                      onClick={(e) => open(e, id)}
                    >
                      <span className="entry-name">{choices[id].lead}</span>
                      <span className="entry-byline">
                        <span className="company">{company}</span>
                        <Industry company={company} />
                        {step > 0 && (
                          <span
                            className="entry-progress"
                            title={finished ? 'Complete' : 'Step ' + (step + 1) + ' of ' + t.steps.length}
                          >
                            <span>{finished ? 'Complete' : 'Step ' + (step + 1)}</span>
                            {finished ? (
                              <Check size={15} />
                            ) : (
                              <svg
                                aria-hidden="true"
                                width="14"
                                height="14"
                                viewBox="0 0 16 16"
                                fill="none"
                                strokeWidth="2.4"
                              >
                                <circle cx="8" cy="8" r="6" stroke="#e4e1f7" />
                                <circle
                                  cx="8"
                                  cy="8"
                                  r="6"
                                  stroke="currentColor"
                                  pathLength={1}
                                  strokeDasharray={step / t.steps.length + ' 1'}
                                  transform="rotate(-90 8 8)"
                                />
                              </svg>
                            )}
                          </span>
                        )}
                      </span>
                      <span className="entry-arrow">
                        <ArrowRight size={16} />
                      </span>
                      <span className="sr-text">
                        {' '}
                        — {actionFor(step, t.steps.length)} interactive walkthrough
                      </span>
                      <span hidden id={'describe-' + id}>
                        {t.topic}. {t.steps.length} steps. {choices[id].caption}
                      </span>
                    </a>
                  )
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
      <dialog
        className="player-dialog"
        ref={reader}
        aria-label={
          selected ? byId(selected).company + ' — ' + tourFor(selected)!.topic : 'Interactive walkthrough'
        }
        onCancel={(e) => {
          if (e.target !== reader.current) return
          e.preventDefault()
          close()
        }}
        onClick={(e) => {
          if (e.target === reader.current) close()
        }}
      >
        {last && (
          <Showcase
            selected={last}
            close={close}
            onStep={(id, step) => record((prev) => ({ ...prev, [id]: step }))}
          />
        )}
      </dialog>
    </div>
  )
}
function CompanyTours({ items }: { items: Resource[] }) {
  const [selected, setSelected] = useState(items[0].id)
  const t = tourFor(items.find((r) => r.id === selected)?.id ?? items[0].id)!
  return (
    <section className="catalog-demo" aria-label={items[0].company + ' walkthroughs'}>
      {items.length > 1 && (
        <div className="pills">
          {items.map((r) => (
            <button key={r.id} aria-pressed={t.id === r.id} onClick={() => setSelected(r.id)}>
              {tourFor(r.id)!.goal}
            </button>
          ))}
        </div>
      )}
      <Showcase selected={t.id} />
    </section>
  )
}
export type Filters = { query: string; format: string; topic: string; company: string }
export const emptyFilters: Filters = { query: '', format: '', topic: '', company: '' }
export function GuideLibrary({ filters, change }: { filters: Filters; change: (value: Filters) => void }) {
  const { query, format, topic, company } = filters
  const search = useRef<HTMLInputElement>(null)
  const [searched, setSearched] = useState(false)
  const results = findResources(query, format, topic)
    .filter((r) => !company || r.company === company)
    .sort((a, b) => a.title.localeCompare(b.title))
  const active = Boolean(query.trim() || format || topic || company)
  const found = results.length
  useEffect(() => {
    if (!active && window.matchMedia('(pointer:fine)').matches) search.current?.focus({ preventScroll: true })
    function key(e: KeyboardEvent) {
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && document.activeElement !== search.current) {
        e.preventDefault()
        search.current?.focus()
      }
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [])
  useEffect(() => {
    if (!searched || !query.trim()) return
    const timeout = setTimeout(() => {
      track('search', undefined, found ? 'matches' : 'empty')
      setSearched(false)
    }, 450)
    return () => clearTimeout(timeout)
  }, [query, found, searched])
  function filter(prop: 'format' | 'topic', value: string) {
    change({ ...filters, [prop]: value })
    if (value) track('filter', undefined, value)
  }
  function enter() {
    if (searched && query.trim()) {
      track('search', undefined, found ? 'matches' : 'empty')
      setSearched(false)
    }
    document.getElementById('library')?.focus()
    document.getElementById('library')?.scrollIntoView({ block: 'start' })
  }
  return (
    <>
      <section className="wrap catalog-top">
        <h1>Recruiting guides</h1>
        <p>Find a workflow to try with your team.</p>
        <div className="searchbox">
          <Search size={21} />
          <input
            ref={search}
            type="text"
            role="searchbox"
            aria-label="Search guides by company, industry or topic"
            placeholder="Search by industry, company or topic…"
            value={query}
            onChange={(e) => {
              change({ ...filters, query: e.target.value })
              setSearched(true)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') change({ ...filters, query: '' })
              if (e.key === 'Enter') enter()
            }}
          />
          {query ? (
            <button
              aria-label="Clear search"
              onClick={() => {
                change({ ...filters, query: '' })
                search.current?.focus()
              }}
            >
              <X size={18} />
            </button>
          ) : (
            <kbd>/</kbd>
          )}
        </div>
      </section>
      <div className="wrap catalog" id="library" tabIndex={-1}>
        <div className="catalog-filters">
          <label className="select">
            <SlidersHorizontal size={16} />
            <select
              aria-label="Filter by challenge"
              value={topic}
              onChange={(e) => filter('topic', e.target.value)}
            >
              <option value="">All challenges</option>
              {Object.entries(topics).map(([id, title]) => (
                <option key={id} value={id}>
                  {title}
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <label className="select">
            <select
              value={format}
              aria-label="Filter by format"
              onChange={(e) => filter('format', e.target.value)}
            >
              <option value="">All formats</option>
              {formats.map((title) => (
                <option key={title} value={title}>
                  {title}s
                </option>
              ))}
            </select>
            <ChevronDown size={16} />
          </label>
          <label className="select">
            <select
              value={company}
              aria-label="Filter by company"
              onChange={(e) => {
                change({ ...filters, company: e.target.value })
                if (e.target.value)
                  track(
                    'filter',
                    undefined,
                    'company-' + companies.find((r) => r.company === e.target.value)?.id,
                  )
              }}
            >
              <option value="">All companies</option>
              {companies
                .slice()
                .sort((a, b) => a.company.localeCompare(b.company))
                .map((r) => (
                  <option key={r.id}>{r.company}</option>
                ))}
            </select>
            <ChevronDown size={16} />
          </label>
          {active && (
            <button
              className="text-link"
              onClick={() => {
                change(emptyFilters)
                search.current?.focus()
              }}
            >
              Clear all
              <X size={14} />
            </button>
          )}
        </div>
        {company && results.length > 0 && <CompanyTours key={company} items={results} />}
        <section className="catalog-results">
          <h2 aria-live="polite">
            {active ? found + ' ' + (found === 1 ? 'result' : 'results') : 'All guides'}
          </h2>
          {found ? (
            <div className="cards">
              {results.map((r) => (
                <Card key={r.id} r={r} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <Search />
              <h3>No matching guides</h3>
              <p>Try a company name or a broader topic like “interviews”.</p>
              <button
                className="button"
                onClick={() => {
                  change(emptyFilters)
                  search.current?.focus()
                }}
              >
                Reset search and filters
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  )
}
export function Saved() {
  const saved = getSaved().map(byId).filter(Boolean)
  return (
    <div className="wrap page">
      <div className="between saved-top">
        <h1>Saved guides</h1>
        <a className="text-link" href={pageLink('insights')}>
          My activity <ArrowRight size={16} />
        </a>
      </div>
      {saved.length ? (
        <div className="cards">
          {saved.map((r) => (
            <Card heading="h2" key={r.id} r={r} />
          ))}
        </div>
      ) : (
        <div className="empty">
          <Bookmark />
          <h2>Keep ideas for later</h2>
          <p>Select the bookmark on any guide to add it here.</p>
          <a className="button primary" href={pageLink('guides')}>
            Browse all guides <ArrowRight />
          </a>
        </div>
      )}
    </div>
  )
}
