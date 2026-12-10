# Quiz Bíblico Infantil

> **Para começar uma sessão:** `CLAUDE.md` (combinados e mapa dos arquivos), `COMO-FAZER-UM-NOVO-VIDEO.md` (passo a passo), `ESTRUTURA-DO-CODIGO.md` (como o código monta um vídeo) e `ESTADO-ATUAL.md` (onde o trabalho parou). Este README guarda a história de cada vídeo e as regras de desenho.

Produção dos vídeos piloto do canal: quiz bíblico para crianças de 3 a 7 anos, apresentado pela mascote Tuti.
Roteiro de origem: documento "Roteiros dos vídeos piloto: Quiz Bíblico Infantil".

## Decisões de produção

| Tema | Decisão |
|---|---|
| Imagens | Desenhadas em vetor por código (estilo flat cartoon), sem IA de imagem |
| Narração | Google Cloud Text-to-Speech, voz Leda em pt-BR, no estilo animado (ênfase na pontuação do texto enviado à voz) |
| Trilha | Composta por código (`src/anim/musica.js`), sem direitos autorais |
| Dinâmica | Cards que viram: chegam virados e numerados, viram quando a Tuti fala cada opção e, na resposta, os errados viram de costas |
| Tempo para pensar | Contagem de 10 segundos entre a pergunta e a resposta |
| Publicação | Pacote pronto (MP4, thumbnail, título, descrição, tags, .srt) para subir manualmente no YouTube Studio |
| Ordem | Vídeo 1 (Arca de Noé) primeiro; ele vira o molde do Vídeo 2 (Davi e Golias) |

## Etapas (cada uma é validada antes da próxima)

### Vídeo 1 — Quiz da Arca de Noé

| Nº | Etapa | Situação |
|---|---|---|
| 1 | Narrativa final do Vídeo 1 | Aprovada |
| 2 | Tuti em 3 poses | Aprovada |
| 3 | Imagens das cenas e das opções | Aprovada |
| 4 | Narração | Aprovada: voz Leda no estilo animado |
| 5 | Animação e edição | Aprovada: vídeo de 4 min 15 s |
| 6 | Legendas | Aprovadas |
| 7 | Pacote do YouTube | Aprovado: thumbnail C e título com "Quiz Bíblico" |
| 8 | Publicação | Publicado no canal Quizzito. O passo a passo testado está em `v1-arca-de-noe/youtube/como-publicar.md` |

### Vídeo 2 — Desafios de Davi e Golias

Mascote, voz, trilha e sistema de animação são os do Vídeo 1.

| Nº | Etapa | Situação |
|---|---|---|
| 1 | Narrativa final | Aprovada |
| 2 | Imagens das cenas e das opções | Aprovada |
| 3 | Narração | Aprovada: a mesma voz do Vídeo 1 |
| 4 | Animação e edição | Aprovada: vídeo de 4 min 03 s |
| 5 | Legendas | Aprovadas |
| 6 | Pacote do YouTube | Aprovado: thumbnail no modelo C e título no formato do Vídeo 1 |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v2-davi-e-golias/youtube/como-publicar.md` |

As etapas 3 a 6 do Vídeo 2 foram conferidas e aprovadas pelo Claude, por decisão do dono do canal. A publicação continua manual.

### Vídeo 3 — Desafios do Natal de Jesus

Mascote, voz, trilha e sistema de animação são os dos Vídeos 1 e 2. Nove desafios, de tipos variados.

| Nº | Etapa | Situação |
|---|---|---|
| 1 | Narrativa final | Aprovada |
| 2 | Imagens das cenas e das opções | Aprovada |
| 3 | Narração | Aprovada: a mesma voz dos outros vídeos |
| 4 | Animação e edição | Aprovada: vídeo de 4 min 21 s |
| 5 | Legendas | Aprovadas |
| 6 | Pacote do YouTube | Aprovado: thumbnail no modelo C (noite de Natal) e título no formato dos outros |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v3-nascimento-de-jesus/youtube/como-publicar.md` |

### Vídeo 4 — Quiz do Papai Noel

Mascote, voz, trilha e sistema de animação são os dos outros vídeos; a Tuti aparece de gorro de Papai Noel. Oito desafios, de tipos variados.

