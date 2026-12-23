import { industries, type Resource } from './library'

// Two ink values keep each small illustration legible on a tinted field.
const marks = {
  Lovable: (
    <>
      <rect x="1" y="2" width="18" height="15" rx="2.5" className="light" />
      <path d="M1 7V4.5A2.5 2.5 0 0 1 3.5 2h13A2.5 2.5 0 0 1 19 4.5V7Z" />
      <circle cx="4" cy="4.5" r=".9" fill="white" />
      <circle cx="7" cy="4.5" r=".9" fill="white" />
      <path
        d="m7.2 8.2 10.6 4.5-4.1 1.7 2.5 4.1-2.5 1.3-2.3-4.1-2.9 3Z"
        stroke="var(--paper)"
        strokeWidth="1"
      />
    </>
  ),
  Supabase: (
    <>
      <path d="M1.7 4.5v11c0 4.9 16.6 4.9 16.6 0v-11Z" className="light" />
      <ellipse cx="10" cy="4.5" rx="8.3" ry="3.6" />
      <path d="M1.7 7.8v2.3c0 4.9 16.6 4.9 16.6 0V7.8c-2.8 3.3-13.8 3.3-16.6 0Zm0 5.7v2.2c0 4.9 16.6 4.9 16.6 0v-2.2c-2.8 3.2-13.8 3.2-16.6 0Z" />
    </>
  ),
  Legora: (
    <>
      <path d="M1 12 4.2 5l3.2 7M12.6 12l3.2-7 3.2 7" stroke="currentColor" strokeWidth="1.1" fill="none" />
      <path
        d="M1.7 5h16.6M10 2v15m-4.9.7h9.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="10" cy="4.8" r="2.1" />
      <path d="M.1 11.6h8.2a4.15 4.15 0 0 1-8.2 0Zm11.6 0h8.2a4.15 4.15 0 0 1-8.2 0Z" />
    </>
  ),
  Kit: (
    <>
      <path d="m.6 8 8.2-6.2q1.2-1 2.4 0L19.4 8v8.5q0 1.5-1.5 1.5H2.1q-1.5 0-1.5-1.5Z" className="light" />
      <path d="M4 2.5h12V13H4Z" fill="white" />
      <path d="M6 5.4h8M6 8.1h6" stroke="currentColor" strokeWidth="1.4" />
      <path d="m.6 7 9.4 6.2L19.4 7v9.5q0 1.5-1.5 1.5H2.1q-1.5 0-1.5-1.5Z" />
      <path d="M2.5 17 8 13m9.5 4L12 13" stroke="var(--tint)" strokeWidth="1.3" />
    </>
  ),
  SEON: (
    <>
      <path d="M10 .8 18 4v5c0 4.7-3.2 8.2-8 10.5C5.2 17.2 2 13.7 2 9V4Z" />
      <path d="M10 .8 18 4v5c0 4.7-3.2 8.2-8 10.5Z" className="light" />
      <path
        d="m6.1 9.5 2.6 2.6 5.4-5.4"
        stroke="white"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  Accurx: (
    <>
      <path d="M7 1h6a1 1 0 0 1 1 1v4h4a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-4v4a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-4H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h4V2a1 1 0 0 1 1-1Z" />
      <path
        d="M1 10h5.4L9 6.2l2 7.6 2.1-3.8H19"
        stroke="white"
        fill="none"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </>
  ),
  Attio: (
    <>
      <g className="light">
        <circle cx="14.5" cy="6" r="3.6" />
        <path d="M9 15.6a5.5 5.5 0 0 1 11 0Z" />
      </g>
      <circle cx="7" cy="7.3" r="4.2" stroke="var(--paper)" strokeWidth="1.3" />
      <path d="M.2 17.6a6.8 6.8 0 0 1 13.6 0Z" stroke="var(--paper)" strokeWidth="1.3" />
    </>
  ),
  Camunda: (
    <>
      <path d="M4 15V5h12v10" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="m10 0 5 5-5 5-5-5Z" />
      <rect x=".5" y="11.6" width="7" height="7" rx="1.4" className="light" />
      <circle cx="16" cy="15.1" r="3.9" />
    </>
  ),
  'monday.com': (
    <>
      <rect x="1.2" y="3" width="17.6" height="15.6" rx="2" className="light" />
      <path d="M1.2 8.5V5q0-2 2-2h13.6q2 0 2 2v3.5Z" />
      <path d="M5.8.9v4.5M14.2.9v4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="m6.3 13.2 2.3 2.3 4.8-4.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
}
export function Industry({ company }: { company: Resource['company'] }) {
  return (
    <span className="industry" data-sector={company}>
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        {marks[company]}
      </svg>
      {industries[company].label}
    </span>
  )
}
