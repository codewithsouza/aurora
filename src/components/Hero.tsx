import { mapsUrl, reviewsUrl } from '../config/clinic'
import { heroLead } from '../config/content'
import { photos } from '../config/photos'
import { Arrow, ButtonLink, Frame, Stars, useClinic, WhatsAppButton } from './ui'

export function Hero() {
  const c = useClinic()
  const facts = [
    c.rating && {
      dt: 'Avaliação no Google',
      dd: (
        <a href={reviewsUrl(c)} target="_blank" rel="noopener" className="fact-rating">
          <strong>{c.rating}</strong>
          <Stars />
          {c.reviewCount !== null && <span>{c.reviewCount} avaliações</span>}
        </a>
      ),
    },
    c.street && { dt: 'Endereço', dd: <>{c.street}{c.district ? `, ${c.district}` : ''}</> },
    c.hoursWeek && {
      dt: 'Horário',
      dd: <>{c.hoursWeek.replace('Segunda a sexta', 'Seg a sex')}{c.hoursSat ? ' · sáb de manhã' : ''}</>,
    },
  ].filter(Boolean) as { dt: string; dd: React.ReactNode }[]

  // A abertura aparece já pronta ao carregar: nada de texto "apagado" esperando animação.
  return (
    <section id="inicio" className="hero">
      <div className="wrap hero__grid">
        <div className="hero__text">
          <p className="hero__kicker">
            Odontologia em {c.city}, {c.uf}
            {c.focus && <><span aria-hidden="true"> · </span><strong>{c.focus}</strong></>}
          </p>
          <h1 className="display">
            {c.name}{c.nameAccent && <>{' '}<br /><em>{c.nameAccent}</em></>}
          </h1>
          <p className="lead hero__lead">{heroLead}</p>
          <div className="actions">
            <WhatsAppButton size="lg" />
            <ButtonLink href={mapsUrl(c)} external variant="quiet" size="lg">
              Como chegar <Arrow dir="up-right" />
            </ButtonLink>
          </div>
        </div>

        <div className="hero__media">
          <svg className="hero__sun" viewBox="0 0 400 200" aria-hidden="true">
            <path d="M20 200a180 180 0 0 1 360 0" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
          <Frame
            label="Recepção da clínica"
            src={photos.hero.src}
            srcSet={photos.hero.srcSet}
            sizes="(max-width: 860px) 90vw, 36vw"
            className="hero__frame"
            caption={false}
            eager
          />
        </div>
      </div>

      {facts.length > 0 && (
        <div className="wrap">
          <dl className="horizon-facts" style={{ gridTemplateColumns: `repeat(${facts.length}, minmax(0, 1fr))` }}>
            {facts.map((f) => (
              <div key={f.dt}>
                <dt>{f.dt}</dt>
                <dd>{f.dd}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </section>
  )
}
