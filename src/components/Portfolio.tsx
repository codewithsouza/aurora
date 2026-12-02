import { useEffect, useRef, useState } from 'react'
import { DEMO_WA_EVENT, fullName, hasRealWhatsapp, whatsappMessage } from '../config/clinic'
import { contactUrl, portfolio } from '../config/portfolio'
import { Arrow, HorizonMark, useClinic, WhatsAppIcon } from './ui'

/**
 * Faixa no topo que apresenta o site como trabalho da Kyberno Atelier.
 * Não aparece no modo 'live' (site entregue a um cliente).
 */
export function PortfolioBar() {
  const c = useClinic()
  if (c.mode === 'live') return null
  const prospect = c.mode === 'prospect'
  return (
    <div className="pbar" role="region" aria-label={`Sobre este site: ${portfolio.brand}`}>
      <div className="wrap pbar__inner">
        <p className="pbar__text">
          <HorizonMark size={18} className="pbar__mark" />
          {prospect ? (
            <>
              <span className="pbar__full">
                Prévia feita pela <strong>{portfolio.brand}</strong> para: {fullName(c)}
                <span className="pbar__muted"> · fotos e textos de exemplo</span>
              </span>
              <span className="pbar__short"><span className="pbar__pre">Prévia por </span><strong>{portfolio.brand}</strong></span>
            </>
          ) : (
            <>
              <span className="pbar__full">
                Site-modelo da <strong>{portfolio.brand}</strong>
                <span className="pbar__muted"> · a Clínica Aurora é fictícia</span>
              </span>
              <span className="pbar__short"><span className="pbar__pre">Modelo por </span><strong>{portfolio.brand}</strong></span>
            </>
          )}
        </p>
        <a className="pbar__cta" href={contactUrl(prospect ? fullName(c) : undefined)} target="_blank" rel="noopener">
          <span className="pbar__cta-long">{prospect ? 'Quero este site' : 'Quero um site assim'}</span><span className="pbar__cta-short">Quero o meu</span> <Arrow />
        </a>
      </div>
    </div>
  )
}

/**
 * Na demo (ou numa prévia sem WhatsApp), o clique em "Agendar" abre este aviso
 * explicando o que o botão faz num site real, em vez de abrir um número inexistente.
 */
export function DemoNotice() {
  const c = useClinic()
  const [open, setOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const active = !hasRealWhatsapp(c)

  useEffect(() => {
    if (!active) return
    const onDemo = () => setOpen(true)
    window.addEventListener(DEMO_WA_EVENT, onDemo)
    return () => window.removeEventListener(DEMO_WA_EVENT, onDemo)
  }, [active])

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  if (!active) return null
  const prospect = c.mode === 'prospect'
  return (
    <dialog ref={dialog} className="notice" aria-labelledby="notice-t" onClose={() => setOpen(false)} onClick={(e) => e.target === dialog.current && setOpen(false)}>
      <div className="notice__body">
        <p className="notice__kicker">{prospect ? 'Prévia' : 'Site-modelo'}</p>
        <h2 id="notice-t" className="notice__title">Aqui o paciente cai direto no WhatsApp da clínica.</h2>
        <p>No site publicado, este botão abre o WhatsApp da clínica já com a mensagem escrita:</p>
        <blockquote className="notice__msg">
          <WhatsAppIcon size={16} />
          <span>{whatsappMessage(c)}</span>
        </blockquote>
        <p className="notice__small">
          São 10 pontos de agendamento ao longo da página, todos medidos: dá para saber quantas pessoas clicaram e de qual
          seção vieram.
        </p>
        <div className="notice__actions">
          <button type="button" className="btn btn--secondary" onClick={() => setOpen(false)}>
            <span className="btn__inner">Continuar vendo o site</span>
          </button>
          <a className="btn btn--primary" href={contactUrl(prospect ? fullName(c) : undefined)} target="_blank" rel="noopener">
            <span className="btn__inner"><span className="pbar__cta-long">{prospect ? 'Quero este site' : 'Quero um site assim'}</span><span className="pbar__cta-short">Quero o meu</span> <Arrow /></span>
          </a>
        </div>
      </div>
    </dialog>
  )
}
