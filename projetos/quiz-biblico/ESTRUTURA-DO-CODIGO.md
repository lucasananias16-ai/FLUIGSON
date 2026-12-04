# Estrutura do código: como um vídeo é montado

Tudo roda com `node`, a partir desta pasta (`projetos/quiz-biblico`). Não há editor de vídeo: uma página HTML é desenhada quadro a quadro no Chromium e o `ffmpeg` junta imagem e som.

## 1. O caminho de um vídeo

```
roteiro.js ──► narracao.js ──► narracao/*.wav + narracao.json (tempos de cada fala)
desafios.js ─┐                          │
art/*.js ────┼──► cenas.js ─────────────┤  cada cena lê os tempos da narração
             │    cenasPontas.js        │
             └──► video.js ──► montar() ┴──► _rascunho/video/<nome>.mp4
                                             <pasta>/legendas/<nome>.srt
                                             <pasta>/mapa-do-video.json
mapa ──► pacote-youtube.js ──► título, descrição com capítulos, tags
art  ──► thumbnail.js ───────► miniatura 1280 × 720
```

A narração vem **antes** da animação: a duração de cada fala decide o tempo de cada cena.

## 2. Pastas

| Pasta | O que tem |
|---|---|
| `src/vNN/` | O código de um vídeo: `roteiro.js`, `desafios.js`, `narracao.js`, `cenas.js`, `cenasPontas.js`, `video.js`, `thumbnail.js`, `pacote-youtube.js`. Versões novas do mesmo vídeo ganham sufixo: `video_v2.js`, `thumbnail_v2.js`, `pacote-youtube_v2.js` |
| `vNN-tema/` | O que o vídeo produz e guarda: `01-narrativa.md`, `narracao/` (WAV aprovados e `narracao.json`), `legendas/`, `mapa-do-video.json`, `youtube/` (miniatura, textos, `como-publicar.md`), `shorts/` (textos dos Shorts) |
| `src/anim/` | Motor de animação, compartilhado |
| `src/art/` | Desenhos, compartilhados. Um módulo por cenário (`polo.js`, `daniel.js`, `vespera.js`...) |
| `src/shorts/` | Shorts |
| `ferramentas/` | Conferências: `folha.js`, `conferir.js`, `semmud.js` |
| `regras/` | Regras do canal, do jeito que o dono mandou |
| `_rascunho/` | Vídeos renderizados, trechos, tomadas de voz, folhas. **Fora do repositório** |

## 3. O que é uma cena

Uma cena é um objeto devolvido por uma função `criar...()`:

```js
{
  dur,          // duração em segundos
  html,         // a página inicial (1920 × 1080), feita com stageHtml(css, body)
  frame(t),     // devolve a lista de mudanças do instante t: [{ id, style }, { id, html }]
  sons,         // efeitos: [{ t, tipo: 'plim' | 'acerto' | 'pouso' | 'sopro' | 'virada' | 'nota', ganho }]
                // um som pode ter `baixaTrilha: true` (abaixa a trilha, como a voz) ou `calaTrilha: true` (a trilha some enquanto ele toca)
  falas,        // narração: [{ t, id }]  → toca narracao/<id>.wav no instante t
  T,            // linha do tempo com nome: { pergunta, contagem, revela, resposta, saida, ... }
}
```

`frame(t)` precisa ser uma função pura do tempo: o mesmo `t` dá sempre a mesma imagem. É isso que permite renderizar cenas em paralelo, tirar fotos de qualquer instante e comparar versões.

A linha do tempo `T` é montada somando durações: `T.fimPergunta = T.pergunta + fala.dur`, `T.contagem = T.fimPergunta + 0.6`, `T.revela = T.contagem + CONT + 0.1` e assim por diante. Para encurtar uma cena, mexe-se nesses intervalos ou grava-se uma fala mais curta.

## 4. Os tipos de desafio

Ficam em `src/vNN/cenas.js`. Os nomes das funções são os mesmos em todos os vídeos:

