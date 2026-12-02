import { createContext, useContext, type CSSProperties, type ElementType, type ReactNode } from 'react'
import type { Clinic } from '../config/clinic'
import { whatsappUrl } from '../config/clinic'
import { useReveal } from '../hooks/motion'

export const ClinicContext = createContext<Clinic | null>(null)
export const useClinic = () => {
  const c = useContext(ClinicContext)
  if (!c) throw new Error('ClinicContext ausente')
  return c
}

export function Reveal({
  as: Tag = 'div',
  className = '',
  delay = 0,
  children,
  ...rest
}: {
  as?: ElementType
  className?: string
  delay?: number
  children: ReactNode
  [key: string]: unknown
}) {
  const ref = useReveal<HTMLElement>()
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ '--d': `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? ' eyebrow--light' : ''}`}>{children}</p>
}

export function Accent({ children }: { children: ReactNode }) {
  return <em className="accent">{children}</em>
}

export function Placeholder({
  label,
  hint,
  className = '',
}: {
  label: string
  hint?: string
  className?: string
}) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={`Foto: ${label}${hint ? `, ${hint}` : ''}`}>
      <span className="ph__label">{label}</span>
      {hint && <span className="ph__hint">{hint}</span>}
    </div>
  )
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z" />
      <path d="M9 9.2c.3 2.4 2.4 4.5 4.8 4.8l1-1.1 1.9.8-.4 1.8c-3.9.1-7.6-3.6-7.5-7.5l1.8-.4.8 1.9z" />
    </svg>
  )
}

export function Arrow() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function Stars({ className = '' }: { className?: string }) {
  return (
    <span className={`stars ${className}`} aria-hidden="true">
      ★★★★★
    </span>
  )
}

export function WhatsAppButton({
  children = 'Agendar pelo WhatsApp',
  variant = 'solid',
  className = '',
}: {
  children?: ReactNode
  variant?: 'solid' | 'light'
  className?: string
}) {
  const c = useClinic()
  return (
    <a className={`btn btn--${variant} ${className}`} href={whatsappUrl(c)} target="_blank" rel="noopener">
      <WhatsAppIcon />
      {children}
    </a>
  )
}
