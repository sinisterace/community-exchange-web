import { renderToStaticMarkup } from 'react-dom/server'
import { App } from './App'
import { byId, industries, library, collections } from './library'
import { needs, productTours, tourFor } from './tourSteps'
import { introduction, choices } from './catalog'
import { makeGuide } from './guide'
import { pageLink } from './routes'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const publicDir = 'site'
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const base = process.env.SITE_URL || (host ? `https://${host}/` : 'http://localhost:4173/')
const full = (route: string) => new URL(pageLink(route), base).href
const encode = (s: string) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const intro = introduction
const pages = [
  { route: '', title: 'How recruiting teams use Ashby', description: intro },
  {
    route: 'guides',
    title: 'Recruiting guides',
    description: 'Find a recruiting guide by industry, hiring challenge, company or Ashby feature.',
  },
  {
    route: 'collections',
    title: 'Collections',
    description: 'Discover how recruiting teams tackle growth, interview quality and hiring delays.',
  },
  ...collections.map((c) => ({ route: 'collections/' + c.slug, title: c.title, description: c.summary })),
  ...library.map((r) => ({
    route: 'solution/' + r.slug,
    title: r.company + ' · ' + r.title,
    description: r.summary,
  })),
  ...productTours.map((t) => ({
    route: t.path,
    title: byId(t.id).company + ' · ' + t.title,
    description: t.intro,
  })),
  {
    route: 'share',
    title: 'Write a guide',
    description: 'Prepare a private draft of your recruiting workflow.',
  },
  { route: 'saved', title: 'Saved guides', description: 'Your reading list in this browser.' },
  { route: 'insights', title: 'My activity', description: 'Activity in this browser.' },
]
const template = readFileSync('site/index.html', 'utf8')
const urls = []
writeFileSync('site/assets/exchange-preview.png', readFileSync('src/brands/exchange-preview.png'))
for (const { route, title, description } of pages) {
  const url = full(route)
  const personal = ['saved', 'insights', 'share'].includes(route)
  if (!personal) urls.push(url)
  const meta = [
    '<title>' + encode(title) + ' | Ashby Community Exchange</title>',
    '<meta name="description" content="' + encode(description) + '">',
    '<link rel="canonical" href="' + url + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:title" content="' + encode(title) + ' | Ashby Community Exchange">',
    '<meta property="og:description" content="' + encode(description) + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:image" content="' + new URL('assets/exchange-preview.png', base).href + '">',
    '<link rel="alternate" type="text/plain" title="All recruiting guides" href="' +
      pageLink() +
      'guides.txt">',
    personal ? '<meta name="robots" content="noindex">' : '',
  ].join('\n')
  let body = renderToStaticMarkup(<App initialRoute={'#/' + route} />)
  if (productTours.some((t) => t.path === route)) {
    // Without JavaScript the same guide can be read in full, without inactive controls.
    body =
      body.replace('<details>', '<details open>') +
      '<noscript><style>.tour-player,.sample-prompt button{display:none}</style></noscript>'
  }
  if (productTours.some((t) => 'solution/' + byId(t.id).slug === route))
    body += '<noscript><style>.tour-player,.sample-prompt button{display:none}</style></noscript>'
  if (route === 'guides')
    body += '<noscript><style>.catalog-top .searchbox,.catalog-filters{display:none}</style></noscript>'
  const html = template
    .replace(/[ \t]*<meta\s+name="description"[^>]+>/, '')
    .replace(/<title>.*?<\/title>/, meta)
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>')
  if (!html.includes('<h1>')) throw Error('Missing prerendered title for ' + route)
  const dir = join(publicDir, route)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
}
mkdirSync('site/guides', { recursive: true })
for (const r of library) writeFileSync('site/guides/' + r.slug + '.txt', makeGuide(r))
const index = [
  '# Ashby Community Exchange',
  '',
  intro,
  '',
  '## Customer guides',
  '',
  '[Browse all guides](' + full('guides') + ')',
  '',
  ...library.map(
    (r) =>
      '- [' +
      r.company +
      ' · ' +
      industries[r.company].label +
      ' — ' +
      r.title +
      '](' +
      full('solution/' + r.slug) +
      ') ' +
      r.summary,
  ),
  '',
  '## Interactive walkthroughs',
  '',
  ...needs.flatMap((n) => [
    '### ' + n.title,
    '',
    ...n.items.map((id) => {
      const t = tourFor(id)!
      return (
        '- [' +
        byId(id).company +
        ' · ' +
        industries[byId(id).company].label +
        ' — ' +
        t.topic +
        '](' +
        full(t.path) +
        ') ' +
        choices[id].lead +
        '. ' +
        t.intro
      )
    }),
    '',
  ]),
  '',
  '## Collections',
  '',
  ...collections.map((c) => '- [' + c.title + '](' + full('collections/' + c.slug) + ') ' + c.summary),
  '',
  '[All guides in plain text](' + new URL('guides.txt', base).href + ')',
  '',
].join('\n')
writeFileSync('site/llms.txt', index)
writeFileSync(
  'site/guides.txt',
  [index, ...library.map((r) => full('solution/' + r.slug) + '\n' + makeGuide(r))].join('\n\n'),
)
writeFileSync(
  'site/sitemap.xml',
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((url) => '<url><loc>' + url + '</loc></url>').join('\n') +
    '</urlset>',
)
writeFileSync('site/.nojekyll', '')
console.log(pages.length + ' static pages, ' + library.length + ' text guides')
