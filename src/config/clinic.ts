/**
 * Dados da clínica.
 *
 * O site funciona em três modos:
 *   - 'demo'     → a Clínica Aurora, fictícia. Peça de portfólio da Kyberno Atelier.
 *                  Os botões de agendar abrem um aviso explicando o que fariam num site real.
 *   - 'prospect' → prévia para uma clínica de verdade, montada pela URL (veja o gerador em ?gerar).
 *                  Só aparece o que foi informado no link; o resto some, nunca é inventado.
 *   - 'live'     → site entregue a um cliente. Mude MODE para 'live' e preencha `defaults`.
 */

export type Accent = 'bronze' | 'aurora'
export type Mode = 'demo' | 'prospect' | 'live'

/** Troque para 'live' quando este projeto virar o site de um cliente real. */
const MODE: Mode = 'demo'

export interface Clinic {
  mode: Mode
  name: string
  /** Última palavra do nome, que vai em itálico na cor de destaque. */
  nameAccent: string
  /** Foco da clínica, exibido na abertura. */
  focus: string | null
  street: string | null
  district: string | null
  city: string
  uf: string
  rating: string | null
  reviewCount: number | null
  whatsapp: string | null // só dígitos, com DDD, sem +55
  whatsappDisplay: string | null
  hoursWeek: string | null
  hoursSat: string | null
  /** Horário estruturado para os dados do Google. [abre, fecha] em horas; null = fechado. Índice 0 = domingo. */
  schedule: ([number, number] | null)[]
  techLead: { name: string; cro: string | null } | null
  clinicCro: string | null
  accent: Accent
}

export const defaults: Clinic = {
  mode: MODE,
  name: 'Clínica Aurora',
  nameAccent: 'Odontologia',
  focus: 'Implantes e reabilitação oral',
  street: 'Rua Bocaiúva, 2125',
  district: 'Centro',
  city: 'Florianópolis',
  uf: 'SC',
  rating: '4,9',
  reviewCount: 412,
  whatsapp: '48999990000',
  whatsappDisplay: '(48) 99999-0000',
  hoursWeek: 'Segunda a sexta, 8h às 19h',
  hoursSat: 'Sábado, 8h às 12h',
  schedule: [null, [8, 19], [8, 19], [8, 19], [8, 19], [8, 19], [8, 12]],
  techLead: { name: 'Dra. Helena Martins', cro: 'CRO-SC 00000' },
  clinicCro: 'CRO-SC EPAO 0000',
  accent: 'bronze',
}

/** Ponto de partida de uma prévia: só o texto-modelo, nenhum dado da Aurora. */
const blankProspect = (): Clinic => ({
  ...structuredClone(defaults),
  mode: 'prospect',
  focus: null,
  street: null,
  district: null,
  rating: null,
  reviewCount: null,
  whatsapp: null,
  whatsappDisplay: null,
  hoursWeek: null,
  hoursSat: null,
  schedule: [],
  techLead: null,
  clinicCro: null,
})

export const formatPhone = (d: string) =>
  d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : d.length === 10 ? `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}` : d

/** Parâmetros aceitos na URL. A mesma lista alimenta o gerador de links. */
export const URL_PARAMS: Record<string, (c: Clinic, v: string) => void> = {
  nome: (c, v) => {
    const parts = v.trim().split(/\s+/)
    if (parts.length > 1) {
      c.nameAccent = parts.pop()!
      c.name = parts.join(' ')
    } else {
      c.name = v.trim()
      c.nameAccent = ''
    }
  },
  foco: (c, v) => (c.focus = v),
  endereco: (c, v) => (c.street = v),
  bairro: (c, v) => (c.district = v),
  cidade: (c, v) => (c.city = v),
  uf: (c, v) => (c.uf = v.toUpperCase()),
  nota: (c, v) => (c.rating = v.replace('.', ',')),
  avaliacoes: (c, v) => {
    const n = parseInt(v, 10)
    if (!Number.isNaN(n)) c.reviewCount = n
  },
  whatsapp: (c, v) => {
    const d = v.replace(/\D/g, '').replace(/^55(?=\d{10,11}$)/, '')
    if (d.length >= 10) {
      c.whatsapp = d
      c.whatsappDisplay = formatPhone(d)
    }
  },
  horario: (c, v) => (c.hoursWeek = v),
  sabado: (c, v) => (c.hoursSat = v),
  rt: (c, v) => (c.techLead = { name: v, cro: c.techLead?.cro ?? null }),
  cro_rt: (c, v) => c.techLead && (c.techLead.cro = v),
  cro: (c, v) => (c.clinicCro = v),
  cor: (c, v) => (c.accent = v === 'aurora' ? 'aurora' : 'bronze'),
}

