import { mapsUrl, reviewsUrl } from '../config/clinic'
import { heroLead } from '../config/content'
import { Arrow, Placeholder, Reveal, Stars, useClinic, WhatsAppButton } from './ui'

export function Hero() {
  const c = useClinic()
  return (
    <section id="inicio" className="hero">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          Odontologia · {c.city} · {c.uf}
        </Reveal>
        <Reveal as="h1" className="hero__title" delay={120}>
          {c.name}
          <br />
          <em className="accent">{c.nameAccent}</em>
        </Reveal>

        <div className="hero__grid">
          <Reveal delay={240} className="hero__copy">
            <a className="seal" href={reviewsUrl(c)} target="_blank" rel="noopener">
              <strong>{c.rating}</strong> <Stars /> <span className="seal__sep" aria-hidden="true">·</span>
              {c.reviewCount} avaliações no Google
            </a>
            <p className="lead">{heroLead}</p>
            <div className="btn-row">
              <WhatsAppButton />
              <a className="btn btn--ghost" href={mapsUrl(c)} target="_blank" rel="noopener">
                Como chegar <Arrow />
              </a>
            </div>
          </Reveal>

          <Reveal delay={360} className="hero__facts">
            <dl>
              <div><dt>Endereço</dt><dd>{c.district}, {c.city}</dd></div>
              <div><dt>Sábados</dt><dd>{c.hoursSat.replace(/^Sábado,\s*/i, '')}</dd></div>
              <div><dt>Primeira consulta</dt><dd>Longa, dedicada à avaliação</dd></div>
              <div><dt>Responsável técnica</dt><dd>{c.techLead.name}</dd></div>
            </dl>
          </Reveal>
        </div>
      </div>

      <Reveal className="container hero__media" delay={200}>
        <Placeholder className="ph--hero" label="Recepção" hint="Luz natural, cores quentes, sem pessoas posando" />
        <Placeholder className="ph--hero-side hide-sm" label="Detalhe" hint="Mãos e materiais" />
      </Reveal>
    </section>
  )
}
