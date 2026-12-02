import {
  createContext,
  useContext,
  type AnchorHTMLAttributes,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react'
import type { Clinic } from '../config/clinic'
import { whatsappUrl } from '../config/clinic'
import { useReveal } from '../hooks/motion'

/* ── Contexto da clínica ───────────────────────────────────── */
export const ClinicContext = createContext<Clinic | null>(null)
export const useClinic = () => {
  const c = useContext(ClinicContext)
  if (!c) throw new Error('ClinicContext ausente')
  return c
}

/* ── Movimento: texto sobe ao entrar na tela ──────────────── */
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

/* ── Marca: o arco nascendo da linha do horizonte ─────────── */
export function HorizonMark({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg className={`mark ${className}`} width={size} height={size * 0.6} viewBox="0 0 40 24" aria-hidden="true">
      <path d="M8 20a12 12 0 0 1 24 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M0 20.75h40" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

/* ── Rótulo (usado com moderação) ──────────────────────────── */
export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`label ${className}`}>{children}</p>
}

/* ── Foto emoldurada (passe-partout). Sem foto: hachura de projeto. */
export function Frame({
  label,
  hint,
  src,
  className = '',
  tone = 'light',
  caption = true,
  eager = false,
  srcSet,
  sizes,
}: {
  label: string
  hint?: string
  src?: string
  className?: string
  tone?: 'light' | 'dark'
  caption?: boolean
  eager?: boolean
  srcSet?: string
  sizes?: string
}) {
  return (
    <figure className={`frame frame--${tone} ${className}`}>
      <div className="frame__img">
        {src ? (
          <img
            src={src}
            srcSet={srcSet}
            sizes={sizes}
            alt={hint ? `${label}: ${hint}` : label}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
          />
        ) : (
          <div className="frame__empty" role="img" aria-label={`Espaço para foto: ${label}`}>
            <span>Foto · {label}</span>
          </div>
        )}
      </div>
      {caption && (
        <figcaption>
          <span>{label}</span>
          {hint && <span className="frame__hint">{hint}</span>}
        </figcaption>
      )}
    </figure>
  )
}

/* ── Ícones (traço fino, mesma espessura) ──────────────────── */
export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z" />
      <path d="M9 9.2c.3 2.4 2.4 4.5 4.8 4.8l1-1.1 1.9.8-.4 1.8c-3.9.1-7.6-3.6-7.5-7.5l1.8-.4.8 1.9z" />
    </svg>
  )
}
export function Arrow({ dir = 'right' }: { dir?: 'right' | 'left' | 'up-right' }) {
  const d = { right: 'M4 12h16M14 6l6 6-6 6', left: 'M20 12H4M10 6l-6 6 6 6', 'up-right': 'M7 17L17 7M8 7h9v9' }[dir]
  return (
    <svg className="arrow" aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={d} />
    </svg>
  )
}
export function Stars({ className = '' }: { className?: string }) {
  return <span className={`stars ${className}`} aria-hidden="true">★★★★★</span>
}

/* ── Botões ────────────────────────────────────────────────── */
type BtnVariant = 'primary' | 'secondary' | 'quiet' | 'inverse'
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  external,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: BtnVariant
  size?: 'sm' | 'md' | 'lg'
  external?: boolean
}) {
  return (
    <a
      className={`btn btn--${variant} btn--${size} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      {...rest}
    >
      <span className="btn__inner">{children}</span>
    </a>
  )
}

export function WhatsAppButton({
  children = 'Agendar pelo WhatsApp',
  variant = 'primary',
  size = 'md',
  className = '',
}: {
  children?: ReactNode
  variant?: BtnVariant
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const c = useClinic()
  return (
    <ButtonLink href={whatsappUrl(c)} external variant={variant} size={size} className={className} data-wa="">
      <WhatsAppIcon />
      {children}
    </ButtonLink>
  )
}
