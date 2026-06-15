// A small, cohesive line-icon set (24x24, stroke = currentColor) so the whole
// app shares one professional visual language instead of emojis.

function Base({ children, className = 'h-6 w-6', strokeWidth = 1.7, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export function IconCoin(props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="6.2" strokeDasharray="1.5 2" />
      <path d="M9.5 8.8h5M9.5 11.2h5M13 8.8c0 2-1.4 2.4-3.5 2.4l4 3.8" />
    </Base>
  )
}

export function IconPaper(props) {
  return (
    <Base {...props}>
      <path d="M7 3h7l4 4v14H7z" />
      <path d="M14 3v4h4" />
      <path d="M9.5 12h6M9.5 15h6M9.5 18h3.5" />
    </Base>
  )
}

export function IconCard(props) {
  return (
    <Base {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="2.2" />
      <circle cx="7.5" cy="11" r="1.8" />
      <path d="M5.7 15.2c.3-1.2 1-1.8 1.8-1.8s1.5.6 1.8 1.8" />
      <path d="M13 10h6M13 13h6" />
    </Base>
  )
}

export function IconPhone(props) {
  return (
    <Base {...props}>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.6" />
      <path d="M10 5h4" />
      <path d="M11 18.5h2" />
    </Base>
  )
}

export function IconWire(props) {
  return (
    <Base {...props}>
      <path d="M3 14c2.4 0 2.4-6 4.8-6s2.4 6 4.8 6 2.4-6 4.8-6 2.4 6 4.8 6" />
      <circle cx="3" cy="14" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="21" cy="14" r="1.4" fill="currentColor" stroke="none" />
    </Base>
  )
}

export function IconCamera(props) {
  return (
    <Base {...props}>
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2l1.2-2h6.6L15.5 7h4A1.5 1.5 0 0 1 21 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z" />
      <circle cx="12" cy="12.5" r="3.3" />
    </Base>
  )
}

export function IconScan(props) {
  return (
    <Base {...props}>
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M7 10.5c1-1.8 2-1.8 3.5 0s2.5 1.8 3.5 0" strokeWidth="1.3" />
      <line x1="15" y1="15" x2="20" y2="20" strokeWidth="2.1" />
    </Base>
  )
}

export function IconRuler(props) {
  return (
    <Base {...props}>
      <rect x="2.5" y="8" width="19" height="8" rx="1.6" transform="rotate(0 12 12)" />
      <path d="M6 8v3M9.5 8v4M13 8v3M16.5 8v4M20 8v3" />
    </Base>
  )
}

export function IconCheck(props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </Base>
  )
}

// Map a reference key -> icon component (used by selector / cards / home).
// eslint-disable-next-line react-refresh/only-export-components
export const REFERENCE_ICONS = {
  coin_10: IconCoin,
  a4_paper: IconPaper,
  id_card: IconCard,
  mobile_phone: IconPhone,
}

export function ReferenceIcon({ name, className }) {
  const Cmp = REFERENCE_ICONS[name] || IconCoin
  return <Cmp className={className} />
}
