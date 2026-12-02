import { useEffect, useState } from 'react'
import { analyticsEnabled, initAnalytics, readConsent, saveConsent } from '../lib/analytics'

/**
 * Aviso de cookies de medição (LGPD). Só aparece se houver VITE_GA_ID e a pessoa
 * ainda não tiver escolhido. Sem aceite, o Google Analytics não carrega.
 */
export function Consent() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const stop = initAnalytics()
    if (analyticsEnabled && readConsent() === null) setOpen(true)
    return stop
  }, [])

  if (!open) return null
  const choose = (v: 'granted' | 'denied') => {
    saveConsent(v)
    setOpen(false)
  }
  return (
    <div className="consent" role="dialog" aria-live="polite" aria-label="Cookies de medição">
      <p>
        Usamos cookies de medição para saber quantas pessoas agendam pelo site. Nada é usado para anúncios.
      </p>
      <div className="consent__actions">
        <button type="button" className="btn btn--secondary btn--sm" onClick={() => choose('denied')}>
          <span className="btn__inner">Recusar</span>
        </button>
        <button type="button" className="btn btn--primary btn--sm" onClick={() => choose('granted')}>
          <span className="btn__inner">Aceitar</span>
        </button>
      </div>
    </div>
  )
}
