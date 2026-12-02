/**
 * Quem assina o portfólio e para onde vão os contatos das clínicas interessadas.
 * Preencha `whatsapp` (só dígitos, com DDD) para o botão "Quero um site assim"
 * abrir o WhatsApp. Vazio, ele abre um e-mail para `email`.
 */
export const portfolio = {
  brand: 'Kyberno Atelier',
  whatsapp: '',
  email: 'contato@kyberno.com.br',
}

export function contactUrl(clinicName?: string) {
  const msg = clinicName
    ? `Olá! Vi a prévia do site para a ${clinicName} e quero conversar sobre o site da minha clínica.`
    : 'Olá! Vi o site-modelo da Clínica Aurora e quero um site assim para a minha clínica.'
  if (portfolio.whatsapp) return `https://wa.me/55${portfolio.whatsapp}?text=${encodeURIComponent(msg)}`
  return `mailto:${portfolio.email}?subject=${encodeURIComponent('Site para minha clínica')}&body=${encodeURIComponent(msg)}`
}
