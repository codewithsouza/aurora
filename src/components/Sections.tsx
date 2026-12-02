import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { areas, audience, differentials, firstVisit, gallery, team } from '../config/content'
import { photos } from '../config/photos'
import { fullName, reviewsUrl } from '../config/clinic'
import { useCountUp, useInView } from '../hooks/motion'
import { Arrow, Frame, HorizonMark, Label, Reveal, Stars, useClinic, WhatsAppButton } from './ui'

/* ── Manifesto: frase grande + notas de margem ─────────────── */
export function Manifesto() {
  const c = useClinic()
  return (
    <section className="section manifesto" aria-labelledby="manifesto-t">
      <div className="wrap manifesto__grid">
        <Reveal as="h2" id="manifesto-t" className="manifesto__text">
          Decisão de saúde não se toma no impulso. Cada caso começa com tempo, exames e uma conversa franca sobre as
          opções.
        </Reveal>
        <ul className="margin-notes">
          {differentials.filter((d) => !d.needsSaturday || c.hoursSat).map((d, i) => (
            <Reveal as="li" key={d.title} delay={120 + i * 90}>
              <HorizonMark size={22} />
              <p><strong>{d.title}</strong> {d.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ── Para quem: seletor de perfil (abas) ───────────────────── */
export function Audience() {
  const [current, setCurrent] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const base = useId()
  const p = audience[current]

  const onKey = (e: KeyboardEvent) => {
    const dir = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!dir) return
    e.preventDefault()
    const next = (current + dir + audience.length) % audience.length
    setCurrent(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="section section--sand" aria-labelledby="publico-t">
      <div className="wrap">
        <Reveal as="h2" id="publico-t" className="h2 audience__title">Qual é o seu caso?</Reveal>
        <div className="audience">
          <div role="tablist" aria-orientation="vertical" aria-label="Perfis" className="audience__tabs" onKeyDown={onKey}>
            {audience.map((a, i) => (
              <button
                key={a.id}
                ref={(el) => { tabs.current[i] = el }}
                role="tab"
                id={`${base}-tab-${i}`}
                aria-selected={i === current}
                aria-controls={`${base}-panel`}
                tabIndex={i === current ? 0 : -1}
                onClick={() => setCurrent(i)}
                className="audience__tab"
              >
                {a.tab}
                <Arrow />
              </button>
            ))}
          </div>
          <div
            role="tabpanel"
            id={`${base}-panel`}
            aria-labelledby={`${base}-tab-${current}`}
            className="audience__panel"
            key={p.id}
          >
            <dl>
              <div><dt>O que você procura</dt><dd>{p.seeks}</dd></div>
              <div><dt>O que costuma pesar</dt><dd>{p.worry}</dd></div>
            </dl>
            <p className="audience__answer">{p.answer}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ── Áreas de atuação: índice expansível ───────────────────── */
export function Areas() {
  const [open, setOpen] = useState<number | null>(0)
  const base = useId()
  return (
    <section id="atuacao" className="section" aria-labelledby="atuacao-t">
      <div className="wrap index-layout">
        <div className="index-layout__head">
          <Label>Áreas de atuação</Label>
          <Reveal as="h2" id="atuacao-t" className="h2">
            Cada tratamento começa por uma avaliação cuidadosa do seu caso.
          </Reveal>
        </div>
        <ul className="index">
          {areas.map((a, i) => {
            const isOpen = open === i
            return (
              <li key={a.title} className={`index__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    className="index__btn"
                    aria-expanded={isOpen}
                    aria-controls={`${base}-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span className="index__title">{a.title}</span>
                    <span className="index__line">{a.line}</span>
                    <span className="index__toggle" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${base}-${i}`} className="index__panel" hidden={!isOpen}>
                  <p>{a.detail}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

/* ── Primeira consulta: o arco sobe no horizonte ───────────── */
export function FirstVisit() {
  const { ref, inView } = useInView<HTMLOListElement>(0.3)
  return (
    <section id="consulta" className="section section--sand" aria-labelledby="consulta-t">
      <div className="wrap">
        <div className="split-head">
          <Reveal as="h2" id="consulta-t" className="h2 h2--big">
            Sem pressa, <em>sem decisão no impulso</em>.
          </Reveal>
          <Reveal as="p" className="lead" delay={120}>
            A primeira consulta é longa e dedicada a entender o seu caso. Nenhuma proposta é feita antes dos exames de
            imagem.
          </Reveal>
        </div>
        <ol ref={ref} className={`dawn${inView ? ' is-in' : ''}`}>
          {firstVisit.map((s, i) => (
            <li key={s.title} className="dawn__step" style={{ '--i': i } as React.CSSProperties}>
              <svg className="dawn__arc" viewBox="0 0 120 60" aria-hidden="true">
                <path d={`M${60 - (22 + i * 16)} 60a${22 + i * 16} ${22 + i * 16} 0 0 1 ${2 * (22 + i * 16)} 0`} pathLength={1} />
              </svg>
              <p className="dawn__when">{s.when}</p>
              <h3 className="h3">{s.title}</h3>
              <p className="dawn__text">{s.text}</p>
            </li>
          ))}
        </ol>
        <Reveal className="dawn__cta" delay={200}>
          <WhatsAppButton>Agendar avaliação</WhatsAppButton>
        </Reveal>
      </div>
    </section>
  )
}

/* ── Responsável técnica + equipe ──────────────────────────── */
export function Team() {
  const c = useClinic()
  if (!c.techLead) return null
  const lead = c.techLead
  return (
    <section id="equipe" className="section section--dark" aria-labelledby="equipe-t">
      <div className="wrap lead-doc">
        <Reveal className="lead-doc__photo">
          <Frame label="Consultório" src={photos.care.src} srcSet={photos.care.srcSet} sizes="(max-width: 860px) 90vw, 40vw" tone="dark" caption={false} />
        </Reveal>
        <div className="lead-doc__copy">
          <Label className="label--light">Quem conduz o seu caso</Label>
          <Reveal as="h2" id="equipe-t" className="h2 lead-doc__name">{lead.name}</Reveal>
          <Reveal as="p" className="lead lead-doc__role" delay={100}>
            Responsável técnica pela {fullName(c)}.
            {c.focus && <> A clínica tem foco em {c.focus.toLowerCase()}.</>} A mesma equipe acompanha você do diagnóstico
            ao acompanhamento.
          </Reveal>
          <Reveal as="dl" className="credentials" delay={180}>
            {lead.cro && <div><dt>Registro profissional</dt><dd>{lead.cro}</dd></div>}
            {c.clinicCro && <div><dt>Inscrição da clínica</dt><dd>{c.clinicCro}</dd></div>}
            {c.focus && <div><dt>Foco da clínica</dt><dd>{c.focus}</dd></div>}
          </Reveal>
          {team.length > 0 && (
            <ul className="team-list">
              {team.map((p) => (
                <li key={p.name}><span>{p.name}</span><span>{p.role}</span></li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── O espaço: faixa horizontal com rolagem ────────────────── */
export function Gallery() {
  const track = useRef<HTMLUListElement>(null)
  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const item = el.querySelector('li')
    el.scrollBy({ left: dir * ((item?.clientWidth ?? 400) + 24), behavior: 'smooth' })
  }
  return (
    <section className="section gallery" aria-labelledby="espaco-t">
      <div className="wrap gallery__head">
        <Reveal as="h2" id="espaco-t" className="h2">O espaço</Reveal>
        <p className="gallery__note">Ambientes com luz natural e salas reservadas.</p>
        <div className="gallery__ctrl">
          <button type="button" className="icon-btn" onClick={() => scroll(-1)} aria-label="Foto anterior"><Arrow dir="left" /></button>
          <button type="button" className="icon-btn" onClick={() => scroll(1)} aria-label="Próxima foto"><Arrow /></button>
        </div>
      </div>
      <ul
        ref={track}
        className="gallery__track"
        tabIndex={0}
        aria-label="Fotos da clínica"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); scroll(1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); scroll(-1) }
        }}
      >
        {gallery.map((g, i) => (
          <li key={g.caption} className={i % 2 ? 'is-tall' : ''}>
            <Frame label={g.caption} src={photos.gallery[i].src} srcSet={photos.gallery[i].srcSet} sizes="(max-width: 640px) 70vw, 380px" />
          </li>
        ))}
      </ul>
    </section>
  )
}

/* ── Avaliações: medidor em arco ───────────────────────────── */
export function Reviews() {
  const c = useClinic()
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const count = useCountUp(c.reviewCount ?? 0, inView)
  if (!c.rating) return null
  const score = parseFloat(c.rating.replace(',', '.')) || 0
  const pct = Math.max(0, Math.min(1, score / 5))
  return (
    <section id="avaliacoes" className="section section--dark reviews" aria-labelledby="avaliacoes-t">
      <div ref={ref} className={`wrap reviews__grid${inView ? ' is-in' : ''}`}>
        <div className="gauge" style={{ '--pct': pct } as React.CSSProperties}>
          <svg viewBox="0 0 240 128" aria-hidden="true">
            <path className="gauge__track" d="M12 120a108 108 0 0 1 216 0" pathLength={1} />
            <path className="gauge__fill" d="M12 120a108 108 0 0 1 216 0" pathLength={1} />
            <path className="gauge__base" d="M0 120.5h240" />
          </svg>
          <p className="gauge__value">
            <span className="gauge__num">{c.rating}</span>
            <span className="sr-only"> de 5 no Google</span>
          </p>
        </div>
        <div className="reviews__copy">
          {c.reviewCount !== null ? (
            <h2 id="avaliacoes-t" className="reviews__text" aria-label={`${c.reviewCount} pacientes avaliaram a ${fullName(c)} no Google.`}>
              <span aria-hidden="true"><span className="tabular">{count}</span> pacientes avaliaram a {fullName(c)} no Google.</span>
            </h2>
          ) : (
            <h2 id="avaliacoes-t" className="reviews__text">Nota {c.rating} no Google.</h2>
          )}
          <p className="reviews__meta"><Stars /> Nota {c.rating} de 5, perfil público</p>
          <a className="link link--light" href={reviewsUrl(c)} target="_blank" rel="noopener">
            Ler as avaliações no Google <Arrow dir="up-right" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ── Chamada final: o horizonte ─────────────────────────────── */
export function FinalCta() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3)
  return (
    <section id="agendar" className={`final${inView ? ' is-in' : ''}`} aria-labelledby="final-t">
      <div ref={ref} className="wrap final__inner">
        <svg className="final__sun" viewBox="0 0 800 400" aria-hidden="true">
          <path d="M80 400a320 320 0 0 1 640 0" pathLength={1} />
        </svg>
        <h2 id="final-t" className="display final__title">Agende sua <em>avaliação</em>.</h2>
        <p className="lead final__lead">A mensagem já vai pronta. A equipe responde com os horários disponíveis.</p>
        <WhatsAppButton size="lg" />
      </div>
      <div className="final__line" aria-hidden="true" />
    </section>
  )
}
