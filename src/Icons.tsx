import type { ReactNode } from 'react'

type Props = { size?: number; fill?: string }
function glyph(d: string, extra?: ReactNode) {
  return function Icon({ size = 24, fill = 'none' }: Props) {
    return (
      <svg
        className="glyph"
        aria-hidden="true"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        stroke="currentColor"
        fill={fill}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={d} />
        {extra}
      </svg>
    )
  }
}
export type Glyph = ReturnType<typeof glyph>
export const ArrowLeft = glyph('M20 12H4l7-7M4 12l7 7')
export const ArrowRight = glyph('M4 12h16l-7-7m7 7-7 7')
export const ArrowUpRight = glyph('M5 19 19 5M6 5h13v13')
export const CursorClick = glyph(
  'M8 8l5 14 2.3-6.7L22 13zM3 3l2 2M2 10h2M10 2v2M14.5 5l1.4-1.4M5 14.5l-1.4 1.4',
)
export const Restart = glyph('M3 10a9 9 0 1 1 2.4 8M3 4v6h6')
export const Expand = glyph('M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6')
export const Plus = glyph('M4 12h16M12 4v16')
export const Bookmark = glyph('M5 21V5q0-2 2-2h10q2 0 2 2v16l-7-4.5z')
export const X = glyph('M5.5 5.5l13 13m0-13-13 13')
export const ChevronDown = glyph('M5.5 9l6.5 6.5L18.5 9')
export const ChevronRight = glyph('m9 5.5 6.5 6.5L9 18.5')
export const Check = glyph('m4 12 5.5 5.5L20 6.5')
export const Search = glyph('m16 16 5 5', <circle cx={10.4} cy={10.4} r={7.8} />)
export const SlidersHorizontal = glyph(
  'M3 7h5m4 0h9M3 17h10m4 0h4',
  <>
    <circle cx={10} cy={7} r={2.3} />
    <circle cx={15} cy={17} r={2.3} />
  </>,
)
export const FileText = glyph('M5 3h10l4 4v14H5zM14 3v5h5m-10 4h6m-6 4h6')
export const FileChartColumn = glyph('M4.5 2.5h10L19.5 8v13.5h-15zM14.5 3v5h5M9 17v-2m3 2v-6m3 6v-4')
export const ChartNoAxesColumn = glyph('M5 20v-7M12 20V4M19 20V9')
export const FilePenLine = glyph('M12 3H4v18h15v-7M10 15l.7-3.3 8.7-8.8 2.5 2.5-8.5 8.8z')
export const Workflow = glyph('M3 3h7v7H3zM14 14h7v7h-7zM6.5 10v5q0 2.5 2.5 2.5h5')
export const BookOpen = glyph('M12 6q-4-3-10-2v14q6-1 10 2 4-3 10-2V4q-6-1-10 2v14')
export const Bot = glyph(
  'M12 3v4M2 12v3m20-3v3M9 12v2m6-2v2',
  <rect x={4.5} y={7} width={15} height={12} rx={3} />,
)
export const Link2 = glyph('M9 7H7a5 5 0 0 0 0 10h2m6 0h2a5 5 0 0 0 0-10h-2M8 12h8')
export const Share2 = glyph(
  'M8 11l8-4.5M8 13l8 4.5',
  <>
    <circle cx={5.5} cy={12} r={2.8} />
    <circle cx={18} cy={5} r={2.8} />
    <circle cx={18} cy={19} r={2.8} />
  </>,
)
export const LockKeyhole = glyph(
  'M7 10V7a5 5 0 0 1 10 0v3M12 14v3',
  <rect x={4} y={10} width={16} height={11} rx={2} />,
)
export const Trash2 = glyph('M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7')
export const ClipboardCheck = glyph('M8 5H5v16h14V5h-3M9 3h6v4H9zM8.5 13.5l2.5 2.5 4.5-5')
export const Globe2 = glyph(
  'M2.5 12h19',
  <>
    <circle cx={12} cy={12} r={9.5} />
    <ellipse cx={12} cy={12} rx={4} ry={9.5} />
  </>,
)
export const Layers3 = glyph('M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5')
export const MessageSquareText = glyph('M3 4h18v14H8l-5 4zM8 9h8m-8 4h5')
export const Users = glyph(
  'M2 20q0-6 6.5-6t6.5 6M15 4q6 3.5 0 7M17 14q5 1 5 6',
  <circle cx={8.5} cy={7} r={3.7} />,
)
export const Info = glyph('M12 11v5m0-9v.2', <circle cx="12" cy="12" r="9.5" />)
export const Download = glyph('M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5')
