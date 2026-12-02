/**
 * Textos da página. Seguem o tom do briefing e as regras do CFO:
 * sem preço, sem promessa de resultado, sem superlativo, sem antes/depois,
 * "áreas de atuação" no lugar de "especialidade".
 */

export const nav = [
  { href: '#atuacao', label: 'Atuação' },
  { href: '#consulta', label: 'Primeira consulta' },
  { href: '#equipe', label: 'Equipe' },
  { href: '#avaliacoes', label: 'Avaliações' },
  { href: '#localizacao', label: 'Localização' },
]

export const heroLead =
  'Atendimento odontológico com planejamento individual: diagnóstico detalhado, conversa franca sobre cada opção e acompanhamento depois do tratamento.'

export const differentials = [
  {
    title: 'Primeira consulta longa',
    text: 'Um horário inteiro dedicado à avaliação e à conversa sobre as opções para o seu caso.',
  },
  {
    title: 'Planejamento com exames de imagem',
    text: 'Nenhuma proposta é feita antes dos exames. Você vê o que nós vemos.',
  },
  {
    title: 'A mesma equipe do início ao fim',
    text: 'Quem faz o diagnóstico acompanha o tratamento e os retornos.',
  },
  {
    title: 'Centro, com sábado de manhã',
    text: 'Endereço central e atendimento aos sábados de manhã, para quem tem a semana cheia.',
  },
]

export const audience = [
  {
    tag: 'Reabilitação',
    title: 'Perdeu dentes ou usa uma prótese antiga',
    text: 'Você quer voltar a mastigar e sorrir com conforto, mas tem receio de um procedimento longo ou de ser empurrado para um tratamento caro. Aqui, a primeira conversa é só sobre o seu caso, com as alternativas lado a lado.',
  },
  {
    tag: 'Estética',
    title: 'Quer cuidar do sorriso sem perder tempo',
    text: 'Agenda apertada e desconfiança de clínica “de promoção”. Consultas com horário marcado e respeitado, plano por escrito e nenhuma indicação feita antes da avaliação.',
  },
  {
    tag: 'Família',
    title: 'Está procurando uma clínica para os seus pais',
    text: 'Responsável técnica identificada, inscrição no CRO visível, endereço central e um canal direto para tirar dúvidas antes, durante e depois do tratamento.',
  },
]

export const areas = [
  {
    title: 'Implantodontia',
    line: 'Reposição de dentes com implantes, com indicação definida após a avaliação.',
    detail:
      'O planejamento começa pelos exames de imagem, que mostram a quantidade e a qualidade do osso disponível. A partir deles apresentamos as alternativas possíveis, as etapas e os prazos de cada uma.',
  },
  {
    title: 'Reabilitação oral',
    line: 'Planejamento para quem perdeu vários dentes ou usa próteses antigas.',
    detail:
      'Avaliamos mordida, mastigação e as próteses que você já usa. O plano pode combinar implantes, próteses e outros tratamentos, sempre explicado etapa por etapa.',
  },
  {
    title: 'Dentística e estética',
    line: 'Restaurações, clareamento e facetas, planejados a partir dos seus dentes.',
    detail:
      'Forma, cor e proporção são estudadas antes de qualquer procedimento. Você recebe uma explicação do que é possível no seu caso e do que não é indicado.',
  },
  {
    title: 'Ortodontia',
    line: 'Correção da posição dos dentes com aparelho fixo ou alinhadores.',
    detail:
      'A escolha entre aparelho fixo e alinhadores depende do caso e da sua rotina. Explicamos as diferenças de uso, de acompanhamento e de duração estimada.',
  },
  {
    title: 'Periodontia',
    line: 'Cuidado com a gengiva e com os tecidos que sustentam os dentes.',
    detail:
      'Gengiva que sangra, retração ou mobilidade dos dentes são sinais que pedem avaliação. O tratamento periodontal também prepara a boca para implantes e próteses.',
  },
  {
    title: 'Harmonização orofacial',
    line: 'Procedimentos na região da face, com indicação definida após a avaliação.',
    detail:
      'Feita por profissional habilitado, sempre depois de uma conversa sobre expectativas, limites e cuidados. Nem todo caso tem indicação, e dizemos isso com clareza.',
  },
]

