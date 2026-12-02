import { useId, useState } from 'react'
import { areas, audience, differentials, firstVisit, gallery, structure, team } from '../config/content'
import { fullName, reviewsUrl } from '../config/clinic'
import { useCountUp } from '../hooks/motion'
import { Accent, Arrow, Eyebrow, Placeholder, Reveal, Stars, useClinic, WhatsAppButton } from './ui'

const pad = (n: number) => String(n + 1).padStart(2, '0')

/* ── Manifesto + diferenciais ──────────────────────────────── */
export function Manifesto() {
  return (
    <section className="section manifesto">
      <div className="container">
        <Reveal as="h2" className="manifesto__quote">
          Decisão de saúde não se toma <Accent>no impulso</Accent>. Por isso cada caso começa com tempo, exames e
          uma conversa franca.
        </Reveal>
        <ul className="diff">
          {differentials.map((d, i) => (
            <Reveal as="li" key={d.title} delay={i * 90} className="diff__item">
              <span className="diff__n">{pad(i)}</span>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Para quem ─────────────────────────────────────────────── */
export function Audience() {
  return (
    <section className="section section--sand">
      <div className="container">
        <div className="section__head">
          <Reveal><Eyebrow>Para quem</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" delay={100}>
            Talvez você esteja <Accent>aqui</Accent>.
          </Reveal>
        </div>
        <div className="cards3">
          {audience.map((a, i) => (
            <Reveal as="article" key={a.title} delay={i * 120} className="card">
              <span className="tag">{a.tag}</span>
              <h3 className="h3">{a.title}</h3>
              <p>{a.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Áreas de atuação (lista numerada expansível) ──────────── */
export function Areas() {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <section id="atuacao" className="section">
      <div className="container split">
        <div className="split__aside">
          <Reveal><Eyebrow>Áreas de atuação</Eyebrow></Reveal>
          <Reveal as="h2" className="h2" delay={100}>
            Cada tratamento começa por uma avaliação <Accent>cuidadosa</Accent> do seu caso.
          </Reveal>
          <Reveal as="p" className="muted" delay={200}>
            A indicação de qualquer tratamento é definida depois da avaliação e dos exames. Toque em uma área para saber
            como funciona o planejamento.
          </Reveal>
        </div>
        <ol className="areas">
          {areas.map((a, i) => {
            const isOpen = open === i
            return (
              <Reveal as="li" key={a.title} delay={i * 70} className={`area${isOpen ? ' area--open' : ''}`}>
                <h3>
                  <button
                    className="area__btn"
                    aria-expanded={isOpen}
                    aria-controls={`${base}-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="area__n">{pad(i)}</span>
                    <span className="area__text">
                      <span className="area__title">{a.title}</span>
                      <span className="area__line">{a.line}</span>
                    </span>
                    <span className="area__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${base}-${i}`} className="area__panel" role="region" hidden={!isOpen}>
                  <p>{a.detail}</p>
                </div>
              </Reveal>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ── Primeira consulta ─────────────────────────────────────── */
export function FirstVisit() {
  return (
    <section id="consulta" className="section section--sand">
      <div className="container">
        <div className="section__head section__head--row">
          <div>
            <Reveal><Eyebrow>Primeira consulta</Eyebrow></Reveal>
            <Reveal as="h2" className="h2 h2--xl" delay={100}>
              Sem pressa, sem decisão <Accent>no impulso</Accent>.
            </Reveal>
          </div>
          <Reveal delay={200}><WhatsAppButton>Agendar avaliação</WhatsAppButton></Reveal>
        </div>
        <ol className="steps">
          {firstVisit.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 140} className="step">
              <div className="step__top">
                <span className="step__n">{pad(i)}</span>
                <span className="step__line" aria-hidden="true" />
              </div>
              <h3 className="h3">{s.title}</h3>
              <p>{s.text}</p>
              <p className="step__take"><span>O que você leva</span>{s.takeaway}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ── Estrutura e planejamento ──────────────────────────────── */
export function Structure() {
  return (
    <section className="section">
      <div className="container">
        <div className="split split--center">
          <div className="split__aside">
            <Reveal><Eyebrow>Estrutura</Eyebrow></Reveal>
            <Reveal as="h2" className="h2" delay={100}>
              O que sustenta um <Accent>bom planejamento</Accent>.
            </Reveal>
            <Reveal as="p" className="muted" delay={200}>
              Ferramentas e rotinas que existem para uma coisa: você entender o seu caso antes de decidir.
            </Reveal>
          </div>
          <Reveal delay={150} className="structure__photo">
            <Placeholder label="Consultório" hint="Sala reservada, luz natural" className="ph--fill" />
          </Reveal>
        </div>
        <ul className="grid6">
          {structure.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 3) * 90} className="grid6__item">
              <span className="grid6__n">{pad(i)}</span>
              <span className="grid6__label">{s.label}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Equipe ────────────────────────────────────────────────── */
export function Team() {
  const c = useClinic()
  const lead = team.find((t) => t.lead)!
  const others = team.filter((t) => !t.lead)
  return (
    <section id="equipe" className="section section--dark">
      <div className="container">
        <div className="lead-doc">
          <Reveal className="lead-doc__photo">
            <Placeholder label={c.techLead.name} hint="Retrato simples, fundo neutro, roupa da clínica" className="ph--fill ph--dark" />
          </Reveal>
          <div className="lead-doc__copy">
            <Reveal><Eyebrow light>Quem cuida de você</Eyebrow></Reveal>
            <Reveal as="h2" className="h2 h2--light" delay={100}>
              {c.techLead.name}
            </Reveal>
            <Reveal as="p" className="lead-doc__role" delay={160}>{lead.role}</Reveal>
            <Reveal as="blockquote" className="lead-doc__quote" delay={220}>
              “Prefiro uma primeira consulta longa a uma decisão apressada. Quando o paciente entende o próprio caso, ele
              escolhe melhor, e o tratamento anda melhor.”
            </Reveal>
            <Reveal as="ul" className="chips" delay={280}>
              <li>{c.techLead.cro}</li>
              <li>Responsável técnica</li>
              <li>Implantes e reabilitação oral</li>
            </Reveal>
          </div>
        </div>
        <ul className="team">
          {others.map((p, i) => (
            <Reveal as="li" key={i} delay={i * 100} className="team__card">
              <Placeholder label="Retrato" hint="Fundo neutro" className="ph--portrait ph--dark" />
              <h3>{p.name}</h3>
              <p>{p.role}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Ambiente (galeria) ────────────────────────────────────── */
export function Gallery() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head section__head--row">
          <div>
            <Reveal><Eyebrow>O espaço</Eyebrow></Reveal>
            <Reveal as="h2" className="h2" delay={100}>
              Mais perto de uma casa do que de um <Accent>consultório</Accent>.
            </Reveal>
          </div>
        </div>
        <div className="mosaic">
          {gallery.map((g, i) => (
            <Reveal key={g.caption} delay={i * 80} className={`mosaic__item ${g.span ? `mosaic__item--${g.span}` : ''}`}>
              <Placeholder label={g.caption} hint={g.hint} className="ph--fill" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Avaliações ────────────────────────────────────────────── */
export function Reviews() {
  const c = useClinic()
  const { ref, value } = useCountUp<HTMLDivElement>(c.reviewCount)
  return (
    <section id="avaliacoes" className="section section--dark reviews">
      <div className="container reviews__inner" ref={ref}>
        <div className="reviews__score">
          <span className="reviews__big">{c.rating}</span>
          <div>
            <Stars className="stars--lg" />
            <span className="sr-only">Nota {c.rating} de 5 no Google</span>
            <p className="reviews__src">Google · perfil público</p>
          </div>
        </div>
        <div className="reviews__copy">
          <p className="reviews__text">
            <span className="tabular">{value}</span> pacientes avaliaram a {fullName(c)} no Google.
          </p>
          <a className="link-light" href={reviewsUrl(c)} target="_blank" rel="noopener">
            Ler as avaliações no Google <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── Chamada final ─────────────────────────────────────────── */
export function FinalCta() {
  return (
    <section className="final">
      <div className="container">
        <Reveal as="h2" className="final__title">
          Agende sua <Accent>avaliação</Accent>.
        </Reveal>
        <Reveal as="p" className="lead final__lead" delay={120}>
          A mensagem já vai pronta. A equipe responde com os horários disponíveis.
        </Reveal>
        <Reveal delay={200}><WhatsAppButton className="btn--lg" /></Reveal>
      </div>
    </section>
  )
}
