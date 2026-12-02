# Clínica Aurora Odontologia — landing page

React 19 + TypeScript + Vite. Sem dependências de UI: CSS puro com variáveis.

```bash
npm install
npm run dev            # desenvolvimento
npm run build          # build de produção em dist/
npm run build:single   # um único index.html em dist-single/ (demo/preview)
npm run fotos          # baixa as fotos para src/assets/photos (deixa de depender do Unsplash)
npm run og             # gera public/og.jpg, a imagem de compartilhamento (requer Python + Pillow)
```

Configuração em `.env`: `VITE_SITE_URL` (endereço público, usado no canonical e na imagem de compartilhamento) e `VITE_GA_ID` (Google Analytics 4; vazio = sem medição e sem aviso de cookies).

## Portfólio: site-modelo e prévias para clínicas

O site roda em três modos (`MODE` em `src/config/clinic.ts`):

- **demo** (padrão): a Clínica Aurora, fictícia. Uma faixa no topo diz que é um site-modelo da Kyberno Atelier, e os botões de agendar abrem um aviso explicando o que fazem num site real, com o botão "Quero um site assim".
- **prévia**: abra **`/?gerar`**, preencha os dados da clínica que vai receber o link e copie. Ela vê o site com o próprio nome; se você informar o WhatsApp dela, os botões abrem o WhatsApp da própria clínica. Campos em branco somem do site (nota, CRO, equipe, horário…). A faixa diz "Prévia feita pela Kyberno Atelier para a [clínica]".
- **live**: site entregue a um cliente. Sem faixa, sem aviso, com dados para o Google. Mude `MODE` para `'live'`, preencha `defaults` e use `VITE_ROBOTS=index, follow`.

Contato das clínicas interessadas: `src/config/portfolio.ts` (`whatsapp` vazio = abre e-mail para `contato@kyberno.com.br`).

O portfólio fica fora do Google (`noindex`), para a clínica fictícia não aparecer em buscas.

## Onde mexer

| Arquivo | O que tem |
|---|---|
| `src/config/clinic.ts` | Dados da clínica (nome, endereço, nota, WhatsApp, horários, CRO). Trocar por cliente. |
| `src/config/content.ts` | Todos os textos: diferenciais, público, áreas, etapas, estrutura, equipe, FAQ. |
| `src/config/photos.json` | Fotos (ids do Unsplash) e larguras. Fotos locais em `src/assets/photos` têm prioridade. |
| `src/lib/analytics.ts` | Medição: evento `generate_lead` em todo clique de WhatsApp e `get_directions` no Maps. |
| `src/styles/tokens.css` | Design tokens: cores, tipografia, espaço, raios, sombra, movimento. |
| `src/styles/global.css` | Base, componentes e seções. |
| `src/components/` | `Header`, `Hero`, `Sections` (blocos do meio), `Contact` (FAQ, localização, rodapé, botão flutuante). |

## Parâmetros de URL do demo

Sobrescrevem `clinic.ts` sem rebuild:

`?nome=Clínica Sol Odontologia&cidade=Criciúma&uf=SC&endereco=Rua X, 100&bairro=Centro&nota=4,8&avaliacoes=210&whatsapp=48999990000&horario=Seg a sex, 8h às 18h&sabado=Sábado, 8h às 12h&rt=Dr. Fulano&cro_rt=CRO-SC 12345&cro=CRO-SC EPAO 1234&cor=aurora`

A última palavra de `nome` vai em itálico na cor de destaque. `cor=aurora` troca o bronze pelo tom de amanhecer (#A8714F).

## Ordem da página

Navegação fixa (marca a seção atual) · abertura · manifesto com notas de margem · "Qual é o seu caso?" (abas por perfil) · áreas de atuação (índice expansível) · primeira consulta (linha do horizonte) · responsável técnica · o espaço (faixa com rolagem) · avaliações (medidor em arco) · dúvidas (mestre-detalhe) · localização (mapa com painel) · chamada final · rodapé com CRO · WhatsApp flutuante após 60% da primeira tela.

Direção de arte, tokens e racional de cada seção: `DESIGN.md`. Tokens em `src/styles/tokens.css`.

## Movimento

Textos sobem 1 s ao entrar na tela, contador de avaliações, recuo de 14 px nas áreas ao passar o mouse. Tudo desligado com `prefers-reduced-motion`.

## Antes de publicar

### Dados da clínica (tudo em `src/config/clinic.ts`)

- [ ] WhatsApp real (`whatsapp` e `whatsappDisplay`). Ele também vai para os dados do Google.
- [ ] Inscrição da clínica no CRO (`clinicCro`) e nome + CRO do responsável técnico (`techLead`).
- [ ] Nota e número de avaliações (`rating`, `reviewCount`), conferidos no Google no dia.
- [ ] Horários: texto (`hoursWeek`, `hoursSat`) **e** `schedule`, que alimenta os dados do Google.
- [ ] Se mudar nome ou cidade: atualizar também as metas de compartilhamento em `index.html` e rodar `npm run og`.

### Fotos

- [ ] Trocar as fotos do Unsplash pelas reais: colocar em `src/assets/photos` como `hero-600.jpg`, `hero-900.jpg`, `hero-1400.jpg` (idem `care`, `galeria-1` … `galeria-5`).
- [ ] Enquanto não houver fotos reais, rodar `npm run fotos` antes do deploy para servir as do Unsplash pelo próprio site.

### Medição

- [ ] Criar a propriedade GA4, pôr o ID em `VITE_GA_ID` e marcar `generate_lead` como evento-chave.

### Regras do CFO

- [ ] Fotos: ambiente, retratos, detalhes. Nada de antes/depois nem boca em close.
- [ ] Equipe: preencher `team` em `content.ts` com nomes e áreas reais ("especialidade" só com título registrado). Vazio, a seção mostra só a responsável técnica.
- [ ] Nenhum preço, parcelamento, desconto ou promessa de resultado.
