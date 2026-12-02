import { useEffect } from 'react'
import { fullName } from '../config/clinic'
import { useClinic } from './ui'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const hhmm = (n: number) => `${String(Math.floor(n)).padStart(2, '0')}:${String(Math.round((n % 1) * 60)).padStart(2, '0')}`

/**
 * Dados estruturados (schema.org Dentist) gerados a partir de clinic.ts, para o
 * Google mostrar endereço, telefone e horário. Sem nota/avaliações: o Google não
 * aceita avaliações que o próprio site declara sobre si.
 */
export function StructuredData() {
  const c = useClinic()
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: fullName(c),
      url: import.meta.env.VITE_SITE_URL || undefined,
      image: import.meta.env.VITE_SITE_URL ? `${import.meta.env.VITE_SITE_URL}/og.jpg` : undefined,
      telephone: c.whatsapp ? `+55${c.whatsapp}` : undefined,
      address: {
        '@type': 'PostalAddress',
        streetAddress: c.street ?? undefined,
        addressLocality: c.city,
        addressRegion: c.uf,
        addressCountry: 'BR',
      },
      openingHoursSpecification: c.schedule
        .map((slot, i) => slot && { '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[i], opens: hhmm(slot[0]), closes: hhmm(slot[1]) })
        .filter(Boolean),
    }
    const el = document.createElement('script')
    el.type = 'application/ld+json'
    el.textContent = JSON.stringify(data)
    document.head.appendChild(el)
    return () => el.remove()
  }, [c])
  return null
}
