/**
 * Todos os dados da clínica ficam aqui. Para um novo cliente, troque este arquivo.
 * Para o demo, os campos marcados em URL_PARAMS podem ser sobrescritos pela URL:
 *   ?nome=Clínica%20Sol&cidade=Criciúma&uf=SC&nota=4,8&avaliacoes=210&whatsapp=48999990000&cor=aurora
 */

export type Accent = 'bronze' | 'aurora'

export interface Clinic {
  name: string
  /** Última palavra do nome, que vai em itálico na cor de destaque. */
  nameAccent: string
  street: string
  district: string
  city: string
  uf: string
  rating: string
  reviewCount: number
  whatsapp: string // só dígitos, com DDD, sem +55
  whatsappDisplay: string
  hoursWeek: string
  hoursSat: string
  techLead: { name: string; cro: string }
  clinicCro: string
  accent: Accent
}

export const defaults: Clinic = {
  name: 'Clínica Aurora',
  nameAccent: 'Odontologia',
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
  techLead: { name: 'Dra. Helena Martins', cro: 'CRO-SC 00000' },
  clinicCro: 'CRO-SC EPAO 0000',
  accent: 'bronze',
}

const URL_PARAMS: Record<string, (c: Clinic, v: string) => void> = {
  nome: (c, v) => {
    const parts = v.trim().split(/\s+/)
    if (parts.length > 1) {
      c.nameAccent = parts.pop()!
      c.name = parts.join(' ')
    } else c.name = v
  },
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
    const d = v.replace(/\D/g, '')
    c.whatsapp = d
    c.whatsappDisplay = d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : v
  },
  horario: (c, v) => (c.hoursWeek = v),
  sabado: (c, v) => (c.hoursSat = v),
  rt: (c, v) => (c.techLead.name = v),
  cro_rt: (c, v) => (c.techLead.cro = v),
  cro: (c, v) => (c.clinicCro = v),
  cor: (c, v) => (c.accent = v === 'aurora' ? 'aurora' : 'bronze'),
}

export function loadClinic(): Clinic {
  const c: Clinic = structuredClone(defaults)
  if (typeof window === 'undefined') return c
  const params = new URLSearchParams(window.location.search)
  params.forEach((value, key) => URL_PARAMS[key]?.(c, value))
  return c
}

export const fullName = (c: Clinic) => `${c.name} ${c.nameAccent}`

export const whatsappUrl = (c: Clinic) =>
  `https://wa.me/55${c.whatsapp}?text=${encodeURIComponent(
    `Olá! Vim pelo site da ${fullName(c)} e gostaria de agendar uma avaliação.`,
  )}`

export const addressLine = (c: Clinic) => `${c.street} – ${c.district}, ${c.city} · ${c.uf}`

export const mapsUrl = (c: Clinic) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${c.street} - ${c.district}, ${c.city} - ${c.uf}`,
  )}`

export const mapsEmbedUrl = (c: Clinic) =>
  `https://www.google.com/maps?q=${encodeURIComponent(
    `${c.street} - ${c.district}, ${c.city} - ${c.uf}`,
  )}&output=embed`

export const reviewsUrl = (c: Clinic) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${fullName(c)} ${c.city}`)}`
