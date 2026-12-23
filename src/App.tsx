import { pageLink, currentRoute, hosted } from './routes'
import { useLayoutEffect, useState } from 'react'
import { Bookmark } from './Icons'
import logo from './brands/ashby-wordmark.svg'
import { library } from './library'
import { useStorage } from './store'
import { Explore, GuideLibrary, emptyFilters, Saved } from './Explore'
import { Collections, Contribute, Insights } from './OtherPages'
import { Detail } from './Detail'
import './styles.css'
import './Home.css'
import './Industry.css'
import { Tour } from './Tour'
import { productTours } from './tourSteps'

export function App({ initialRoute }: { initialRoute: string }) {
  const [hash, route] = useState(initialRoute)
  const [filters, change] = useState(emptyFilters)
  const { saved, failed } = useStorage()
  const [, path = '', slug] = hash.split('/')
  const current = path === 'solution' ? library.find((r) => r.slug === slug) : undefined
  const walkthrough = productTours.find((t) => hash === '#/' + t.path)
  const active = walkthrough ? '' : path === 'solution' ? 'guides' : path === 'insights' ? 'saved' : path
  useLayoutEffect(() => {
    if (hosted) return
    history.scrollRestoration = 'manual'
    const go = () => route(currentRoute())
    window.addEventListener('hashchange', go)
    return () => window.removeEventListener('hashchange', go)
  }, [])
  useLayoutEffect(() => {
    const main = document.querySelector('main')!
    document.title =
      (path
        ? (walkthrough ? walkthrough.title : current?.title || main.querySelector('h1')?.textContent) + ' · '
        : '') + 'Ashby Community Exchange'
    // A guide link in a player should land on the written section, past the
    // embedded demo. In the offline file the route already occupies the hash.
    const anchor = hosted ? location.hash.slice(1) : hash.split('/')[3]
    const section = current && (anchor === 'process' || anchor === 'adapt') && document.getElementById(anchor)
    if (section) {
      section.scrollIntoView()
      section.focus({ preventScroll: true })
    }
    if (hosted) return
    if (!section) {
      window.scrollTo(0, history.state?.top || 0)
      main.focus({ preventScroll: true })
    }
    const remember = () => history.replaceState({ ...history.state, top: scrollY }, '')
    window.addEventListener('scroll', remember)
    return () => window.removeEventListener('scroll', remember)
  }, [hash, current, walkthrough])
  function home() {
    change(emptyFilters)
    window.scrollTo(0, 0)
  }
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('main')?.focus()
        }}
      >
        Skip to main content
      </a>
      <header className="site-header">
        <div className="wrap">
          <a href={pageLink('')} aria-label="Ashby Community Exchange home" className="brand" onClick={home}>
            <img src={logo} alt="Ashby" />
          </a>
          <nav aria-label="Primary">
            <a href={pageLink('')} aria-current={active === '' ? 'page' : undefined} onClick={home}>
              Walkthroughs
            </a>
            <a
              href={pageLink('guides')}
              aria-current={active === 'guides' ? 'page' : undefined}
              aria-keyshortcuts="/"
            >
              Guides
            </a>
            <a href={pageLink('collections')} aria-current={active === 'collections' ? 'page' : undefined}>
              Collections
            </a>
            <a href={pageLink('saved')} aria-current={active === 'saved' ? 'page' : undefined}>
              <Bookmark size={17} />
              Saved{saved.length > 0 && <span className="badge">{saved.length}</span>}
            </a>
          </nav>
          <a className="contribute-link" href={pageLink('share')}>
            Write a guide
          </a>
        </div>
      </header>
      {failed && (
        <p className="wrap" role="alert">
          Browser storage is unavailable. New changes may only last until you reload.
        </p>
      )}
      <main tabIndex={-1} id="main" key={hash}>
        {walkthrough ? (
          <Tour tour={walkthrough} />
        ) : current ? (
          <Detail r={current} />
        ) : path === 'saved' ? (
          <Saved />
        ) : path === 'collections' ? (
          <Collections slug={slug} />
        ) : path === 'share' ? (
          <Contribute />
        ) : path === 'insights' ? (
          <Insights />
        ) : path === 'guides' ? (
          <GuideLibrary filters={filters} change={change} />
        ) : !path ? (
          <Explore />
        ) : (
          <div className="wrap page">
            <h1>Page unavailable</h1>
            <a className="button" href={pageLink('')}>
              Explore walkthroughs
            </a>
          </div>
        )}
      </main>
      <footer>
        <div className="wrap between">
          <a href={pageLink('')}>Community Exchange</a>
          <a href="https://www.ashbyhq.com/customers">Customer stories</a>
        </div>
      </footer>
    </>
  )
}
