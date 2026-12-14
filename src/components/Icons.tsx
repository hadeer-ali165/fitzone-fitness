type P = { className?: string; size?: number }

export function FitLogo({ size = 44 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden>
      <circle cx="32" cy="32" r="30" fill="#140404" stroke="#e10600" strokeWidth="2" />
      <path d="M22 40c2.5-9 7-15 10-18 3 3 7.5 9 10 18" stroke="#e10600" strokeWidth="3" strokeLinecap="round" />
      <path d="M16 36h10M38 36h10M20 30v12M44 30v12" stroke="#e10600" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="32" cy="18" r="3.2" fill="#e10600" />
    </svg>
  )
}

export function CalendarIcon({ size = 18 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" strokeLinecap="round" />
    </svg>
  )
}

export function CheckIcon({ size = 18 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden>
      <path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function SendIcon({ size = 18 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 11.5 21 3l-7.5 18-2.2-7.3L3 11.5z" />
    </svg>
  )
}

export function StarIcon({ size = 16 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="m12 3 2.7 5.5 6 .9-4.4 4.2 1 6L12 16.8 6.7 19.6l1-6L3.4 9.4l6-.9L12 3z" />
    </svg>
  )
}

export function Chevron({ dir, size = 28 }: P & { dir: 'left' | 'right' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
      <path d={dir === 'left' ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MenuIcon({ size = 22 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
    </svg>
  )
}

export function CloseIcon({ size = 22 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  )
}

export function PinIcon({ size = 16 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  )
}

export function PhoneIcon({ size = 16 }: P) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M7 3h3l1.5 4.5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2L21 14v3a2 2 0 0 1-2.2 2A16 16 0 0 1 5 6.2 2 2 0 0 1 7 3z" />
    </svg>
  )
}

export function HandArrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="84" height="48" viewBox="0 0 84 48" fill="none" aria-hidden>
      <path d="M8 8c18 2 34 10 48 24" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 3" />
      <path d="M50 28l10 8-12 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function serviceGlyph(kind: string) {
  switch (kind) {
    case 'yoga':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <circle cx="12" cy="5" r="2" />
          <path d="M12 8v4M9 22l3-10 3 10M7 12h10" strokeLinecap="round" />
        </svg>
      )
    case 'cardio':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M3 12h3l2-5 4 10 2-5h7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    case 'strength':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M4 10v4M8 8v8M12 10v4M16 8v8M20 10v4M4 12h16" strokeLinecap="round" />
        </svg>
      )
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M6 18c4-2 5-7 6-10 1 3 2 8 6 10M12 8V4" strokeLinecap="round" />
        </svg>
      )
  }
}
