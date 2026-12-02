import { useEffect, useId, useState } from 'react'
import { faq, navFor } from '../config/content'
import { addressLine, fullName, mapsEmbedUrl, mapsUrl, waLink } from '../config/clinic'
import { useScrolledPast } from '../hooks/motion'
import { Arrow, ButtonLink, HorizonMark, Reveal, useClinic, WhatsAppButton, WhatsAppIcon } from './ui'

/* ── Dúvidas: mestre-detalhe (desktop) / acordeão (celular) ── */
export function Faq() {
  const c = useClinic()
  const items = faq.filter((f) => !f.needsSaturday || c.hoursSat)
  const [current, setCurrent] = useState(0)
  const base = useId()
  return (
    <section id="duvidas" className="section" aria-labelledby="faq-t" data-fab-avoid="">
      <div className="wrap">
        <Reveal as="h2" id="faq-t" className="h2 faq__title">Antes de agendar</Reveal>
        <div className="faq">
          <ul className="faq__list">
            {items.map((f, i) => (
              <li key={f.q} className={i === current ? 'is-current' : ''}>
                <h3>
                  <button
                    id={`${base}-q${i}`}
                    aria-expanded={i === current}
                    aria-controls={`${base}-a${i}`}
                    onClick={() => setCurrent(i)}
                    className="faq__q"
                  >
                    {f.q}
                    <span className="faq__mark" aria-hidden="true" />
                  </button>
                </h3>
                {/* celular: resposta logo abaixo da pergunta */}
                <div id={`${base}-a${i}`} className="faq__a faq__a--inline" hidden={i !== current}>
                  <p>{f.a}</p>
                </div>
              </li>
            ))}
          </ul>
          {/* desktop: resposta no painel ao lado */}
          <div className="faq__panel" aria-live="polite" key={current}>
            <p className="faq__panel-q">{items[current].q}</p>
            <p className="faq__panel-a">{items[current].a}</p>
            <p className="faq__more">
              Outra dúvida? <WhatsAppLinkInline>Pergunte pelo WhatsApp</WhatsAppLinkInline>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function WhatsAppLinkInline({ children }: { children: React.ReactNode }) {
  const c = useClinic()
  return (
    <a className="link" {...waLink(c)}>
      {children} <Arrow dir="up-right" />
    </a>
  )
}

/* ── Localização: mapa em largura total + painel ───────────── */
export function Location() {
  const c = useClinic()
  const [mapReady, setMapReady] = useState(false)
  return (
    <section id="localizacao" className="location" aria-labelledby="local-t">
      <div className={`location__map${mapReady ? ' is-ready' : ''}`}>
        <iframe
          title={`Mapa: ${addressLine(c)}`}
          src={mapsEmbedUrl(c)}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setMapReady(true)}
        />
        {/* Enquanto o mapa carrega (ou se for bloqueado), o endereço continua útil. */}
        <div className="map-fallback" aria-hidden={mapReady}>
          <svg viewBox="0 0 400 200" aria-hidden="true"><path d="M20 200a180 180 0 0 1 360 0" /></svg>
          <p>{c.street}<br />{c.district} · {c.city}</p>
          <a className="link" href={mapsUrl(c)} target="_blank" rel="noopener" tabIndex={mapReady ? -1 : 0}>
            Abrir no Google Maps <Arrow dir="up-right" />
          </a>
        </div>
      </div>
      <div className="wrap location__wrap">
        <Reveal className="location__panel">
          <h2 id="local-t" className="h2">{c.district ? `No ${c.district} de ${c.city}` : `Em ${c.city}`}</h2>
          <dl className="info">
            {c.street && <div><dt>Endereço</dt><dd>{c.street}{c.district && ` – ${c.district}`}<br />{c.city} · {c.uf}</dd></div>}
            {c.hoursWeek && <div><dt>Durante a semana</dt><dd>{c.hoursWeek}</dd></div>}
            {c.hoursSat && <div><dt>Sábado</dt><dd>{c.hoursSat.replace(/^Sábado,\s*/i, '')}</dd></div>}
            {c.whatsappDisplay && <div><dt>WhatsApp</dt><dd><a className="link" {...waLink(c)}>{c.whatsappDisplay}</a></dd></div>}
          </dl>
          <div className="actions">
            <WhatsAppButton />
            <ButtonLink href={mapsUrl(c)} external variant="secondary">
              Como chegar <Arrow dir="up-right" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* ── Rodapé ────────────────────────────────────────────────── */
export function Footer() {
  const c = useClinic()
  const nav = navFor(c)
  return (
    <footer className="footer">
      <div className="wrap footer__top">
        <a href="#inicio" className="brand brand--light">
          <HorizonMark size={30} className="brand__mark" />
          <span className="brand__name">{c.name}{c.nameAccent && <> <em>{c.nameAccent}</em></>}</span>
        </a>
        <nav aria-label="Rodapé" className="footer__nav">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <div className="footer__contact">
          <p>{addressLine(c)}</p>
          {c.hoursWeek && <p>{[c.hoursWeek, c.hoursSat].filter(Boolean).join(' · ')}</p>}
          {c.whatsappDisplay && <p><a {...waLink(c)}>WhatsApp {c.whatsappDisplay}</a></p>}
        </div>
      </div>
      <div className="wrap footer__legal">
        <p>
          {[fullName(c), c.clinicCro && `Inscrição ${c.clinicCro}`].filter(Boolean).join(' · ')}
          <br />
          {[c.techLead && `Responsável técnico(a): ${c.techLead.name}`, c.techLead?.cro, `${c.city} · ${c.uf}`].filter(Boolean).join(' · ')}
        </p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}

/* ── WhatsApp flutuante (após 60% da primeira tela) ────────── */
export function WhatsAppFab() {
  const c = useClinic()
  const past = useScrolledPast(0.6)
  const [nearEnd, setNearEnd] = useState(false)
  const [overList, setOverList] = useState(false)
  // Some quando a chamada final ou o rodapé aparecem: ali já há botão de agendar.
  useEffect(() => {
    const end = document.getElementById('agendar')
    if (!end || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setNearEnd(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0 })
    io.observe(end)
    return () => io.disconnect()
  }, [])
  // No celular, some sobre listas com ícones à direita (áreas, dúvidas) para não cobrir o "+".
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-fab-avoid]')]
    if (!els.length || !('IntersectionObserver' in window)) return
    const mq = window.matchMedia('(max-width: 860px)')
    const hit = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? hit.add(e.target) : hit.delete(e.target)))
        setOverList(mq.matches && hit.size > 0)
      },
      { rootMargin: '-80% 0px 0px 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onMq = () => setOverList(mq.matches && hit.size > 0)
    mq.addEventListener('change', onMq)
    return () => {
      io.disconnect()
      mq.removeEventListener('change', onMq)
    }
  }, [])
  const visible = past && !nearEnd && !overList
  return (
    <a
      className={`fab${visible ? ' is-in' : ''}`}
      {...waLink(c)}
      aria-label="Agendar pelo WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <WhatsAppIcon size={20} />
      <span className="fab__label">Agendar</span>
    </a>
  )
}
