export const hosted = import.meta.env.MODE === 'site'
export function pageLink(route = '') {
  if (!hosted) return '#/' + route
  return import.meta.env.BASE_URL + (route ? route + '/' : '')
}
export function guideLink(slug: string, section: 'process' | 'adapt') {
  return pageLink('solution/' + slug) + (hosted ? '#' : '/') + section
}
export function currentRoute() {
  if (!hosted) return location.hash
  const current = location.pathname
    .slice(import.meta.env.BASE_URL.length)
    .replace(/(?:index\.html)?$/, '')
    .replace(/\/$/, '')
  return '#/' + current
}