| Nº | Etapa | Situação |
|---|---|---|
| 1 | Narrativa final | Aprovada (encerramento só de brincadeira, sombra do Papai Noel) |
| 2 | Imagens das cenas e das opções | Aprovada |
| 3 | Narração | Aprovada |
| 4 | Animação e edição | Aprovada: vídeo de 3 min 47 s |
| 5 | Legendas | Aprovadas |
| 6 | Pacote do YouTube | Aprovado: thumbnail no modelo C (dia de neve) e título "Quiz de Natal do Papai Noel…" |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v4-papai-noel/youtube/como-publicar.md` |

As etapas 2 a 7 do Vídeo 4 foram conferidas e aprovadas pelo Claude, por decisão do dono do canal.

### Vídeo 5 — Inglês com a Tuti: a Festa dos Animais

Vídeo educativo de inglês para crianças de 4 a 6 anos, no estilo de brincadeira: bichos que saem de caixas surpresa, gestos, o jogo "A Tuti diz" e jogos com cards. A narração mistura português e inglês, com vozes diferentes para a Tuti em cada língua e para cada bicho.

| Nº | Etapa | Situação |
|---|---|---|
| 1 | Narrativa final | Aprovada |
| 2 | Imagens das cenas e das opções | Aprovada |
| 3 | Narração | Aprovada (a pronúncia do inglês depende da conferência de quem ouvir) |
| 4 | Animação e edição | Aprovada: vídeo de 4 min 31 s |
| 5 | Legendas | Aprovadas |
| 6 | Pacote do YouTube | Aprovado: thumbnail no modelo C ("INGLÊS com a Tuti") e playlist nova "Inglês para Crianças" |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v5-ingles-animais/youtube/como-publicar.md` |

As etapas 2 a 7 do Vídeo 5 foram conferidas e aprovadas pelo Claude, por decisão do dono do canal.

### Vídeo 6 — Inglês com a Tuti: o Foguete (números de one a ten)

A Tuti, de capacete de astronauta, e o robô Bip treinam os números em inglês para a contagem regressiva do foguete. Mesma estrutura do Vídeo 5 (`src/v6/`, `art/espaco.js`, pasta `v6-ingles-numeros/`); o capacete é a opção `capacete` de `tuti.js`.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (4 min 19 s), legendas e pacote do YouTube | Aprovadas (2 a 6 pelo Claude, por decisão do dono do canal; a pronúncia do inglês depende de quem ouvir) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v6-ingles-numeros/youtube/como-publicar.md` |

### Vídeo 7 — Inglês com a Tuti: o Arco-Íris Sumiu (cores)

O mundo fica cinza e cada parte se pinta quando a criança diz a cor em inglês (red, yellow, blue, green, orange, purple). A Tuti usa boina de pintora (opção `boina` de `tuti.js`) e o amigo novo é o camaleão Leo. Código em `src/v7/` e `art/cores.js`; arquivos em `v7-ingles-cores/`.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (4 min 23 s), legendas e pacote do YouTube | Aprovadas (2 a 6 pelo Claude, por decisão do dono do canal; a pronúncia do inglês depende de quem ouvir) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v7-ingles-cores/youtube/como-publicar.md` |

### Vídeo 8 — Quiz de Natal 2: a Oficina dos Duendes

