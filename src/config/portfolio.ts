/**
 * Quem assina o portfólio e para onde vão os contatos das clínicas interessadas.
 * Preencha `whatsapp` (só dígitos, com DDD) para o botão "Quero um site assim"
 * abrir o WhatsApp. Vazio, ele abre um e-mail para `email`.
 */
export const portfolio = {
  brand: 'Kyberno Atelier',
  whatsapp: '31993715321',
  email: 'contato@kyberno.com.br',
}

export function contactUrl(clinicName?: string) {
  // Sem artigo antes do nome da clínica ("Instituto", "Consultório", "Espaço"...).
  const msg = clinicName
    ? `Oi, Lucas! Vi a prévia do site que você fez para nós (${clinicName}) e quero conversar.`
    : 'Oi, Lucas! Vi o site-modelo para clínicas e quero um assim para a minha.'
  if (portfolio.whatsapp) return `https://wa.me/55${portfolio.whatsapp}?text=${encodeURIComponent(msg)}`
  return `mailto:${portfolio.email}?subject=${encodeURIComponent('Site para minha clínica')}&body=${encodeURIComponent(msg)}`
}
