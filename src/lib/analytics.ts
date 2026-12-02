/**
 * Medição de agendamentos com Google Analytics 4.
 *
 * - Só existe se VITE_GA_ID estiver definido no .env.
 * - O script do GA só carrega depois que a pessoa aceita no aviso de cookies (LGPD).
 * - Um único listener registra todos os cliques em links de WhatsApp e do Maps,
 *   com a seção de onde veio o clique, sem precisar mexer em cada botão.
 *
 * Eventos enviados:
 *   generate_lead  { method: 'whatsapp', section }   clique em qualquer link wa.me
 *   get_directions { section }                       clique em "Como chegar" / Maps
 * No GA4, marque generate_lead como evento-chave para contar agendamentos.
 */

const GA_ID = import.meta.env.VITE_GA_ID as string | undefined
const KEY = 'aurora-consent'

type Consent = 'granted' | 'denied' | null

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

export const analyticsEnabled = Boolean(GA_ID)

export function readConsent(): Consent {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export function saveConsent(v: 'granted' | 'denied') {
  try {
    localStorage.setItem(KEY, v)
  } catch {
    /* navegação privada: vale só para esta visita */
  }
  if (v === 'granted') loadGa()
}

let loaded = false
function loadGa() {
  if (!GA_ID || loaded) return
  loaded = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { anonymize_ip: true })
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(s)
}

function track(event: string, params: Record<string, string>) {
  if (window.gtag) window.gtag('event', event, params)
}

/** Chamar uma vez no início do app. */
export function initAnalytics() {
  if (!GA_ID) return () => {}
  if (readConsent() === 'granted') loadGa()
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
    if (!a) return
    const section = a.closest('section[id], header, footer')?.id || a.closest('footer, header')?.tagName.toLowerCase() || 'flutuante'
    if (a.href.includes('wa.me/')) track('generate_lead', { method: 'whatsapp', section })
    else if (a.href.includes('google.com/maps')) track('get_directions', { section })
  }
  document.addEventListener('click', onClick, { capture: true })
  return () => document.removeEventListener('click', onClick, { capture: true })
}
