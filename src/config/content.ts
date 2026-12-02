/**
 * Textos da página. Tudo aqui sai do briefing da Clínica Aurora; nada de
 * depoimento, equipamento ou credencial inventada. Regras do CFO: sem preço,
 * sem promessa de resultado, sem superlativo, sem antes/depois, "áreas de
 * atuação" no lugar de "especialidade".
 */

import type { Clinic } from './clinic'

const allNav = [
  { href: '#atuacao', label: 'Atuação' },
  { href: '#consulta', label: 'Primeira consulta' },
  { href: '#equipe', label: 'Equipe', needs: (c: Clinic) => Boolean(c.techLead) },
  { href: '#avaliacoes', label: 'Avaliações', needs: (c: Clinic) => Boolean(c.rating) },
  { href: '#localizacao', label: 'Localização' },
]

/** Itens do menu: some o que não tem seção (equipe sem responsável, avaliações sem nota). */
export const navFor = (c: Clinic) => allNav.filter((n) => !n.needs || n.needs(c))

export const heroLead =
  'Atendimento odontológico com planejamento individual: diagnóstico detalhado, conversa franca sobre cada opção e acompanhamento depois do tratamento.'

/** Notas de margem do manifesto (diferenciais do briefing). */
export const differentials: { title: string; text: string; needsSaturday?: boolean }[] = [
  { title: 'Primeira consulta longa', text: 'dedicada à avaliação e à conversa sobre as opções.' },
  { title: 'Exames de imagem antes', text: 'de qualquer proposta de tratamento.' },
  { title: 'A mesma equipe', text: 'do diagnóstico ao acompanhamento.' },
  { title: 'Sábado de manhã', text: 'para quem tem a semana cheia.', needsSaturday: true },
]

/** Perfis do briefing: o que procuram e o que trava a decisão. */
export const audience = [
  {
    id: 'reabilitacao',
    tab: 'Perdi dentes ou uso prótese antiga',
    seeks: 'Voltar a mastigar e sorrir com conforto.',
    worry: 'Medo de um procedimento longo e receio de ser empurrado para um tratamento caro.',
    answer:
      'A primeira consulta é só sobre o seu caso. Depois dos exames, apresentamos as alternativas possíveis lado a lado, com etapas e prazos, e a decisão fica com você.',
  },
  {
    id: 'estetica',
    tab: 'Quero cuidar da estética do sorriso',
    seeks: 'Resultado natural e atendimento pontual.',
    worry: 'Pouco tempo e desconfiança de clínica “de promoção”.',
    answer:
      'Horário marcado e respeitado. Nenhuma indicação é feita antes da avaliação, e a conversa é sobre o que faz sentido para os seus dentes.',
  },
  {
    id: 'familia',
    tab: 'Estou pesquisando para meus pais',
    seeks: 'Uma clínica séria, perto e fácil de agendar.',
    worry: 'Não saber em quem confiar.',
    answer:
      'Clínica identificada, com responsável técnico e registro no CRO, endereço fácil de encontrar e agendamento direto pelo WhatsApp, com uma pessoa respondendo.',
  },
]

export const areas = [
  {
    title: 'Implantodontia',
    line: 'Reposição de dentes com implantes, com indicação definida após a avaliação.',
    detail:
      'O planejamento parte dos exames de imagem. A partir deles apresentamos as alternativas possíveis para o seu caso, com as etapas de cada uma.',
  },
  {
    title: 'Reabilitação oral',
    line: 'Para quem perdeu vários dentes ou usa próteses antigas.',
    detail:
      'Avaliamos mordida, mastigação e as próteses que você já usa antes de qualquer proposta. O plano é explicado etapa por etapa.',
  },
  {
    title: 'Dentística e estética',
    line: 'Restaurações, clareamento e facetas, planejados a partir dos seus dentes.',
    detail:
      'Forma, cor e proporção são estudadas antes do procedimento. Você recebe uma explicação clara do que é indicado no seu caso e do que não é.',
  },
  {
    title: 'Ortodontia',
    line: 'Correção da posição dos dentes com aparelho fixo ou alinhadores.',
    detail:
      'A escolha entre aparelho fixo e alinhadores depende do caso e da sua rotina. Explicamos as diferenças de uso e de acompanhamento de cada um.',
  },
  {
    title: 'Periodontia',
    line: 'Cuidado com a gengiva e com os tecidos que sustentam os dentes.',
    detail:
      'Gengiva que sangra, retração ou dentes com mobilidade pedem avaliação. O cuidado periodontal também prepara a boca para implantes e próteses.',
  },
  {
    title: 'Harmonização orofacial',
    line: 'Procedimentos na região da face, com indicação definida após a avaliação.',
    detail:
      'Sempre depois de uma conversa sobre expectativas e limites. Nem todo caso tem indicação, e isso é dito com clareza.',
  },
]

export const firstVisit = [
  {
    title: 'Avaliação',
    when: 'Primeira consulta',
    text: 'Uma consulta longa, sem pressa. Ouvimos o que te trouxe, examinamos com calma e indicamos os exames de imagem necessários.',
  },
  {
    title: 'Planejamento',
    when: 'Com os exames em mãos',
    text: 'Apresentamos as alternativas possíveis para o seu caso. Você pergunta, leva para casa, conversa com a família. A decisão é sua.',
  },
  {
    title: 'Acompanhamento',
    when: 'Durante e depois',
    text: 'A mesma equipe do diagnóstico conduz o tratamento e acompanha você depois dele.',
  },
]

/**
 * Demais profissionais. Fica vazio até a clínica enviar nomes e áreas reais;
 * a seção só lista quem estiver aqui.
 */
export const team: { name: string; role: string }[] = []

export const gallery = [
  { caption: 'Recepção', hint: 'luz natural, sem pessoas posando' },
  { caption: 'Consultório', hint: 'sala reservada' },
  { caption: 'Detalhes', hint: 'mãos e materiais' },
  { caption: 'Sala de espera', hint: 'poltronas, janela' },
  { caption: 'Ambiente', hint: 'madeira e luz natural' },
]

export const faq: { q: string; a: string; needsSaturday?: boolean }[] = [
  {
    q: 'Como funciona a primeira consulta?',
    a: 'É uma consulta longa, dedicada à avaliação e à conversa. Ouvimos o que você sente e espera, fazemos o exame clínico e indicamos os exames de imagem necessários. Nenhum tratamento é proposto antes disso.',
  },
  {
    q: 'Preciso levar algum exame?',
    a: 'Se tiver exames recentes, radiografias ou relatórios de outros dentistas, traga: eles ajudam no planejamento. Se não tiver, indicamos quais fazer.',
  },
  {
    q: 'Quando recebo as opções de tratamento?',
    a: 'Depois dos exames, na etapa de planejamento. As alternativas possíveis para o seu caso são apresentadas com calma, para você decidir sem pressa.',
  },
  {
    q: 'Posso levar alguém comigo?',
    a: 'Pode. Muitas pessoas vêm com um filho, cônjuge ou amigo, principalmente quando o tratamento é de maior complexidade.',
  },
  {
    q: 'Vocês atendem aos sábados?',
    a: 'Sim, aos sábados de manhã. Os horários disponíveis são confirmados pelo WhatsApp na hora do agendamento.',
    needsSaturday: true,
  },
  {
    q: 'Como faço para agendar?',
    a: 'Pelo WhatsApp. Toque em “Agendar pelo WhatsApp” em qualquer ponto da página: a mensagem já vai pronta e a equipe responde com os horários.',
  },
]