export const firstVisit = [
  {
    title: 'Avaliação',
    text: 'Uma consulta longa, sem pressa. Ouvimos o que te trouxe, examinamos com calma e pedimos os exames de imagem necessários.',
    takeaway: 'Você sai sabendo o que foi observado e quais exames ainda faltam.',
  },
  {
    title: 'Planejamento',
    text: 'Com os exames em mãos, apresentamos as alternativas possíveis para o seu caso, com etapas e prazos. A decisão é sua, no seu tempo.',
    takeaway: 'Você recebe o plano por escrito para ler em casa e conversar com a família.',
  },
  {
    title: 'Acompanhamento',
    text: 'A mesma equipe do diagnóstico conduz o tratamento e os retornos. Dúvidas no meio do caminho vão direto para o nosso WhatsApp.',
    takeaway: 'Retornos agendados e orientações por escrito depois de cada etapa.',
  },
]

export const structure = [
  { label: 'Diagnóstico', title: 'Exames de imagem', text: 'Base de todo planejamento, antes de qualquer proposta.' },
  { label: 'Documentação', title: 'Fotografias clínicas', text: 'Registro do seu caso para comparar e explicar cada etapa.' },
  { label: 'Clareza', title: 'Plano por escrito', text: 'Etapas, prazos e alternativas para você ler com calma.' },
  { label: 'Biossegurança', title: 'Esterilização rastreada', text: 'Instrumentais esterilizados e identificados por lote.' },
  { label: 'Conforto', title: 'Consultórios reservados', text: 'Atendimento em sala fechada, sem pressa e sem plateia.' },
  { label: 'Continuidade', title: 'Retornos agendados', text: 'O acompanhamento já sai marcado ao fim do tratamento.' },
]

export const team = [
  { name: 'Dra. Helena Martins', role: 'Responsável técnica · Implantes e reabilitação oral', lead: true },
  { name: 'Nome do profissional', role: 'Área de atuação' },
  { name: 'Nome do profissional', role: 'Área de atuação' },
  { name: 'Nome do profissional', role: 'Área de atuação' },
]

export const gallery = [
  { caption: 'Recepção', hint: 'Luz natural, madeira clara', span: 'wide' },
  { caption: 'Consultório', hint: 'Sala reservada', span: 'tall' },
  { caption: 'Detalhes', hint: 'Mãos e materiais', span: '' },
  { caption: 'Sala de espera', hint: 'Poltronas e janelas', span: '' },
  { caption: 'Esterilização', hint: 'Área técnica', span: 'wide' },
]

export const faq = [
  {
    q: 'Como funciona a primeira consulta?',
    a: 'É uma consulta longa, dedicada à avaliação e à conversa. Ouvimos o que você sente e espera, fazemos o exame clínico e indicamos os exames de imagem necessários. Nenhum tratamento é proposto antes disso.',
  },
  {
    q: 'Preciso levar algum exame?',
    a: 'Se você tiver exames recentes, radiografias ou relatórios de outros dentistas, traga. Eles ajudam no planejamento. Se não tiver, a gente orienta quais fazer.',
  },
  {
    q: 'Vou sair da primeira consulta com um orçamento?',
    a: 'Você sai com um entendimento claro do seu caso. As alternativas de tratamento são apresentadas depois dos exames, no planejamento, por escrito, para você decidir com calma.',
  },
  {
    q: 'Posso levar alguém comigo?',
    a: 'Pode, e incentivamos. Muitos pacientes vêm com um filho, cônjuge ou amigo, principalmente quando o tratamento é de maior complexidade.',
  },
  {
    q: 'Vocês atendem aos sábados?',
    a: 'Sim, aos sábados de manhã. Os horários disponíveis são confirmados pelo WhatsApp no momento do agendamento.',
  },
  {
    q: 'Como faço para agendar?',
    a: 'Pelo WhatsApp. Basta tocar em “Agendar pelo WhatsApp” em qualquer ponto da página: a mensagem já vai pronta, e a equipe responde com os horários disponíveis.',
  },
]
