# Como fazer um vídeo, um Short ou uma versão nova

Roteiro de trabalho da sessão. Antes dele, leia `CLAUDE.md` (combinados) e `regras/README.md` (regras do canal). Para entender o código, `ESTRUTURA-DO-CODIGO.md`. Para saber em que pé estão os vídeos, `ESTADO-ATUAL.md`.

O molde mais atual de um vídeo longo é o **Vídeo 24 versão 2** (`src/v24/`, `video_v2.js`) para tema bíblico e o **Vídeo 22 versão 2** (`src/v22/`) para Natal.

## A. Vídeo longo novo

### 1. Proposta ("bora pro próximo vídeo")

1. Escolher o tema pela rotina (`ROTINA-DE-UPLOAD.md`) e pelo que já existe (`ESTADO-ATUAL.md`).
2. Montar os 12 desafios conferindo a **regra de variação** (`regras/regra-de-variacao-quizzito.md`) contra os dois vídeos anteriores na ordem de publicação e contra o `banco-de-perguntas-usadas.md`:
   - o tipo do desafio 1 não repete o dos 2 vídeos anteriores;
   - no máximo 2 posições com o mesmo tipo em relação a cada um dos 2 anteriores;
   - pelo menos 2 tipos que o vídeo anterior não usou;
   - o tipo do final é diferente do dos 2 anteriores;
   - nenhuma pergunta, trio de opções, resposta ou piada repetida;
   - a contagem varia de 3 a 7 e não repete a do vídeo anterior;
   - falas de ligação (gancho, metade, último, despedida) novas, e nenhuma da lista de aposentadas (seção F).
3. Escrever `vNN-tema/01-narrativa.md` com a tabela dos 12 desafios, as falas e a ideia da miniatura. Commit. Apresentar ao dono e **parar**.

### 2. Produção ("executa todas as etapas")

Sem pedir aprovação entre as etapas:

1. **Código do vídeo.** Copiar `src/` do molde para `src/vNN/` e trocar tema, textos e `require` do cenário. Criar o cenário em `src/art/` se for novo (mesmos nomes e `id` dos outros).
2. **Roteiro** (`roteiro.js`) e **desafios** (`desafios.js`).
3. **Narração.** `GOOGLE_APPLICATION_CREDENTIALS=<chave> node src/vNN/narracao.js`. Conferir no resultado a duração de cada fala e, no `narracao.json`, as partes das perguntas (cada opção costuma ter de 0,5 a 1 s).
4. **Ritmo do começo.** Listar o início de cada cena e conferir: desafio 1 começa até 0:02, com movimento no quadro 0 e cronômetro de **5 s**; gancho de **uma frase, até 4 s**; desafio 2 **começa até 0:20** e é rápido (contar junto ou cronômetro de 5 s). Se passar, encurtar a fala (regravar com texto menor) ou os intervalos da cena.
   ```bash
   node -e "const {emOrdem}=require('./src/anim/montar');for(const c of emOrdem(require('./src/vNN/video').roteiro()).lista)console.log(c.nome,c.t0.toFixed(1),c.dur.toFixed(1))"
   ```
5. **Folhas de conferência** com `node ferramentas/folha.js` e **olhar todas as cenas**: abertura no quadro 0, sombra, contar, cartas, final, encerramento e também as "iguais". Conferir a Tuti (gorro ou não), o número da faixa, a barra de progresso e se nada cobre o que a criança precisa ver.
6. **Render.** `node src/vNN/video.js`, em segundo plano (uns 10 minutos).
7. **Conferência do vídeo.** `node ferramentas/conferir.js vNN/video.js vNN-tema <nome>` tem de terminar em "tudo certo". `node ferramentas/semmud.js` tem de dar "sem mudanças" em todos os outros.
8. **Miniatura** (`thumbnail.js`), **diferente das outras do canal** (pedido do dono em 09/12, para o YouTube não tomar por cópia: mudar fundo, composição, lugar da palavra e pose, e não repetir recurso marcante da anterior, como a lupa): uma só, mostrando o desafio de abertura; estilo, cor de fundo e pose da Tuti diferentes das 2 anteriores; selo QUIZZITO no alto à esquerda; canto de baixo à direita livre. Olhar a imagem pronta.
9. **Textos** (`pacote-youtube.js`): título no padrão, primeiro parágrafo só deste vídeo, capítulos na ordem real.
10. **Guia** `vNN-tema/youtube/como-publicar.md`: arquivos, data e hora de agendamento, playlist.
11. **Três Shorts** (seção B). **Suspenso até 23/12/2026** pela estratégia de 09/12: até lá o vídeo sai sem Shorts, a não ser que o dono peça.
12. **Fechamento:** `node src/banco.js`; `node ferramentas/semmud.js --gravar vNN/video.js`; atualizar `ESTADO-ATUAL.md` e a lista de vídeos do `README.md`; commit e push.
13. **Drive e entrega** (seção D).

