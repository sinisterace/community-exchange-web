import analytics from './brands/ana.png'
import scheduling from './brands/sch.png'
import ats from './brands/ats.png'
import sourcing from './brands/sou.png'

const icons = { speed: analytics, quality: scheduling, growth: ats, source: sourcing }
export function CategoryIcon({ group }: { group: keyof typeof icons }) {
  return <img className="category-icon" alt="" width="38" height="38" src={icons[group]} />
}