Segundo vídeo da série de Natal (plano em `SERIE-NATAL.md`). Usa as cenas do Vídeo 4 com o cenário da oficina (`art/oficina.js`) e dois desafios novos: a sequência e o par. Código em `src/v8/`; arquivos em `v8-natal-oficina/`.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (3 min 54 s), legendas e pacote do YouTube | Aprovadas (2 a 6 pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v8-natal-oficina/youtube/como-publicar.md` |

### Vídeo 9 — Quiz de Natal 3: a Árvore de Natal

Terceiro vídeo da série de Natal. Cenário da sala de casa (`art/sala.js`), com a árvore vazia na abertura e pronta, piscando, no encerramento; desafio novo "o diferente". Código em `src/v9/`; arquivos em `v9-natal-arvore/`.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (3 min 53 s), legendas e pacote do YouTube | Aprovadas (2 a 6 pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v9-natal-arvore/youtube/como-publicar.md` |

### Vídeo 10 — Quiz de Natal 4: as Renas e o Trenó

Quarto vídeo da série de Natal. Cenário do céu de noite sobre a cidade nevada (`art/ceuNatal.js`): a rena do nariz vermelho atrás da nuvem, as casinhas que acendem a janela ao serem contadas e o trenó que cruza o céu no encerramento. Código em `src/v10/`; arquivos em `v10-natal-renas/`.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (3 min 51 s), legendas e pacote do YouTube | Aprovadas (2 a 6 pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v10-natal-renas/youtube/como-publicar.md` |

### Vídeo 11 — Quiz de Natal 5: a Ceia e os Doces de Natal

Quinto e último vídeo da série de Natal. Cenário da cozinha e da mesa da ceia (`art/ceia.js`): o biscoito de gengibre atrás do panetone, as velas que acendem ao serem contadas e a mesa pronta, com as chamas tremendo, no encerramento. Código em `src/v11/`; arquivos em `v11-natal-ceia/`.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (3 min 51 s), legendas e pacote do YouTube | Aprovadas (2 a 6 pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v11-natal-ceia/youtube/como-publicar.md` |

### Vídeo 12 — Quiz de Natal 6: o Boneco de Neve

Primeiro vídeo de 12 desafios (5 min 33 s). Dia de neve ao ar livre (`art/neve.js`); desafio novo "o que está faltando" (o boneco sem chapéu). Código em `src/v12/`; arquivos em `v12-natal-boneco-neve/`. Agendado para quarta 18/11/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 33 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v12-natal-boneco-neve/youtube/como-publicar.md` |

### Vídeo 13 — Quiz Bíblico: Jonas e o Grande Peixe

12 desafios (5 min 32 s), na série Quiz Bíblico Infantil. Praia e fundo do mar (`art/mar.js`), Tuti sem gorro. Código em `src/v13/`; arquivos em `v13-biblico-jonas/`. Agendado para sexta 20/11/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 32 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v13-biblico-jonas/youtube/como-publicar.md` |

### Vídeo 14 — Jogo da Memória da Tuti

Série nova "Jogos da Tuti": 12 desafios de memória de cinco tipos (cartas que trocam, o que sumiu, de que cor era, quantos tinha, quem veio primeiro ou por último), 6 min 53 s. Nos tipos novos, a cena `dNa` mostra os desenhos e a `dN` faz a pergunta com um lembrete na faixa de cima. Código em `src/v14/`; arquivos em `v14-jogo-da-memoria/`. Agendado para sábado 21/11/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (6 min 53 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v14-jogo-da-memoria/youtube/como-publicar.md` |

### Vídeo 15 — Quiz de Natal 7: a Cartinha para o Papai Noel

12 desafios (5 min 26 s). A rua com neve e a caixa do correio para achar e contar, a sala de casa para as perguntas (`art/cartinha.js`); "o que está faltando" com o envelope sem selo. Código em `src/v15/`; arquivos em `v15-natal-cartinha/`. Agendado para segunda 23/11/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 26 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v15-natal-cartinha/youtube/como-publicar.md` |

### Vídeo 16 — Quiz Bíblico: a Criação do Mundo

12 desafios (5 min 26 s), na série Quiz Bíblico Infantil. Jardim de dia e céu da noite (`art/criacao.js`), Tuti sem gorro; "o que está faltando" com o céu da noite sem a lua. Código em `src/v16/`; arquivos em `v16-biblico-criacao/`. Agendado para quarta 25/11/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 26 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v16-biblico-criacao/youtube/como-publicar.md` |

### Vídeo 17 — Quiz de Natal 8: o Natal na Floresta

12 desafios (5 min 28 s). Clareira com neve e os bichinhos amigos da Tuti (coelho, esquilo e urso, em `art/floresta.js`); "o que está faltando" com o pinheiro sem a estrela. Código em `src/v17/`; arquivos em `v17-natal-floresta/`. Agendado para sexta 27/11/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 28 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v17-natal-floresta/youtube/como-publicar.md` |

### Vídeo 18 — Quiz das Estações do Ano

12 desafios (5 min 35 s), primeiro da série educativa "Aprendendo com a Tuti". A árvore das quatro estações e o parque (`art/estacoes.js`), Tuti sem gorro; a sequência é a ordem das estações e o "o que falta" é a praia sem o sol. Código em `src/v18/`; arquivos em `v18-estacoes/`. Agendado para quarta 02/12/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 35 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v18-estacoes/youtube/como-publicar.md` |

### Vídeo 19 — Quiz de Natal 9: o Natal no Verão

12 desafios (5 min 32 s), nono da série de Natal. A praia de Natal (`art/verao.js`): a árvore de Natal na areia, o Papai Noel de bermuda escondido atrás do guarda-sol, os castelos de areia e a água de coco; Tuti de gorro. O "o que falta" é a estrela da árvore e a sequência é a fila de conchas e estrelas-do-mar. Código em `src/v19/`; arquivos em `v19-natal-verao/`. Agendado para segunda 30/11/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 32 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v19-natal-verao/youtube/como-publicar.md` |

### Vídeo 20 — Quiz de Natal 10: o Natal no Polo Norte

12 desafios (5 min 30 s), décimo da série de Natal. O gelo do Polo Norte com a aurora no céu (`art/polo.js`): o iglu, o urso-polar, a foca, o pinguim de cachecol e a casinha do Papai Noel; Tuti de gorro. O "o que falta" é a chaminé da casinha, a sequência é floco e estrela e, no comparar, o urso grande fica à esquerda. Código em `src/v20/`; arquivos em `v20-natal-polo-norte/`. Agendado para sexta 04/12/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 30 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v20-natal-polo-norte/youtube/como-publicar.md` |

### Vídeo 21 — Quiz Bíblico: Daniel e os Leões

12 desafios (5 min 46 s), o primeiro que já nasce no padrão novo de 19/11/2026: começa no desafio 1 (o leãozinho fugindo), barra 1/12, reganchos, final com convite, título sem número e 3 miniaturas. Arte em `art/daniel.js`; as peças do padrão novo estão em `anim/padraoNovo.js`. Código em `src/v21/`; arquivos em `v21-biblico-daniel/`. Agendado para segunda 07/12/2026, 16h. Os Vídeos 16 a 20 têm uma versão 2 no mesmo padrão (`src/vNN/video_v2.js`).

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 46 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v21-biblico-daniel/youtube/como-publicar.md` |

### Vídeo 22 — Quiz de Natal: a Véspera de Natal

12 desafios (5 min 39 s), no padrão novo. A sala à noite (`art/vespera.js`): a lareira, a poltrona, as meias, o leite com biscoito e o pijama; Tuti de gorro. O "o que falta" é o fogo da lareira, a sequência é vela e sino e, no comparar, a meia grande fica à esquerda. Código em `src/v22/`; arquivos em `v22-natal-vespera/`. Agendado para quarta 09/12/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (5 min 39 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v22-natal-vespera/youtube/como-publicar.md` |

### Vídeo 23 — Quiz de Natal: os Reis Magos e a Estrela

12 brincadeiras (6 min 05 s), no padrão novo e com o roteiro variado: abre com a sombra do camelo, a ordem dos jogos é outra (`roteiro.ordem`), entram o "o que sumiu?", o "quem chegou primeiro?" e o "qual é o menor?", a memória tem três trocas e o tom é leve, de passeio. O deserto à noite está em `art/reis.js`; Tuti de gorro. Código em `src/v23/`; arquivos em `v23-natal-reis-magos/`. Agendado para sexta 11/12/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (6 min 05 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v23-natal-reis-magos/youtube/como-publicar.md` |

### Vídeo 24 — Quiz Bíblico: a Ovelhinha Perdida

12 brincadeiras (6 min 04 s), no padrão novo, com o roteiro variado e o tom leve do Vídeo 23: abre no "achar" (a ovelhinha saltita e se esconde), tem "quem chegou primeiro?", "o que sumiu?" e a memória com três trocas; a ordem está em `roteiro.ordem`. O pasto, o arbusto e o pastor estão em `art/ovelhaPerdida.js`; Tuti sem gorro. Código em `src/v24/`; arquivos em `v24-biblico-ovelha-perdida/`. Agendado para segunda 14/12/2026, 16h.

| Nº | Etapa | Situação |
|---|---|---|
| 1 a 6 | Narrativa, imagens, narração, animação (6 min 04 s), legendas e pacote do YouTube | Aprovadas (pelo Claude, por decisão do dono do canal) |
| 7 | Publicação | Pronto para subir. O passo a passo está em `v24-biblico-ovelha-perdida/youtube/como-publicar.md` |

### Vídeo 25 — Quiz de Natal: as Luzes de Natal

Cores e formas com as luzes e os enfeites da árvore. Primeiro vídeo com o tipo T15 (qual é a cor / qual é a forma): abre em "qual luz apagou?", com duas opções e cronômetro de 5 s. Conta até sete, tem o comparar que pede a menor e termina no "quem sumiu?". Miniatura única, roxa, "QUAL COR?". Arte nova em `src/art/luzes.js`. Três Shorts "3 em 1".

### Vídeo 26 — Quiz Bíblico: o Bebê Moisés no Cestinho

A história de Êxodo 2, só com a parte boa: o bebê escondido no cestinho, a irmã vigiando e a princesa cuidando. Abre em "quem está no cestinho?" (duas opções em balões, cronômetro de 5 s) e termina achando a Miriã atrás dos juncos. Primeiro vídeo com o tipo T18, "é verdade ou é brincadeira?" (`criarVerdade`), e com a "viagem": em cada regancho o cestinho aparece mais adiante no rio (`rio.fundoViagem`). Arte nova em `src/art/rio.js`. O Short `v26_short1` usa o formato de duas opções, que o `tresEmUm.js` passou a aceitar.

### Vídeo 27 — Quiz de Natal: os Presentes de Natal

A sala cheia de embrulhos. Abre adivinhando o presente pelo formato (`criarEmbrulho`: um embrulho em formato de bola pula no quadro 0, duas opções em balões, cronômetro de 5 s, o papel estoura na resposta). Sem tipo novo, de propósito. Termina nas cartas, com o presente da Tuti, que no encerramento se abre e mostra um ursinho. Arte nova em `src/art/presentes.js`. Lição da produção: numa cena que troca o estilo de um elemento a cada quadro, o estilo novo precisa repetir a posição, senão o elemento some.

### Vídeo 28 — Quiz de Natal: a Bandinha de Natal

Primeiro vídeo em que a criança responde pelo ouvido: o tipo T13, "que som é esse?" (`criarSom`), abre e fecha o vídeo, com o instrumento tocando atrás da cortina. Os instrumentos (sino, tambor, flauta, harpa) e a musiquinha do encerramento (`bandinha`) são sintetizados em `src/anim/sfx.js`. Dois recursos novos na mixagem (`src/anim/mix.js`): `baixaTrilha` (o som abaixa a trilha, como a voz) e `calaTrilha` (a trilha some enquanto o som toca). No encerramento cada instrumento tem o seu grupo (`i1` a `i4`) e se mexe no instante da batida. Arte nova em `src/art/banda.js`.

### Vídeo 32 — Quiz Bíblico: Zaqueu na Árvore

Primeiro vídeo feito pela estratégia de 09/12/2026 (`regras/estrategia-de-criacao-quizzito-2026-12-09.md`). Abre no "cadê o Zaqueu?", com ele já escondido na figueira no quadro 0 (`criarAchar`), e a miniatura é do estilo "CADÊ?", com lupa. Os desafios 3, 5 e 6 usam cronômetro de 7 s (`roteiro.contagemRapida`, passado como `contagem` para a cena). Tipo novo T19, com o corpo (`criarCorpo`): a Tuti conta "um, dois, três", o Zaqueu sobe um pedaço do tronco a cada número e não há certo nem errado. Termina no "verdade ou brincadeira", com o Zaqueu emburrado no balão e feliz na resposta. A última fala chama a Ovelhinha Perdida. Arte nova em `src/art/zaqueu.js` (rua, figueira, Zaqueu, Jesus, bichos e objetos). Sem Shorts. O número 32 é o da pasta do Drive, a pedido do dono.

### Vídeo 33 — Quiz Bíblico: os Cinco Pães e os Dois Peixinhos

Primeiro vídeo de **8 desafios** (teste de duração da estratégia de 09/12). A barra de progresso passou a aceitar o total do vídeo: `comProgresso(cena, n, total)` e `criarRegancho({ total })` em `src/anim/padraoNovo.js`, com 12 como padrão, de modo que os vídeos entregues não mudam. Abre em "o que tem na cestinha?" (`criarQuem`, com o paninho no lugar da tampa), tem o "cadê?" no desafio 4 e o desafio com o corpo é bater palmas (`criarCorpo`: duas mãos grandes se encontram a cada número). Arte nova em `src/art/paes.js` (lago, multidão, menino, cestinha, cestos, pizza, mão). A miniatura foi feita diferente das outras de propósito, a pedido do dono: fundo de bolinhas, sem raios e sem lupa, palavra embaixo. Sem Shorts.

### Vídeo 34 — Quiz Bíblico: Jesus Acalma a Tempestade

Segundo vídeo do teste do cronômetro de 7 s. Dois recursos novos, só neste vídeo. **O mar se mexe em todas as cenas:** `flocos(tG, calmo, opções)` de `src/art/tempestade.js` desenha a cada quadro as duas faixas de ondas, o barquinho e a chuva, e entra nas cenas de cards pelo `comNeve`. **O cenário vira no meio:** `roteiro.calmo` lista os desafios que acontecem com o mar calmo, e as cenas escolhem entre `fundoNeve` (tempestade) e `fundoCalmo`. Abre na comparação de ondas (`criarComparar`, já na tela no quadro 0), o desafio com o corpo é balançar (`criarCorpo`: o barco e a Tuti tombam para o lado da seta) e termina no "o que falta no céu", com o arco-íris. Cinco reganchos, um deles a virada ("calma!"). A miniatura é a única escura do canal. A capinha de chuva da Tuti, prevista no roteiro, não foi feita: pediria mexer no desenho compartilhado da Tuti. Sem Shorts.

### Vídeo 35 — Aprendendo com a Tuti: os Bichos da Fazenda

Educativo, segundo vídeo de 8 desafios. Abre em "de quem é o rabinho?": é a cena `criarQuem` com a porta do celeiro no lugar da cestinha (a porta sobe e o porquinho aparece; o rabinho, `rabo`, abana para fora da fresta). O desafio com o corpo é bater as asas (`criarCorpo`: as asas da galinha são dois grupos à parte, `asaE` e `asaD`, que giram a cada "có", e os braços da Tuti acompanham). A comparação tem o grande à esquerda (cavalo e pintinho). Termina no "verdade ou brincadeira", com a vaca de asinhas no balão. Os barulhos dos bichos são falados pela Tuti, sem efeito de som. Arte nova em `src/art/fazenda.js`. Lição da produção: o rabinho enrolado para cima parecia um número 9; ficou certo deitado, com a voltinha no meio. Sem Shorts.

### Vídeo 36 — Quiz Bíblico: José e a Túnica Colorida

Vídeo de base (12 desafios, 10 s), para comparar com os testes. Abre contando cores (`criarContar`, já na tela no quadro 0): a túnica é branca e cada faixa é um grupo (`p1` a `p5`) que ganha opacidade quando é contada; os números aparecem ao lado, cada um da cor da sua faixa. Dois cenários, com a mesma chave do Vídeo 34 (`roteiro.calmo`): a casa do José (`fundoNeve`) e o Egito (`fundoCalmo`). O desafio com o corpo é levantar o saco de trigo (`criarCorpo`). Traz de volta o "qual é a diferente?" e as cartas (do Vídeo 33) e a comparação com a resposta no menor (do Vídeo 32, com o grande à esquerda). Arte nova em `src/art/jose.js`; a túnica colorida do boneco é feita com faixas recortadas no formato da roupa (`faixasRoupa`). Sem Shorts.

### Vídeo 37 — Quiz Bíblico: o Bom Samaritano

Formato de base, como o José. Abre em "o que falta no joelho?" (`criarQuem`, a cena de duas opções em balões): o dodói (`dodoi`) pisca no joelho do moço, o curativo (`cestoB`) cai na resposta e o moço triste (`mocoT`) dá lugar ao feliz (`mocoF`). O desafio com o corpo é assoprar (`criarCorpo`): a cada "fuu" um ventinho sai da Tuti até o joelho e o dodói perde um terço da força. Dois cenários pela chave `roteiro.calmo`: a estrada, de dia, e a pousada, de tardinha; o contar das estrelas é de noite. Arte nova em `src/art/samaritano.js`. Lições da produção: sobrancelha `seria` deixa o boneco bravo, não triste (o choro é feito com a boquinha para baixo e lágrimas); e nada de árvore na faixa da esquerda do cenário, porque fica atrás da cabeça da Tuti. Sem Shorts.

### Vídeo 38 — Quiz Bíblico: a Rainha Ester

Primeiro vídeo dentro de casa: tudo se passa no salão do palácio (`src/art/ester.js`), em roxo e dourado, sem céu. Abre em "quem está atrás da cortina?" (`criarQuem`): a sombra da rainha (`rabo`, feita com `pasto.sombra`) mexe por cima da cortina fechada (`cestoT`), que encolhe para cima na resposta e mostra a rainha (`cestoB`). O desafio com o corpo é a reverência (`criarCorpo`): a narração tem quatro partes ("abaixa", "e levanta", duas vezes) e a rainha achata e volta a cada uma, com setas para baixo e para cima. No contar, cada joia da coroa é um grupo que cresce quando é contada. Termina no "verdade ou brincadeira", com a Ester fugindo no balão e a Ester corajosa na resposta. Sem Shorts.

### Vídeo 39 — Educativo: os Meios de Transporte

Formato de base, com três lugares no mesmo vídeo: a rua, o céu e o mar com o trilho. A chave é `roteiro.lugar` (número de dentro → 'rua', 'ceu' ou 'mar'), que escolhe o fundo em `fundos[lugar]` e o que passa atrás em `flocos(tG, lugar)`: um carrinho, uma nuvem ou um barquinho. Nos desafios de contar, comparar e de memória nada passa ao fundo (`parado`), para não confundir a criança. Abre em "qual não tem roda?" (`criarDiferente`, quatro desenhos já na tela no quadro 0). O desafio com o corpo é voar como o avião (`criarCorpo`): o avião inclina para um lado e para o outro, com uma seta curva. No contar, cada roda do caminhão é um grupo (`p1` a `p5`). Termina em "quem chegou primeiro?", de memória. Arte nova em `src/art/transportes.js`. A miniatura imita uma placa de trânsito.

## Pastas

- `v5-ingles-animais/` — arquivos do Vídeo 5, na mesma organização do Vídeo 4
- `v4-papai-noel/` — arquivos do Vídeo 4, na mesma organização do Vídeo 3
- `v3-nascimento-de-jesus/` — arquivos do Vídeo 3, na mesma organização do Vídeo 2 (`01-narrativa.md`, `imagens/`, `narracao/`, `legendas/`, `youtube/`)
- `v2-davi-e-golias/` — arquivos do Vídeo 2
  - `01-narrativa.md` — texto aprovado da locução
  - `imagens/` — abertura, encerramento, cenas dos desafios, as 15 opções (`v2_pN_opcao`) e as folhas de conferência
  - `narracao/` — os 20 áudios da locução e `narracao.json` com os tempos
  - `legendas/` — legendas em pt-BR (.srt); `mapa-do-video.json` — o instante em que cada cena começa
  - `youtube/` — thumbnail, título, descrição com capítulos, tags e o passo a passo de publicação
- `v1-arca-de-noe/` — arquivos do Vídeo 1
  - `01-narrativa.md` — texto aprovado da locução
  - `imagens/` — abertura, encerramento, as 24 opções (`v1_pN_opcao`, em SVG e PNG transparente) e as folhas de conferência
  - `legendas/` — legendas em pt-BR (.srt); `mapa-do-video.json` — o instante em que cada cena começa
  - `youtube/` — thumbnails, título, descrição com capítulos, tags e o passo a passo de publicação
  - `narracao/` — os 18 áudios aprovados da locução (`v1_abertura`, `v1_pN_pergunta`, `v1_pN_resposta`, `v1_encerramento`) e `narracao.json` com os tempos
- `personagens/tuti/` — poses da Tuti em SVG e PNG transparente, mais a folha de apresentação
- `src/` — código que desenha e renderiza
  - `tuti.js` — a mascote, montada em peças para poder ser animada
  - `kit.js` — peças de desenho compartilhadas (contorno, olhos, nuvens, membros)
  - `art/` — ilustrações: `pessoas.js`, `animais.js`, `objetos.js`, `cenario.js` (a arca) e `pasto.js` (o pasto de Davi)
  - `v2/desafios.js` — os oito desafios do Vídeo 2, com o tipo e as opções de cada um
  - `v1/opcoes.js` — perguntas e opções do Vídeo 1, na ordem da tela
  - `narrar.js` — gerador de narração compartilhado (tomadas, conferência, corte nas pausas)
  - `v1/roteiro.js` e `v2/roteiro.js` — texto exato da locução; `v1/narracao.js` e `v2/narracao.js` — geram os áudios de cada vídeo
  - `tts.js` — cliente do Google Cloud Text-to-Speech; `audio.js` — leitura, corte e mixagem de áudio
  - `render-tuti.js`, `render-v1-imagens.js` — geram os arquivos finais
  - `anim/` — animação: `render.js` (quadro a quadro com Chromium e ffmpeg), `tutiAnim.js` (Tuti animada), `sfx.js` (efeitos sonoros sintetizados), `mix.js` (trilha de áudio), `ease.js`
  - `anim/musica.js` — a trilha de fundo; `anim/fx.js` — confete e véu de transição; `anim/fala.js` — volume da voz e tempo das frases
  - `anim/palco.js` — peças do palco usadas pelos dois vídeos (poses da Tuti, faixa da pergunta, relógio, verso dos cards); `anim/cenaCards.js` — a cena dos três cards que viram
  - `anim/montar.js` — monta um vídeo inteiro a partir das cenas (imagem, som, legendas e mapa); `anim/legendas.js` — gera o .srt
  - `thumb.js` — peças das thumbnails (letreiro, céu com raios, card numerado)
  - `v1/cenaPergunta.js` — a cena de uma pergunta do Vídeo 1; `v1/cenasPontas.js` — abertura e encerramento
  - `v1/thumbnail.js` — gera as thumbnails; `v1/pacote-youtube.js` — gera título, descrição e tags
  - `v1/video.js` — monta o Vídeo 1; `v1/teste-pergunta.js` — renderiza uma pergunta sozinha
  - `v2/cenas.js` — os oito desafios do Vídeo 2 (achar, contar, sombra, comparar, cards e memória); `v2/cenasPontas.js` — abertura e encerramento
  - `v2/video.js` — monta o Vídeo 2; `v2/thumbnail.js` e `v2/pacote-youtube.js` — thumbnail e textos do YouTube
  - `v3/` — o Vídeo 3, com os mesmos arquivos do `v2/` (`roteiro`, `desafios`, `narracao`, `cenas`, `cenasPontas`, `video`, `thumbnail`, `pacote-youtube`); `art/natal.js` — os cenários do Natal de Jesus e `render-v3-imagens.js` — gera as imagens
  - `v4/` — o Vídeo 4, com os mesmos arquivos do `v3/`; `art/noel.js` — os cenários de neve e `render-v4-imagens.js` — gera as imagens. A Tuti de gorro é a opção `gorro` de `tuti.js` e de `tutiFrame`
  - `v5/` — o Vídeo 5; `art/festa.js` — o campo em festa e a caixa surpresa e `render-v5-imagens.js` — gera as imagens. O texto da locução em `v5/roteiro.js` traz marcas `{en: ...}` (inglês) e `{leao: ...}` (voz de um bicho), que `v5/narracao.js` transforma em segmentos gravados com a voz certa
  - `preview.js` — prévia rápida de qualquer ilustração
- `assets/fonts/` — fonte Fredoka (licença SIL OFL, incluída)

## Narração

```bash
GOOGLE_APPLICATION_CREDENTIALS=/caminho/da/chave.json node src/v1/narracao.js
```

```bash
GOOGLE_APPLICATION_CREDENTIALS=/caminho/da/chave.json node src/v2/narracao.js
```

A chave da conta de serviço nunca entra no repositório. A voz é generativa, então cada gravação nova sai um pouco diferente; por isso os áudios aprovados ficam guardados na pasta `narracao/` de cada vídeo. Para regravar só uma fala: `node src/v1/narracao.js v1_p4_resposta --nova-tomada`.

## Animação e vídeo completo

```bash
node src/v1/video.js
```

```bash
node src/v2/video.js
```

```bash
node src/v3/video.js
```

```bash
node src/v4/video.js
```

```bash
node src/v5/video.js
```

```bash
node src/v6/video.js
```

```bash
node src/v7/video.js
```

```bash
node src/v8/video.js
```

```bash
node src/v9/video.js
```

```bash
node src/v10/video.js
```

```bash
node src/v11/video.js
```

```bash
node src/v12/video.js
```

```bash
node src/v13/video.js
```

```bash
node src/v14/video.js
```

```bash
node src/v15/video.js
```

```bash
node src/v16/video.js
```

```bash
node src/v17/video.js
```

```bash
node src/v18/video.js
```

```bash
node src/v19/video.js
```

```bash
node src/v20/video.js
```

```bash
node src/v21/video.js
```

```bash
node src/v22/video.js
```

```bash
node src/v23/video.js
```

```bash
node src/v24/video.js
```

Cada comando monta um vídeo inteiro em `_rascunho/video/` (pasta fora do repositório): `v1_quiz_arca_de_noe.mp4`, `v2_desafios_de_davi_e_golias.mp4` e `v3_desafios_do_natal_de_jesus.mp4` e `v4_quiz_do_papai_noel.mp4` e `v5_festa_dos_animais.mp4`. Também grava as legendas e o mapa do vídeo na pasta de cada um. Cada cena é um trecho separado; só os trechos que mudaram são renderizados de novo. Um vídeo de 4 minutos leva cerca de 5 minutos para renderizar do zero.

Os Vídeos 1 e 2 já estão publicados. Depois de mexer em código compartilhado (`src/anim/`, `src/art/`, `src/kit.js`, `src/tuti.js`), rode `node src/v1/video.js`, `node src/v2/video.js`, `node src/v3/video.js` e `node src/v4/video.js`: todas as cenas têm de sair como "sem mudanças".

```bash
node src/v1/teste-pergunta.js 1
```

Renderiza só a pergunta indicada do Vídeo 1, para testar ajustes. As cenas tiram todos os tempos de `narracao.json`, então acompanham a voz automaticamente.

## Thumbnail e textos do YouTube

```bash
node src/v2/thumbnail.js
```

```bash
node src/v2/pacote-youtube.js
```

O primeiro grava a thumbnail em `youtube/`; o segundo grava título, descrição com capítulos e tags, lendo os tempos do mapa do vídeo. Os do Vídeo 1 são `src/v1/thumbnail.js` e `src/v1/pacote-youtube.js`.

## Como regenerar as imagens

```bash
node src/render-tuti.js
```

```bash
node src/render-v1-imagens.js
```

```bash
node src/render-v2-imagens.js
```

Todos usam o Playwright (Chromium) para transformar o SVG em PNG.

## Regras de desenho

- Prancheta de 1000 x 1000 por ilustração, contorno de 10 unidades na cor `#3D2C4E`, cantos arredondados.
- Só os seres vivos têm rosto; objetos nunca têm (a pergunta 4 depende disso).
- Nas cenas em 1920 x 1080, tudo é redimensionado mantendo o traço em cerca de 6,5 px.
- Nenhum texto dentro das ilustrações, exceto os números da pergunta 6.