## B. Shorts

Regra: `regras/padrao-shorts-quizzito-v2.md`. Short nativo "3 em 1", 15 a 25 s, cronômetro de 3 s, loop, **um por dia às 17h**. Cada vídeo longo ganha **três**, com formatos diferentes entre si, chamados `vNN_short1`, `vNN_short2`, `vNN_short3`.

1. Escolher três formatos entre: de quem é a sombra, qual é o diferente, qual é o maior, o que não combina, conte rápido.
2. Registrar cada um em `SHORTS`, em `src/shorts/gerar.js`, copiando um item parecido (os do Vídeo 20 a 24 servem de molde). Usar o fundo e o gorro do tema.
3. Falas novas em `src/shorts/narracao.js` e `GOOGLE_APPLICATION_CREDENTIALS=<chave> node src/shorts/narracao.js`. Reaproveitar as comuns ("E agora?", "Três!", "O da direita!"...).
4. `node src/shorts/gerar.js vNN_short1 vNN_short2 vNN_short3`.
5. Olhar quadros do MP4 pronto e conferir o volume:
   ```bash
   mkdir -p _rascunho/folhas && ffmpeg -y -loglevel error -i _rascunho/video/shorts/vNN_short1.mp4 -vf "fps=1/2.4,scale=270:-1,tile=9x1" -frames:v 1 _rascunho/folhas/vNN_short1.png
   ```
   Conferir a resposta certa de cada rodada e, nos de contar, se o cronômetro não cobre o que se conta.

## C. Refazer um vídeo (versão nova)

Serve para trocar um vídeo agendado ou aplicar uma regra nova. **Não é do zero**: reaproveita cenas, arte, trilha e narração.

1. O vídeo antigo fica intocado. Tudo o que é novo ganha outro nome: `video_v2.js`, `thumbnail_v2.js`, `pacote-youtube_v2.js`, `como-publicar_v2.md`, arquivo final `..._v2.mp4`, trechos `trechos-vNNv2`, mapa `mapa-do-video_v2.json`.
2. No `roteiro.js`, acrescentar (sem apagar nada):
   - `ordemV2: { número de dentro: número na tela }`;
   - `r2: { ... }` com as falas novas. `gancho`, `metade`, `ultimo`, `encerramento` são as de ligação; `p<número na tela>_pergunta` e `p<número na tela>_resposta` trocam a fala daquele desafio;
   - desafios que só existem na versão nova, com números de dentro novos (13, 14...).
3. No `narracao.js`, gravar as falas de `r2` com o prefixo `vNN_r2_`.
4. Nas cenas, acrescentar **opções** que valem só na versão nova (`num`, `r2`, `idPergunta`, `idResposta`, `rapido`...), com o comportamento antigo como padrão. Depois de cada mudança, `node ferramentas/semmud.js vNN` tem de dar "sem mudanças".
5. Daí em diante é igual ao vídeo novo: ritmo, folhas, render, conferência, miniatura, textos, guia, banco, Drive.
6. No guia, explicar a troca no Studio: subir o novo, programar, conferir e só excluir o antigo depois de mostrar título, data e ID ao Claude.

Exemplos prontos: Vídeo 20 versão 3, Vídeos 21, 22 e 24 versão 2.

## D. Drive e entrega

- Pasta de cada vídeo: `Meu Drive > Pv > Nova pasta > NN. Tema` (ids em `ESTADO-ATUAL.md`). Vídeo novo: criar a pasta e uma subpasta `shorts`.
- Sobem daqui: miniatura, arquivo de título/descrição/tags, `.srt`, `como-publicar.md` e, na subpasta `shorts`, os textos dos Shorts. Enviar sem converter para formato do Google.
- **O MP4 não sobe daqui** (limite de uns 3 MB): mandar pela conversa e avisar que é para arrastar para a pasta.
- Mandar pela conversa todos os arquivos do pacote, com uma legenda curta.
- No fim, avisar no formato "vNN pronto" e listar o que o dono precisa fazer no Studio.

