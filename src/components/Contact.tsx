import { useId, useState } from 'react'
import { faq, nav } from '../config/content'
import { addressLine, fullName, mapsEmbedUrl, mapsUrl, whatsappUrl } from '../config/clinic'
import { useScrolledPast } from '../hooks/motion'
import { Accent, Arrow, Eyebrow, Reveal, useClinic, WhatsAppButton, WhatsAppIcon } from './ui'

/* ── FAQ ───────────────────────────────────────────────────── */
export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <section className="section section--sand">
      <div className="container split">
        <div className="split__aside">
          <Reveal><Eyebrow>Dúvidas frequentes</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" delay={100}>
            Antes de <Accent>agendar</Accent>.
          </Reveal>
          <Reveal as="p" className="muted" delay={200}>
            Não encontrou sua pergunta? Mande pelo WhatsApp, a equipe responde.
          </Reveal>
        </div>
        <div className="faq">
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <div key={f.q} className={`faq__item${isOpen ? ' faq__item--open' : ''}`}>
                <h3>
                  <button
                    className="faq__q"
                    aria-expanded={isOpen}
                    aria-controls={`${base}-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {f.q}
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${base}-${i}`} className="faq__a" role="region" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── Localização ───────────────────────────────────────────── */
export function Location() {
  const c = useClinic()
  return (
    <section id="localizacao" className="section">
      <div className="container location">
        <div className="location__info">
          <Reveal><Eyebrow>Localização</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" delay={100}>
            No {c.district} de <Accent>{c.city}</Accent>.
          </Reveal>
          <Reveal as="dl" className="info-list" delay={200}>
            <div>
              <dt>Endereço</dt>
              <dd>{c.street} – {c.district}<br />{c.city} · {c.uf}</dd>
            </div>
            <div>
              <dt>Horário</dt>
              <dd>{c.hoursWeek}<br />Atendimento aos sábados de manhã: {c.hoursSat.replace(/^Sábado,\s*/i, '')}</dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd><a href={whatsappUrl(c)} target="_blank" rel="noopener">{c.whatsappDisplay}</a></dd>
            </div>
          </Reveal>
          <Reveal className="btn-row" delay={260}>
            <WhatsAppButton />
            <a className="btn btn--ghost" href={mapsUrl(c)} target="_blank" rel="noopener">
              Como chegar <Arrow />
            </a>
          </Reveal>
        </div>
        <Reveal className="location__map" delay={150}>
          <iframe
            title={`Mapa: ${addressLine(c)}`}
            src={mapsEmbedUrl(c)}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </div>
    </section>
  )
}

/* ── Rodapé ────────────────────────────────────────────────── */
export function Footer() {
  const c = useClinic()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <p className="brand brand--light">
            {c.name} <em className="accent-light">{c.nameAccent}</em>
          </p>
          <p className="footer__muted">Atendimento odontológico com planejamento individual.</p>
        </div>
        <nav aria-label="Rodapé" className="footer__nav">
          {nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
        </nav>
        <div>
          <p>{addressLine(c)}</p>
          <p>{c.hoursWeek}<br />{c.hoursSat}</p>
          <p><a href={whatsappUrl(c)} target="_blank" rel="noopener">WhatsApp {c.whatsappDisplay}</a></p>
        </div>
      </div>
      <div className="container footer__legal">
        <p>
          {fullName(c)} · Inscrição {c.clinicCro} · Responsável técnica: {c.techLead.name} · {c.techLead.cro} · {c.city} · {c.uf}
        </p>
        <p>© {new Date().getFullYear()} {fullName(c)}</p>
      </div>
    </footer>
  )
}

/* ── WhatsApp flutuante (após 60% da primeira tela) ────────── */
export function WhatsAppFab() {
  const c = useClinic()
  const visible = useScrolledPast(0.6)
  return (
    <a
      className={`fab${visible ? ' fab--in' : ''}`}
      href={whatsappUrl(c)}
      target="_blank"
      rel="noopener"
      aria-label="Agendar pelo WhatsApp"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
    >
      <WhatsAppIcon size={24} />
      <span className="fab__label">Agendar</span>
    </a>
  )
}