export function loadClinic(): Clinic {
  if (typeof window === 'undefined' || MODE === 'live') return structuredClone(defaults)
  const params = new URLSearchParams(window.location.search)
  if (!params.get('nome')) return structuredClone(defaults)
  const c = blankProspect()
  // rt antes de cro_rt
  ;['nome', 'foco', 'endereco', 'bairro', 'cidade', 'uf', 'nota', 'avaliacoes', 'whatsapp', 'horario', 'sabado', 'rt', 'cro_rt', 'cro', 'cor']
    .forEach((k) => {
      const v = params.get(k)
      if (v && v.trim()) URL_PARAMS[k](c, v.trim())
    })
  if (c.rating === null) c.reviewCount = null
  return c
}

export const fullName = (c: Clinic) => `${c.name}${c.nameAccent ? ` ${c.nameAccent}` : ''}`

/** Na demo, o WhatsApp é fictício: o clique abre um aviso em vez do número. */
export const hasRealWhatsapp = (c: Clinic) => Boolean(c.whatsapp) && c.mode !== 'demo'

// Sem artigo antes do nome: "Instituto", "Consultório" e "Espaço" não combinam com "da".
export const whatsappMessage = (_c: Clinic) => 'Olá! Vim pelo site de vocês e gostaria de agendar uma avaliação.'

export const whatsappUrl = (c: Clinic) =>
  c.whatsapp ? `https://wa.me/55${c.whatsapp}?text=${encodeURIComponent(whatsappMessage(c))}` : '#agendar'

/** Evento disparado quando alguém toca em "Agendar" num site sem WhatsApp real (demo/prévia). */
export const DEMO_WA_EVENT = 'aurora:demo-wa'

/**
 * Props de todo link de agendamento. Com WhatsApp real, abre o wa.me numa nova aba.
 * Sem ele, não navega: abre o aviso do site-modelo (não depende de interceptar cliques no documento).
 */
export function waLink(c: Clinic) {
  if (hasRealWhatsapp(c)) return { href: whatsappUrl(c), target: '_blank', rel: 'noopener', 'data-wa': '' } as const
  return {
    href: '#agendar',
    'data-wa': '',
    role: 'button',
    onClick: (e: { preventDefault(): void }) => {
      e.preventDefault()
      window.dispatchEvent(new Event(DEMO_WA_EVENT))
    },
  } as const
}

const place = (c: Clinic) => [c.street, c.district, `${c.city} - ${c.uf}`].filter(Boolean).join(', ')

export const addressLine = (c: Clinic) =>
  [c.street && c.district ? `${c.street} – ${c.district}` : c.street ?? c.district, `${c.city} · ${c.uf}`].filter(Boolean).join(', ')

export const mapsUrl = (c: Clinic) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.street ? place(c) : `${fullName(c)} ${c.city}`)}`

export const mapsEmbedUrl = (c: Clinic) =>
  `https://www.google.com/maps?q=${encodeURIComponent(c.street ? place(c) : `${fullName(c)}, ${c.city} - ${c.uf}`)}&output=embed`

export const reviewsUrl = (c: Clinic) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${fullName(c)} ${c.city}`)}`