## E. O que conferir antes de entregar

- H.264 1080p 30 quadros por segundo; volume perto de −15,6 LUFS; pico abaixo de −0,5 dBFS.
- Nenhuma tela preta nem imagem parada por mais de 3 s.
- Cada fala no instante previsto (desvio de poucos milissegundos).
- Legendas com o mesmo texto da narração.
- Todas as cenas olhadas nas folhas.
- Vídeos antigos "sem mudanças".
- Dizer ao dono o que foi medido e o que só ele confirma (tom da voz, mixagem, gosto).

## F. Falas aposentadas

Não usar de novo:

- "Socorro! O ... fugiu!"
- "Você é demais!"
- "São doze desafios, e o último é o mais difícil de todos"
- "Agora vem um desafio surpresa!"
- "Metade! Você está indo muito bem!"
- "E agora, o último desafio! O mais difícil de todos!"
- "Vem jogar o próximo quiz comigo!"
- "Você tem olho bom!"
- "São doze brincadeiras, e a última é uma surpresa" / "Vem comigo?"
- "Está gostoso brincar com você!"
- "As cartas dançaram!"
- "Vem brincar comigo de novo!"

E cada fala de ligação já usada num vídeo (estão no fim do `banco-de-perguntas-usadas.md`) não volta em outro.

## G. Armadilhas já encontradas

- **Sombra errada.** A cena da sombra mostrava o desenho de outro vídeo (um guarda-chuva) em quatro vídeos seguidos, porque a cena foi copiada e ninguém olhou. Hoje a figura vem da opção certa, mas a lição vale: olhar **todas** as cenas.
- **Cards virando cedo.** Pergunta com duas frases sem `primeiraOpcao: 2` faz o primeiro card virar na segunda frase.
- **"Ué!" no começo da fala.** A voz corta errado frases que começam com "Ué!" ou "Ué,". Trocar por "Eita!", "Opa!", "Ih!".
- **Pausa no meio da frase.** A voz às vezes para onde não devia ("nascimento | de Jesus") e o corte das legendas erra. Conferir as legendas e, se preciso, indicar as pausas em `cortes`, no `roteiro.js`.
- **Lista falada antes das opções** ("bola, ursinho, bola...") confunde o corte em partes. Mostrar a lista na tela e deixar a fala curta.
- **Áudio de outro desafio.** Ao copiar cenas, os nomes dos áudios vêm junto. A conferência das legendas pega isso; a de sincronia sozinha não.
- **Coisas cobrindo coisas.** O número grande do contar em cima do que foi contado; o cronômetro em cima dos objetos nos Shorts de contar; a palavra do regancho em cima da barra; figuras atrás da faixa da pergunta (os primeiros 176 px); janela ou lua atrás dos cards.
- **Tuti sem gorro nas cenas de cards.** O gorro passa por `tutiOpts` em `criarCenaCards` e nos reganchos.
- **Efeito sonoro em cima da voz.** O sino de acerto toca antes da resposta, nunca junto.
- **Cobrança do Google Cloud.** Um erro 403 na narração foi cobrança desativada; o dono reativou e bastou repetir.
- **Desafio 2 depois de 0:20.** Quase sempre é o gancho ou a resposta do desafio 1 comprida demais. Encurtar o texto resolve mais que apertar intervalos.
- **Elemento que some.** Cada mudança de `style` troca o estilo inteiro do elemento. Se o estilo novo não repetir `position`, `left`, `top` e o tamanho, o desenho some ou fica gigante (aconteceu com o embrulho na abertura do Vídeo 27).
- **Movimento fora da batida.** Para algo se mexer junto com um som ritmado, o pico do movimento tem de cair no instante da nota (por exemplo `exp(-5 * fração da batida)`). `abs(sin)` dá zero na batida e o máximo no meio dela, e parece dessincronizado.
- **Som que o Claude não ouve.** Sons novos (instrumentos, musiquinhas) são mandados soltos ao dono antes do render; ele é quem diz se ficou bom.
- **História que não fecha.** Ao mudar a ordem, uma cena pode contradizer outra (a lareira acesa numa cena e "falta o fogo" no final). Reler o vídeo como história depois de reordenar.

## H. Para gastar menos

- Uma sessão por vídeo, começando por `CLAUDE.md`.
- Conferir por folhas, não quadro a quadro; o vídeo inteiro só no fim.
- Renderizar em segundo plano e adiantar miniatura, textos e guia enquanto isso.