| Função | Desafio | Como é feita |
|---|---|---|
| `criarAchar` | Achar o escondido | Cena própria. No modo `v2` abre o vídeo: o bichinho entra correndo no quadro 0, cronômetro de 5 s e o gancho depois da resposta |
| `criarContar` | Contar junto | Cena própria. Um número aparece a cada parte da fala da contagem |
| `criarEscolher(n)` | Três opções e o intruso | `criarCenaCards` |
| `criarSombra` | De quem é a sombra? | `criarCenaCards` com um painel. A sombra é sempre o desenho da opção certa |
| `criarFalta` | O que está faltando? | `criarCenaCards` com um painel |
| `criarSequencia` | O que vem depois? | `criarCenaCards` com a fila em cima |
| `criarComparar` | Maior ou menor | Cena própria, com régua |
| `criarDiferente` | Qual é o diferente? | Cena própria, quatro desenhos |
| `criarMemoria` | Cartas que trocam de lugar | Cena própria |
| `criarMostrar` + `criarLembrete` | "Quem sumiu?" e "quem chegou primeiro?" | Duas cenas seguidas, com o mesmo número: uma mostra, a outra pergunta (vídeos 21 v2, 23 e 24) |
| `criarCor` (Vídeo 25) | Qual é a cor? (T15) | Cena própria, duas opções. Abre o vídeo |
| `criarQuem` (Vídeo 26) | Pergunta de duas opções em balões | Cena própria. Abre o vídeo |
| `criarVerdade` (Vídeo 26) | É verdade ou é brincadeira? (T18) | Cena própria: balão de pensamento e dois botões |
| `criarEmbrulho` (Vídeo 27) | Adivinhar o presente pelo formato | Cena própria, duas opções. Abre o vídeo |
| `criarSom` (Vídeo 28) | Que som é esse? (T13) | Cena própria: o instrumento toca atrás da cortina. Os sons usam `baixaTrilha` |

`criarCenaCards` (`src/anim/cenaCards.js`) é a cena dos três cards: chegam virados e numerados, cada um vira quando a Tuti fala a opção, e na resposta os errados viram de costas e o certo gira e brilha. Opções úteis: `num` (número na faixa), `primeiraOpcao` (qual parte da fala é a primeira opção: **2** quando a pergunta tem duas frases), `tutiOpts` (`{ gorro: true }`), `layout`, `extra` (painel, sons e animações a mais), `entrada` e `saida` (cor do véu de transição).

Abertura e encerramento ficam em `cenasPontas.js`. Os vídeos do padrão novo não usam a abertura: começam direto no desafio 1.

## 5. Padrão novo (`src/anim/padraoNovo.js`)

- `comProgresso(cena, n)`: põe a barra "n/12" no alto, à direita, em qualquer cena.
- `criarRegancho({ nome, narrDir, id, palavra, fundo, n, tutiOpts, entrada, saida })`: cena curta entre desafios, com a Tuti no meio, uma palavra grande e confete. Serve para o gancho, a metade e o "só falta um".

## 6. Narração

`src/vNN/roteiro.js` tem o texto exato. `src/vNN/narracao.js` transforma o roteiro numa lista de falas e chama `narrar()` (`src/narrar.js`):

```bash
GOOGLE_APPLICATION_CREDENTIALS=<chave.json> node src/v25/narracao.js
```

```bash
GOOGLE_APPLICATION_CREDENTIALS=<chave.json> node src/v25/narracao.js v25_p4_pergunta --nova-tomada
```

- Cada fala vira `vNN-tema/narracao/<id>.wav`; os tempos vão para `narracao.json`. Falas que já existem não são gravadas de novo.
- De cada fala saem três tomadas e fica a que passa na conferência (duração, pausas) e tem a voz mais próxima da amostra aprovada.
- **Falas em partes** (`PARTES` no `narracao.js`): a pergunta com as três opções e a contagem são gravadas de uma vez e cortadas nas pausas. Uma pergunta comum tem 4 partes (pergunta e três opções). Uma pergunta com **duas frases** tem 5 partes, precisa de `perguntaVoz` com "!!..." entre as frases e de `primeiraOpcao: 2` na cena.
- Nomes: `vNN_pK_pergunta`, `vNN_pK_resposta`, `vNN_pK_contagem`, `vNN_pK_mostrar`. Falas de uma versão nova usam outro prefixo (`vNN_v2_...`, `vNN_v3_...`, `vNN_r2_...`), para as antigas continuarem valendo.

### Número de dentro e número na tela

O número `K` do nome do áudio é o "de dentro" e nunca muda. A posição no vídeo é outra coisa: fica em `roteiro.ordem` (vídeos 23 e 24), `roteiro.ordemV2` ou `roteiro.ordemV3`, no formato `{ número de dentro: número na tela }`. As cenas recebem `num` para mostrar o número certo na faixa. Um desafio que só existe na versão nova ganha um número de dentro novo (13, 14...), sem mexer nos antigos.

## 7. Montagem (`src/anim/montar.js`)

`src/vNN/video.js` exporta `roteiro()`, a lista `{ nome, criar(t0) }` na ordem do vídeo, e chama `montar()`:

```js
montar({ nome, pasta, roteiro: roteiro(), trechos, mapa, legendas, args, limite })
```

