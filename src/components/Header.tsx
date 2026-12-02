import { useEffect, useMemo, useState } from 'react'
import { navFor } from '../config/content'
import { addressLine } from '../config/clinic'
import { HorizonMark, useClinic, WhatsAppButton } from './ui'

/** Seção visível agora, para marcar o item ativo da navegação. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

export function Header() {
  const c = useClinic()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const nav = useMemo(() => navFor(c), [c])
  const ids = useMemo(() => nav.map((n) => n.href.slice(1)), [nav])
  const active = useActiveSection(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    if (open) {
      const bottom = document.querySelector('.nav')?.getBoundingClientRect().bottom ?? 77
      document.documentElement.style.setProperty('--nav-bottom', `${Math.round(bottom)}px`)
    }
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
      <div className="wrap nav__inner">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)} aria-label={`${c.name} ${c.nameAccent}, início`}>
          <HorizonMark size={30} className="brand__mark" />
          <span className="brand__name">
            {c.name}{c.nameAccent && <> <em>{c.nameAccent}</em></>}
          </span>
        </a>

        <nav aria-label="Seções" className="nav__links">
          {nav.map((n) => (
            <a key={n.href} href={n.href} aria-current={active === n.href.slice(1) ? 'location' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>

        <div className="nav__actions">
          <WhatsAppButton size="sm" className="nav__cta">Agendar</WhatsAppButton>
          <button className="nav__toggle" aria-expanded={open} aria-controls="menu-mobile" onClick={() => setOpen((o) => !o)}>
            <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
            <span aria-hidden="true" className="nav__toggle-lines"><i /><i /></span>
          </button>
        </div>
      </div>

    </header>
      <div id="menu-mobile" className="drawer" hidden={!open}>
      <nav aria-label="Menu" className="wrap">
        {nav.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
      </nav>
      <div className="wrap drawer__foot">
        <p>{addressLine(c)}</p>
        {c.hoursWeek && <p>{[c.hoursWeek, c.hoursSat].filter(Boolean).join(' · ')}</p>}
        <WhatsAppButton size="lg" className="drawer__cta" />
      </div>
    </div>
    </>
  )
}
