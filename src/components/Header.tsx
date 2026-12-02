import { useEffect, useState } from 'react'
import { nav } from '../config/content'
import { addressLine, mapsUrl } from '../config/clinic'
import { useClinic, WhatsAppButton } from './ui'

export function Header() {
  const c = useClinic()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <a href={mapsUrl(c)} target="_blank" rel="noopener">{addressLine(c)}</a>
          <span className="topbar__sep hide-sm" aria-hidden="true" />
          <span className="hide-sm">{c.hoursWeek} · {c.hoursSat}</span>
          <span className="topbar__sep hide-md" aria-hidden="true" />
          <span className="hide-md">{c.rating} ★ · {c.reviewCount} avaliações no Google</span>
        </div>
      </div>

      <header className={`nav${scrolled ? ' nav--scrolled' : ''}`}>
        <div className="container nav__inner">
          <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
            {c.name} <em className="accent">{c.nameAccent}</em>
          </a>
          <nav aria-label="Seções" className="nav__links">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
          </nav>
          <div className="nav__actions">
            <WhatsAppButton className="btn--sm">Agendar</WhatsAppButton>
            <button
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              onClick={() => setOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id="menu-mobile" className={`drawer${open ? ' drawer--open' : ''}`} hidden={!open}>
        <nav aria-label="Menu">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              <span className="drawer__n">{String(i + 1).padStart(2, '0')}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="drawer__foot">
          <p>{addressLine(c)}</p>
          <p>{c.hoursWeek}<br />{c.hoursSat}</p>
        </div>
      </div>
    </>
  )
}