- Renderiza cada cena num trecho em `_rascunho/video/<trechos>/`, três de cada vez. Um trecho só é refeito se a cena mudou (ou com `--refazer`).
- Emenda os trechos, mixa voz, efeitos e trilha (composta em `anim/musica.js`), nivela o volume e grava o MP4.
- Gera a legenda `.srt` a partir do texto e dos tempos das falas, e o `mapa-do-video.json` com o início de cada cena. `mapa` troca o nome do arquivo do mapa quando o vídeo tem mais de uma versão.

Um vídeo de 5 a 6 minutos leva uns 10 minutos para renderizar. Rodar em segundo plano.

## 8. Arte

- Cada desenho é uma função que devolve SVG numa prancheta de 1000 × 1000, usando as peças de `src/kit.js` (`P`, `R`, `Ci`, `L`, `G`, `withOutline`, `shadow`).
- Cada módulo de cenário exporta os mesmos nomes (`fundoNeve`, `flocos`, `cenaAchar`, `cenaRenas`, `cenaComparar`, `cenaEncerramento`, `ESCONDERIJO`, `RENAS_X`, `CHAO`, `GRANDE`, `PEQUENO`) e os mesmos `id` dentro do SVG. Por isso um vídeo novo com o mesmo formato troca só o `require` do cenário. Os nomes vêm do primeiro vídeo de Natal: `cenaRenas` é "a cena do contar", seja de renas, meias ou ovelhas.
- A Tuti é `src/tuti.js` (poses) e `src/anim/tutiAnim.js` (animação: trilha de poses, pulos, boca seguindo a voz).
- Regras de desenho: no fim do `README.md`.

## 9. Miniatura e textos

- `src/thumb.js`: `letreiro()` (texto com contorno grosso), `gravar()` (grava em 1280 × 720). A miniatura é desenhada numa prancheta de 1920 × 1080.
- `src/vNN/pacote-youtube.js`: lê o mapa do vídeo e escreve título, descrição com capítulos e tags num `.txt`.

## 10. Shorts (`src/shorts/`)

- `gerar.js` tem a lista `SHORTS`. Cada item tem `id`, `pasta`, `criar()` e `textos` (título, descrição, tags).
- `tresEmUm.js` → `criarTresSombras()`: o Short nativo "3 em 1". Cada pergunta tem um `painel`: `'sombra'` (padrão), `'figura'`, `'contar'` ou `'texto'`; cada opção pode ter `escala` (mesmo desenho em outro tamanho) ou `texto` (um número). Uma pergunta pode ter duas opções em vez de três (o "verdade ou brincadeira" do `v26_short1`).
- `narracao.js`: falas comuns a todos os Shorts ("E agora?", "A última é difícil!", "Três!"...), gravadas em `shorts/narracao/`.
- `fundos.js`: cenários em pé (`neve`, `pasto`, `praia`, `sala`, `cozinha`).
- `molde.js` e `memoria.js`: o formato antigo (corte de uma pergunta do vídeo longo). Não usar em Shorts novos.

```bash
node src/shorts/gerar.js v25_short1 v25_short2 v25_short3
```

O MP4 sai em `_rascunho/video/shorts/` e os textos em `vNN-tema/shorts/`.

## 11. Ferramentas de conferência (`ferramentas/`)

```bash
node ferramentas/folha.js v25/video.js d4 "pergunta+1,contagem+3,revela+1.5"
```

```bash
node ferramentas/conferir.js v25/video.js v25-tema v25_nome_do_video
```

```bash
node ferramentas/semmud.js
```

```bash
node ferramentas/semmud.js --gravar v25/video.js
```

- `folha.js`: fotos de uma cena em instantes escolhidos, numa imagem só. Imprime a linha do tempo `T` da cena.
- `conferir.js`: volume, pico, tela preta, imagem parada, sincronia de cada fala e legendas contra a narração.
- `semmud.js`: compara as cenas de todos os vídeos com as digitais guardadas em `ferramentas/digitais.json`. Depois de aprovar um vídeo, registrar com `--gravar`. As digitais dependem do caminho da pasta do projeto: se o repositório estiver em outro lugar que não `/home/user/FLUIGSON`, todas aparecem como "MUDOU" sem que nada tenha mudado; nesse caso, conferir no commit anterior e regravar.

## 12. Banco de perguntas

`node src/banco.js` gera `banco-de-perguntas-usadas.md` a partir dos roteiros e das listas de desafios: uma linha por desafio de cada vídeo, na versão que vale, mais as falas de ligação. Rodar depois de cada vídeo exportado e consultar antes de fechar um roteiro novo.
