# Clínica Aurora Odontologia — landing page

React 19 + TypeScript + Vite. Sem dependências de UI: CSS puro com variáveis.

```bash
npm install
npm run dev            # desenvolvimento
npm run build          # build de produção em dist/
npm run build:single   # um único index.html em dist-single/ (demo/preview)
```

## Onde mexer

| Arquivo | O que tem |
|---|---|
| `src/config/clinic.ts` | Dados da clínica (nome, endereço, nota, WhatsApp, horários, CRO). Trocar por cliente. |
| `src/config/content.ts` | Todos os textos: diferenciais, público, áreas, etapas, estrutura, equipe, FAQ. |
| `src/styles/global.css` | Tokens (cores, fontes, espaçamentos) no topo; seções abaixo. |
| `src/components/` | `Header`, `Hero`, `Sections` (blocos do meio), `Contact` (FAQ, localização, rodapé, botão flutuante). |

## Parâmetros de URL do demo

Sobrescrevem `clinic.ts` sem rebuild:

`?nome=Clínica Sol Odontologia&cidade=Criciúma&uf=SC&endereco=Rua X, 100&bairro=Centro&nota=4,8&avaliacoes=210&whatsapp=48999990000&horario=Seg a sex, 8h às 18h&sabado=Sábado, 8h às 12h&rt=Dr. Fulano&cro_rt=CRO-SC 12345&cro=CRO-SC EPAO 1234&cor=aurora`

A última palavra de `nome` vai em itálico na cor de destaque. `cor=aurora` troca o bronze pelo tom de amanhecer (#A8714F).

## Ordem da página

Topo com endereço e horário · navegação fixa · abertura · manifesto + diferenciais · para quem · áreas de atuação (expansíveis) · primeira consulta · estrutura · equipe · espaço (galeria) · avaliações (contador) · dúvidas · localização (mapa) · chamada final · rodapé com CRO · WhatsApp flutuante após 60% da primeira tela.

## Movimento

Textos sobem 1 s ao entrar na tela, contador de avaliações, recuo de 14 px nas áreas ao passar o mouse. Tudo desligado com `prefers-reduced-motion`.

## Antes de publicar (CFO)

- [ ] Trocar os espaços de foto (`Placeholder`) por fotos reais: ambiente, retratos, detalhes. Nada de antes/depois nem boca em close.
- [ ] Conferir nota e número de avaliações no Google no dia.
- [ ] Trocar WhatsApp, CRO da clínica e CRO do responsável técnico (hoje fictícios).
- [ ] Equipe: nomes reais e áreas de atuação ("especialidade" só com título registrado).
- [ ] Bloco "Estrutura" e citação da Dra.: confirmar com a clínica o que de fato existe e o que ela aceita assinar.
- [ ] Nenhum preço, parcelamento, desconto ou promessa de resultado.
