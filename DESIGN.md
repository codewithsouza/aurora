# Aurora — direção de arte e design system

## 1. Auditoria da versão anterior

O que estava lá e foi removido por ser genérico ou "cara de IA":

| Padrão | Onde aparecia | Problema |
|---|---|---|
| Rótulo com tracinho + caixa alta antes de todo título | todas as seções | toda seção começava igual |
| Título com uma palavra em itálico colorido | 9 de 12 seções | o recurso deixou de ser marca e virou tique |
| Numeração 01/02/03 | diferenciais, áreas, etapas, estrutura | numerar o que não é sequência |
| Botões em pílula | todos | aparência de template |
| Grade de cards iguais | público, estrutura, equipe | "dezenas de pequenos cards" |
| Placeholders com gradiente | todas as fotos | gradiente decorativo |
| Citação da Dra. e itens de "Estrutura" | equipe, estrutura | texto inventado, não estava no briefing |
| Cards "Nome do profissional" | equipe | dado fictício exibido como conteúdo |

## 2. Princípios extraídos das referências

- **Zen**: grade editorial visível; fotos com passe-partout (moldura clara), como fotografias impressas; listas que se leem como índice de revista.
- **Dentologie**: blocos de cor chapada que mudam o clima da seção; serifa com itálico usado com parcimônia.
- **Beverly Hills Dental Arts**: um bloco escuro de contraste, foto e texto lado a lado, sensação de luxo sem ornamento.
- **Apa**: monocromia, muito respiro, fotografia como protagonista.
- **Herzel**: tom acolhedor, escala tipográfica grande na abertura, caminho direto para o agendamento.

## 3. Conceito: horizonte

"Aurora" é a luz no horizonte. A identidade nasce de duas formas simples:

- **a linha do horizonte**: um fio horizontal que organiza a página (divisores, linha do tempo, base dos títulos);
- **o arco**: meio círculo que "nasce" da linha. É a marca da clínica e aparece com função: o medidor da nota no Google e o avanço das etapas da primeira consulta.

Nada de ícone de dente, azul hospitalar ou sorriso de banco de imagem.

## 4. Tokens

Em `src/styles/tokens.css`.

| Token | Valor | Uso |
|---|---|---|
| `--bg` | #F4EFE7 marfim | fundo da página |
| `--surface` | #EBE3D6 areia | seções alternadas |
| `--surface-elevated` | #FBF8F3 branco quente | painéis sobre foto/mapa, molduras |
| `--primary` | #1E1B17 grafite quente | texto principal, botão principal, bloco escuro |
| `--secondary` | #5E574C pedra | texto secundário, rótulos (6,3:1 sobre marfim) |
| `--accent` | #8A6A43 bronze (ou #A8714F "aurora") | arco, itálicos de destaque, foco; só em tamanhos ≥ 24 px ou em traços |
| `--accent-ink` | #6F5434 | acento em texto pequeno (5,2:1) |
| `--border` | #D6CAB7 | fios e divisores |
| `--success` / `--warning` / `--danger` / `--info` | #4F6B4A / #9A6A1F / #9B3B2E / #3F5F6E | estados; tons terrosos coerentes com a paleta |

Tipografia: **Fraunces Light** para títulos (entrelinha 0,95, de 48 a 150 px), **Instrument Sans** para todo o resto.

| Papel | Fonte | Tamanho |
|---|---|---|
| display | Fraunces 300 | clamp(64 → 168 px) |
| h2 | Fraunces 300 | clamp(38 → 64 px) |
| h3 | Fraunces 300 | clamp(24 → 32 px) |
| corpo | Instrument Sans 400 | 17 px / 1,6 |
| corpo pequeno | Instrument Sans 400 | 15 px |
| rótulo | Instrument Sans 500 | 12 px, caixa alta, 0,18em (com moderação) |

Espaçamento em escala de 4 (`--s-1` … `--s-10`), raios de 2 e 4 px (nada de pílula), uma única sombra para elementos que flutuam, três durações de transição (150, 400, 1000 ms) e breakpoints em 640, 860 e 1080 px.

## 5. Composição por seção

Cada seção tem uma composição própria, sobre a mesma grade de 12 colunas:

1. **Abertura**: assimétrica; nome enorme à esquerda, foto emoldurada alta à direita, arco atrás.
2. **Manifesto**: uma frase grande e, na margem, os diferenciais como notas de rodapé de revista.
3. **Para quem**: seletor de perfil (abas); um perfil por vez, em layout de entrevista.
4. **Áreas de atuação**: índice expansível, como sumário de revista.
5. **Primeira consulta**: linha do horizonte com o arco subindo a cada etapa.
6. **Responsável técnica**: bloco escuro, retrato emoldurado, dados do CRO.
7. **O espaço**: faixa horizontal de fotos emolduradas com rolagem.
8. **Avaliações**: medidor em arco com a nota.
9. **Dúvidas**: lista e resposta lado a lado no desktop (mestre-detalhe); acordeão no celular.
10. **Localização**: mapa em largura total com painel flutuante.
11. **Chamada final**: o horizonte grande, o arco nascendo.

## 6. Movimento

Textos sobem em 1 s ao entrar na tela, o arco do medidor se desenha, os itens de atuação recuam 14 px ao passar o mouse, botões ganham um preenchimento que corre da esquerda e as abas trocam com um fade curto. Tudo é desligado com `prefers-reduced-motion`.

## 7. Exploração da primeira tela (etapa B)

Três direções desenhadas no canvas ("Exploração — abertura"):

| Direção | O que é | Por que sim | Por que não |
|---|---|---|---|
| **A · Horizonte** (em uso) | título à esquerda, foto emoldurada à direita | calma, legível | "título à esquerda, foto à direita" é o padrão mais confundível com template |
| B · Capa | foto em tela cheia, nome como manchete, chamadas de capa, faixa marfim | a única reconhecível de longe; é literalmente o "hotel boutique / revista" do briefing | depende de uma foto boa de verdade |
| C · Consultório aberto | trilho lateral, informação à mão | mais informação na primeira tela | trilho lateral numa landing page lê como painel de sistema e piora no celular |

A B chegou a ser implementada; o Lucas preferiu voltar para a A. A função `openStatus` (status "aberto agora" a partir de `schedule` em `clinic.ts`) ficou pronta no código, sem uso, caso queiram exibi-la.

## 8. Estados

| Estado | Onde | Como |
|---|---|---|
| Hover | botões, links, itens de índice, abas | preenchimento que corre da esquerda; recuo de 14 px |
| Foco | tudo que é clicável | contorno de 2 px em `--accent-ink` |
| Selecionado | aba de perfil, área aberta, pergunta atual, seção atual na navegação | recuo + texto em `--primary` + arco pequeno |
| Carregando | mapa | arco pulsando com o endereço e o link para o Google Maps; some quando o mapa carrega |
| Vazio | equipe | sem nomes cadastrados, a lista não aparece (nada de "Nome do profissional") |
| Carregando foto | todas as fotos | a hachura aparece primeiro e a foto entra com fade de 1 s |

## 9. Fotos

Provisórias, do Unsplash (licença Unsplash), em `src/config/photos.ts`. São ambientes genéricos, não da clínica: trocar pelas fotos reais antes de publicar. Nenhuma foto de pessoa é usada como se fosse da equipe; o espaço da responsável técnica mostra um detalhe do consultório até existir o retrato real.
